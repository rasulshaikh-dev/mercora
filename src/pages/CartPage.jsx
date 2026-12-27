import { EmptyState } from '../components/common/EmptyState.jsx';
import { Link } from '../components/common/Link.jsx';
import { CartIcon, TrashIcon } from '../components/ui/Icons.jsx';
import { ProductImage } from '../components/ui/ProductImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { formatPrice } from '../utils/formatPrice.js';

export function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    total,
    incrementItem,
    decrementItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { info } = useNotification();

  const handleRemove = (item) => {
    removeItem(item.id);
    info(`Removed "${item.title}" from cart.`);
  };

  const handleClearCart = () => {
    clearCart();
    info('Shopping cart cleared.');
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">Shopping Cart</h1>
          <p className="mercora-page-subtitle tabular-nums">
            {itemCount === 0
              ? 'Your shopping cart is currently empty.'
              : `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your cart.`}
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          {items.length === 0 ? (
            <EmptyState
              icon={<CartIcon size={26} />}
              title="Your cart is empty"
              description="Browse our catalog to add products you love and they will appear here."
              action={
                <Link to="/products" className="btn-mercora-primary">
                  Continue Shopping
                </Link>
              }
            />
          ) : (
            <div className="row g-4 align-items-start">
              <div className="col-12 col-lg-8">
                <div className="mercora-surface p-3 p-md-4">
                  <div className="d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom">
                    <h2 className="h6 fw-bold mb-0 tabular-nums">
                      Cart Items ({itemCount})
                    </h2>
                    <button
                      type="button"
                      className="btn btn-link btn-sm text-danger text-decoration-none p-0 fw-semibold"
                      onClick={handleClearCart}
                    >
                      Clear Cart
                    </button>
                  </div>

                  <div className="d-flex flex-column gap-3">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="d-flex flex-column flex-sm-row gap-3 pb-3 border-bottom"
                      >
                        <Link
                          to={`/products/${item.id}`}
                          className="mercora-thumb-sm"
                          ariaLabel={`View ${item.title}`}
                        >
                          <ProductImage src={item.thumbnail} alt={item.title} />
                        </Link>

                        <div className="flex-grow-1 min-w-0">
                          <div className="d-flex justify-content-between align-items-start gap-2">
                            <div>
                              {item.brand && (
                                <span className="small text-secondary d-block">
                                  {item.brand}
                                </span>
                              )}
                              <Link
                                to={`/products/${item.id}`}
                                className="fw-semibold text-decoration-none text-dark"
                              >
                                {item.title}
                              </Link>
                            </div>
                            <span className="fw-bold tabular-nums text-nowrap">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>

                          <p className="small text-secondary mb-2 tabular-nums">
                            {formatPrice(item.price)} each
                          </p>

                          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <div className="mercora-qty-control">
                              <button
                                type="button"
                                className="mercora-qty-btn"
                                onClick={() => decrementItem(item.id)}
                                aria-label={`Decrease quantity for ${item.title}`}
                              >
                                −
                              </button>
                              <input
                                type="number"
                                min="1"
                                max={item.stock || 99}
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.id, e.target.value)}
                                className="mercora-qty-input"
                                aria-label={`Quantity for ${item.title}`}
                              />
                              <button
                                type="button"
                                className="mercora-qty-btn"
                                onClick={() => incrementItem(item.id)}
                                disabled={item.quantity >= (item.stock || 99)}
                                aria-label={`Increase quantity for ${item.title}`}
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              className="btn btn-link btn-sm text-secondary text-decoration-none d-inline-flex align-items-center gap-1 p-0"
                              onClick={() => handleRemove(item)}
                              aria-label={`Remove ${item.title} from cart`}
                            >
                              <TrashIcon size={15} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="pt-3">
                    <Link to="/products" className="btn-mercora-outline">
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-4">
                <div className="mercora-surface p-4">
                  <h2 className="h5 fw-bold mb-3">Order Summary</h2>
                  <div className="d-flex justify-content-between mb-2 small">
                    <span className="text-secondary">
                      Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                    </span>
                    <span className="fw-semibold tabular-nums">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-3 small">
                    <span className="text-secondary">Shipping</span>
                    <span className="fw-semibold mercora-text-success">
                      Free
                    </span>
                  </div>
                  <div className="border-top pt-3 mb-4 d-flex justify-content-between align-items-baseline">
                    <span className="fw-bold">Total</span>
                    <span className="fs-5 fw-bold tabular-nums mercora-text-navy">
                      {formatPrice(total)}
                    </span>
                  </div>
                  <Link to="/checkout" className="btn-mercora-primary w-100">
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
