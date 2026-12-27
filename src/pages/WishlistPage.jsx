import { EmptyState } from '../components/common/EmptyState.jsx';
import { Link } from '../components/common/Link.jsx';
import { HeartIcon, TrashIcon } from '../components/ui/Icons.jsx';
import { ProductImage } from '../components/ui/ProductImage.jsx';
import { StarRating } from '../components/ui/StarRating.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { formatCategoryLabel, formatPrice } from '../utils/formatPrice.js';

export function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { success, info } = useNotification();

  const handleMoveToCart = (item) => {
    addItem(item, 1);
    success(`Added "${item.title}" to cart.`);
  };

  const handleRemove = (item) => {
    removeFromWishlist(item.id);
    info(`Removed "${item.title}" from wishlist.`);
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">Wishlist</h1>
          <p className="mercora-page-subtitle tabular-nums">
            {items.length === 0
              ? 'Save products you want to revisit later.'
              : `${items.length} saved ${items.length === 1 ? 'item' : 'items'}.`}
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          {items.length === 0 ? (
            <EmptyState
              icon={<HeartIcon size={26} />}
              title="Your wishlist is empty"
              description="Tap the heart icon on any product to save it here for later."
              action={
                <Link to="/products" className="btn-mercora-primary">
                  Explore Products
                </Link>
              }
            />
          ) : (
            <div className="row g-4">
              {items.map((item) => (
                <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                  <article className="mercora-product-card">
                    <div className="mercora-product-media">
                      <Link
                        to={`/products/${item.id}`}
                        className="d-block w-100 h-100"
                        ariaLabel={`View ${item.title}`}
                      >
                        <ProductImage src={item.thumbnail} alt={item.title} />
                      </Link>
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <div className="mercora-card-meta">
                        {item.brand && (
                          <>
                            <span>{item.brand}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{formatCategoryLabel(item.category)}</span>
                      </div>
                      <Link to={`/products/${item.id}`} className="mercora-card-title">
                        {item.title}
                      </Link>
                      {item.rating > 0 && (
                        <div className="mb-2">
                          <StarRating value={item.rating} size={14} showValue />
                        </div>
                      )}
                      <div className="mt-auto">
                        <div className="mercora-price-current mb-3">
                          {formatPrice(item.price)}
                        </div>
                        <div className="d-flex flex-column gap-2">
                          <button
                            type="button"
                            className="btn-mercora-primary btn-mercora-card w-100"
                            onClick={() => handleMoveToCart(item)}
                          >
                            Add to Cart
                          </button>
                          <div className="d-flex gap-2">
                            <Link
                              to={`/products/${item.id}`}
                              className="btn-mercora-outline btn-mercora-card-sm flex-grow-1"
                            >
                              Details
                            </Link>
                            <button
                              type="button"
                              className="btn-mercora-outline btn-mercora-card-sm"
                              onClick={() => handleRemove(item)}
                              aria-label={`Remove ${item.title} from wishlist`}
                            >
                              <TrashIcon size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
