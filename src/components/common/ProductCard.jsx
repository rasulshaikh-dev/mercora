import { useCart } from '../../context/CartContext.jsx';
import { useNotification } from '../../context/NotificationContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatCategoryLabel, formatPrice, getOriginalPrice } from '../../utils/formatPrice.js';
import { HeartIcon } from '../ui/Icons.jsx';
import { ProductImage } from '../ui/ProductImage.jsx';
import { StarRating } from '../ui/StarRating.jsx';
import { Link } from './Link.jsx';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { success, info } = useNotification();

  const saved = isInWishlist(product.id);
  const originalPrice = getOriginalPrice(product.price, product.discountPercentage);
  const discount = Number(product.discountPercentage) || 0;
  const isOutOfStock = Number(product.stock) === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      return;
    }
    addItem(product, 1);
    success(`Added "${product.title}" to cart.`);
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product);
    if (added) {
      success(`Saved "${product.title}" to wishlist.`);
    } else {
      info(`Removed "${product.title}" from wishlist.`);
    }
  };

  return (
    <article className="mercora-product-card">
      <div className="mercora-product-media">
        <Link to={`/products/${product.id}`} className="d-block w-100 h-100" ariaLabel={`View ${product.title}`}>
          <ProductImage
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
          />
        </Link>
        <button
          type="button"
          className={`mercora-wishlist-fab ${saved ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <HeartIcon size={17} filled={saved} />
        </button>
      </div>

      <div className="p-3 d-flex flex-column flex-grow-1">
        <div className="mercora-card-meta">
          {product.brand && (
            <>
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{formatCategoryLabel(product.category)}</span>
        </div>

        <Link to={`/products/${product.id}`} className="mercora-card-title">
          {product.title}
        </Link>

        <div className="mb-3">
          <StarRating value={product.rating} size={14} showValue />
        </div>

        <div className="mt-auto">
          <div className="d-flex align-items-baseline flex-wrap gap-2 mb-3">
            <span className="mercora-price-current">{formatPrice(product.price)}</span>
            {originalPrice && (
              <span className="mercora-price-old">{formatPrice(originalPrice)}</span>
            )}
            {discount > 0 && (
              <span className="mercora-discount-text">{Math.round(discount)}% off</span>
            )}
          </div>

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn-mercora-primary btn-mercora-card flex-grow-1"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <Link
              to={`/products/${product.id}`}
              className="btn-mercora-outline btn-mercora-card"
              ariaLabel={`View details for ${product.title}`}
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
