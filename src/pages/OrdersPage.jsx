import { EmptyState } from '../components/common/EmptyState.jsx';
import { Link } from '../components/common/Link.jsx';
import { PackageIcon } from '../components/ui/Icons.jsx';
import { ProductImage } from '../components/ui/ProductImage.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { formatDate, formatPrice } from '../utils/formatPrice.js';

export function OrdersPage() {
  const { orders } = useOrders();

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">My Orders</h1>
          <p className="mercora-page-subtitle tabular-nums">
            {orders.length === 0
              ? 'View your past orders and receipts here.'
              : `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} in your history.`}
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          {orders.length === 0 ? (
            <EmptyState
              icon={<PackageIcon size={26} />}
              title="No orders yet"
              description="Once you complete a checkout, your order summary will appear here."
              action={
                <Link to="/products" className="btn-mercora-primary">
                  Explore Products
                </Link>
              }
            />
          ) : (
            <div className="d-flex flex-column gap-4">
              {orders.map((order) => (
                <article key={order.orderNumber} className="mercora-surface overflow-hidden">
                  <div className="p-3 p-md-4 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-3 mercora-surface-subtle">
                    <div className="d-flex flex-wrap gap-4 small">
                      <div>
                        <span className="text-secondary d-block">Order Number</span>
                        <span className="fw-bold tabular-nums text-dark">
                          {order.orderNumber}
                        </span>
                      </div>
                      <div>
                        <span className="text-secondary d-block">Order Date</span>
                        <span className="fw-semibold text-dark">{formatDate(order.date)}</span>
                      </div>
                      <div>
                        <span className="text-secondary d-block">Status</span>
                        <span className="fw-semibold mercora-text-success">
                          {order.status}
                        </span>
                      </div>
                      <div>
                        <span className="text-secondary d-block">Payment</span>
                        <span className="fw-semibold text-dark">{order.paymentMethod}</span>
                      </div>
                    </div>

                    <div className="text-md-end">
                      <span className="small text-secondary d-block">Total Amount</span>
                      <span className="fs-5 fw-bold tabular-nums mercora-text-navy">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 p-md-4">
                    <div className="row g-4">
                      <div className="col-12 col-lg-8">
                        <h2 className="h6 fw-bold mb-3">Ordered Products</h2>
                        <div className="d-flex flex-column gap-3">
                          {order.items.map((item) => (
                            <div key={`${order.orderNumber}-${item.id}`} className="d-flex gap-3 align-items-center">
                              <Link
                                to={`/products/${item.id}`}
                                className="mercora-thumb-sm"
                                ariaLabel={`View ${item.title}`}
                              >
                                <ProductImage src={item.thumbnail} alt={item.title} />
                              </Link>
                              <div className="flex-grow-1 min-w-0">
                                <Link
                                  to={`/products/${item.id}`}
                                  className="fw-semibold text-decoration-none text-dark d-block text-truncate"
                                >
                                  {item.title}
                                </Link>
                                <span className="small text-secondary tabular-nums">
                                  Qty: {item.quantity} × {formatPrice(item.price)}
                                </span>
                              </div>
                              <span className="fw-semibold tabular-nums text-nowrap">
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="col-12 col-lg-4">
                        <h2 className="h6 fw-bold mb-2">Delivery Address</h2>
                        <p className="small text-secondary mb-3 mercora-lh-body">
                          <strong className="text-dark">{order.customer.fullName}</strong>
                          <br />
                          {order.customer.address}
                          <br />
                          {order.customer.city}, {order.customer.state} {order.customer.pincode}
                          <br />
                          {order.customer.phone}
                        </p>
                        <Link
                          to={`/order-success/${encodeURIComponent(order.orderNumber)}`}
                          className="btn-mercora-outline btn-sm"
                        >
                          View Receipt
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
