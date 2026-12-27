import { useEffect, useState } from 'react';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { FormInput } from '../components/common/FormInput.jsx';
import { Link } from '../components/common/Link.jsx';
import { ProductDetailsSkeleton } from '../components/common/LoadingState.jsx';
import { AlertIcon, HeartIcon } from '../components/ui/Icons.jsx';
import { ProductImage } from '../components/ui/ProductImage.jsx';
import { StarRating, StarRatingInput } from '../components/ui/StarRating.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { useReviews } from '../context/ReviewsContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { fetchProductById } from '../services/productService.js';
import {
  formatCategoryLabel,
  formatDate,
  formatPrice,
  getOriginalPrice,
} from '../utils/formatPrice.js';
import { validateReviewForm } from '../utils/validation.js';

export function ProductDetailsPage({ productId }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { getProductReviews, addReview } = useReviews();
  const { user } = useAuth();
  const { success, info, error: notifyError } = useNotification();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState(user?.fullName || '');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewErrors, setReviewErrors] = useState({});

  useEffect(() => {
    if (user?.fullName && !reviewAuthor) {
      setReviewAuthor(user.fullName);
    }
  }, [user, reviewAuthor]);

  async function loadProduct(signal) {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProductById(productId, { signal });
      if (!signal?.aborted) {
        setProduct(data);
        setActiveImageIndex(0);
        setQuantity(1);
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        return;
      }
      if (!signal?.aborted) {
        setError(err.message || 'Unable to load product details.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadProduct(controller.signal);
    return () => controller.abort();
  }, [productId]);

  let galleryImages = [];
  if (product) {
    const list = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
    if (list.length > 0) {
      galleryImages = list;
    } else if (product.thumbnail) {
      galleryImages = [product.thumbnail];
    }
  }

  const userReviews = getProductReviews(productId);
  const apiReviews = Array.isArray(product?.reviews)
    ? product.reviews.map((rev, idx) => ({
        id: `api-${idx}`,
        author: rev.reviewerName || 'Verified Buyer',
        rating: Number(rev.rating) || 0,
        comment: rev.comment || '',
        date: rev.date || '',
        source: 'Store review',
      }))
    : [];

  const allReviews = [
    ...userReviews.map((rev) => ({ ...rev, source: 'Customer review' })),
    ...apiReviews,
  ];

  const handleQuantityChange = (nextValue) => {
    const maxStock = Math.max(1, Number(product?.stock) || 99);
    const parsed = Math.floor(Number(nextValue));
    if (!Number.isFinite(parsed)) {
      setQuantity(1);
      return;
    }
    setQuantity(Math.min(maxStock, Math.max(1, parsed)));
  };

  const handleAddToCart = () => {
    if (!product || Number(product.stock) === 0) {
      return;
    }
    addItem(product, quantity);
    success(`Added ${quantity} × "${product.title}" to cart.`);
  };

  const handleToggleWishlist = () => {
    if (!product) {
      return;
    }
    const added = toggleWishlist(product);
    if (added) {
      success(`Saved "${product.title}" to wishlist.`);
    } else {
      info(`Removed "${product.title}" from wishlist.`);
    }
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    const errors = validateReviewForm({
      rating: reviewRating,
      author: reviewAuthor,
      comment: reviewComment,
    });
    setReviewErrors(errors);
    if (Object.keys(errors).length > 0) {
      notifyError('Please correct the review fields before submitting.');
      return;
    }

    addReview(productId, {
      rating: reviewRating,
      author: reviewAuthor,
      comment: reviewComment,
    });
    setReviewComment('');
    setReviewRating(5);
    setReviewErrors({});
    success('Thank you! Your review has been published.');
  };

  if (loading) {
    return (
      <section className="py-5">
        <div className="container">
          <ProductDetailsSkeleton />
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="py-5">
        <div className="container">
          <EmptyState
            icon={<AlertIcon size={26} />}
            title="Product unavailable"
            description={error || 'We could not find this product.'}
            action={
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <button
                  type="button"
                  className="btn-mercora-primary"
                  onClick={() => loadProduct()}
                >
                  Retry
                </button>
                <Link to="/products" className="btn-mercora-outline">
                  Back to Products
                </Link>
              </div>
            }
          />
        </div>
      </section>
    );
  }

  const saved = isInWishlist(product.id);
  const originalPrice = getOriginalPrice(product.price, product.discountPercentage);
  const maxStock = Number(product.stock) || 0;
  const isOutOfStock = maxStock === 0;

  return (
    <section className="py-4 py-md-5">
      <div className="container">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="breadcrumb small mb-0">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-secondary">
                Home
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/products" className="text-decoration-none text-secondary">
                Products
              </Link>
            </li>
            <li className="breadcrumb-item active text-dark" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="row g-4 g-lg-5 align-items-start mb-5">
          <div className="col-12 col-lg-6">
            <div className="mercora-gallery-main mb-3">
              <ProductImage
                src={galleryImages[activeImageIndex] || product.thumbnail}
                alt={product.title}
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="d-flex gap-2 overflow-auto pb-1">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    className={`mercora-gallery-thumb ${
                      idx === activeImageIndex ? 'active' : ''
                    }`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1} of ${galleryImages.length}`}
                    aria-pressed={idx === activeImageIndex}
                  >
                    <ProductImage src={imgUrl} alt={`${product.title} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="col-12 col-lg-6">
            <div className="mercora-surface p-4">
              <div className="mercora-card-meta mb-2">
                {product.brand && (
                  <>
                    <span>{product.brand}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{formatCategoryLabel(product.category)}</span>
              </div>

              <h1 className="h2 fw-bold mb-3 mercora-heading-tight">
                {product.title}
              </h1>

              <div className="d-flex align-items-center gap-3 flex-wrap mb-3">
                <StarRating value={product.rating} size={17} showValue />
                <span className="small text-secondary tabular-nums">
                  {allReviews.length} {allReviews.length === 1 ? 'review' : 'reviews'}
                </span>
              </div>

              <div className="d-flex align-items-baseline gap-3 flex-wrap mb-3">
                <span className="fs-2 fw-bold tabular-nums mercora-text-navy">
                  {formatPrice(product.price)}
                </span>
                {originalPrice && (
                  <span className="fs-5 text-secondary text-decoration-line-through tabular-nums">
                    {formatPrice(originalPrice)}
                  </span>
                )}
                {Number(product.discountPercentage) > 0 && (
                  <span className="fw-semibold tabular-nums mercora-text-success">
                    {Math.round(Number(product.discountPercentage))}% off
                  </span>
                )}
              </div>

              <p className="text-secondary mb-4 mercora-lh-relaxed">
                {product.description}
              </p>

              <div className="border-top border-bottom py-3 mb-4 d-flex flex-wrap gap-4 small">
                <div>
                  <span className="text-secondary d-block">Availability</span>
                  <span
                    className={`fw-semibold tabular-nums ${
                      isOutOfStock ? 'mercora-text-danger' : 'mercora-text-success'
                    }`}
                  >
                    {isOutOfStock ? 'Out of stock' : `In stock (${maxStock} available)`}
                  </span>
                </div>
                {product.sku && (
                  <div>
                    <span className="text-secondary d-block">SKU</span>
                    <span className="fw-semibold text-dark">{product.sku}</span>
                  </div>
                )}
                {product.shippingInformation && (
                  <div>
                    <span className="text-secondary d-block">Shipping</span>
                    <span className="fw-semibold text-dark">
                      {product.shippingInformation}
                    </span>
                  </div>
                )}
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <div>
                  <label htmlFor="detail-qty" className="visually-hidden">
                    Quantity
                  </label>
                  <div className="mercora-qty-control">
                    <button
                      type="button"
                      className="mercora-qty-btn"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={isOutOfStock || quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      id="detail-qty"
                      type="number"
                      min="1"
                      max={Math.max(1, maxStock)}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(e.target.value)}
                      className="mercora-qty-input"
                      aria-label="Product quantity"
                      disabled={isOutOfStock}
                    />
                    <button
                      type="button"
                      className="mercora-qty-btn"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={isOutOfStock || quantity >= maxStock}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-mercora-primary flex-grow-1"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                >
                  {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>

                <button
                  type="button"
                  className="btn-mercora-outline"
                  onClick={handleToggleWishlist}
                  aria-pressed={saved}
                >
                  <HeartIcon size={17} filled={saved} />
                  <span>{saved ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews section */}
        <div className="row g-4 pt-3 border-top">
          <div className="col-12 col-lg-5">
            <div className="mercora-surface p-4">
              <h2 className="h5 fw-bold mb-1">Write a Review</h2>
              <p className="small text-secondary mb-4">
                Share your experience with this product. Reviews are saved locally in your browser.
              </p>

              <form onSubmit={handleReviewSubmit} noValidate>
                <div className="mb-3">
                  <span className="mercora-label">Rating</span>
                  <StarRatingInput
                    value={reviewRating}
                    onChange={(rating) => {
                      setReviewRating(rating);
                      setReviewErrors((prev) => ({ ...prev, rating: undefined }));
                    }}
                  />
                  {reviewErrors.rating && (
                    <span className="mercora-field-error">{reviewErrors.rating}</span>
                  )}
                </div>

                <div className="mb-3">
                  <FormInput
                    id="review-author"
                    label="Your Name"
                    placeholder="Enter your name"
                    value={reviewAuthor}
                    onChange={(e) => {
                      setReviewAuthor(e.target.value);
                      setReviewErrors((prev) => ({ ...prev, author: undefined }));
                    }}
                    error={reviewErrors.author}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="review-comment" className="mercora-label">
                    Your Review
                  </label>
                  <textarea
                    id="review-comment"
                    rows="4"
                    className={`mercora-textarea ${reviewErrors.comment ? 'is-invalid' : ''}`}
                    placeholder="What did you like or dislike about this product?"
                    value={reviewComment}
                    onChange={(e) => {
                      setReviewComment(e.target.value);
                      setReviewErrors((prev) => ({ ...prev, comment: undefined }));
                    }}
                  />
                  {reviewErrors.comment && (
                    <span className="mercora-field-error">{reviewErrors.comment}</span>
                  )}
                </div>

                <button type="submit" className="btn-mercora-primary w-100">
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h2 className="h5 fw-bold mb-3 tabular-nums">
              Customer Reviews ({allReviews.length})
            </h2>
            {allReviews.length === 0 ? (
              <div className="mercora-surface p-4 text-secondary">
                No reviews yet. Be the first to review this product.
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {allReviews.map((review) => (
                  <article key={review.id} className="mercora-surface p-4">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                      <div>
                        <strong className="d-block">{review.author}</strong>
                        <span className="small text-secondary">
                          {review.source}
                          {review.date ? ` · ${formatDate(review.date)}` : ''}
                        </span>
                      </div>
                      <StarRating value={review.rating} size={15} />
                    </div>
                    <p className="mb-0 text-secondary mercora-lh-body">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
