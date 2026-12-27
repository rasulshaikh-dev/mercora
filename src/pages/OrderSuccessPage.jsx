import { EmptyState } from '../components/common/EmptyState.jsx';
import { Link } from '../components/common/Link.jsx';
import { CheckCircleIcon, PackageIcon } from '../components/ui/Icons.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { formatDate, formatPrice } from '../utils/formatPrice.js';

export function OrderSuccessPage({ orderNumber }) {
  const { getOrderByNumber } = useOrders();
  const order = getOrderByNumber(orderNumber);

  if (!order) {
    return (
      <section className="py-5">
        <div className="container">
          <EmptyState
            icon={<PackageIcon size={26} />}
            title="Order not found"
            description={`We could not locate order ${orderNumber} in your local order history.`}
            action={
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <Link to="/orders" className="btn-mercora-primary">
                  View My Orders
                </Link>
                <Link to="/products" className="btn-mercora-outline">
                  Continue Shopping
                </Link>
              </div>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container">
        <div className="mercora-surface p-4 p-md-5 mx-auto mercora-max-680">
          <div className="text-center mb-4">
            <div className="mercora-success-icon mb-3">
              <CheckCircleIcon size={34} />
            </div>
            <span className="d-block small fw-semibold text-uppercase mb-1 mercora-order-kicker">
              Order Confirmed
            </span>
            <h1 className="h2 fw-bold mb-2 mercora-heading-navy">
              Order Placed Successfully!
            </h1>
            <p className="text-secondary mb-0">
              Thank you for shopping with Mercora. Your order has been saved to your account.
            </p>
          </div>

          <div className="border-top border-bottom py-3 mb-4">
            <dl className="row gy-2 mb-0 small">
              <dt className="col-sm-4 text-secondary fw-medium">Order Number</dt>
              <dd className="col-sm-8 fw-bold tabular-nums mb-0">{order.orderNumber}</dd>

              <dt className="col-sm-4 text-secondary fw-medium">Order Date</dt>
              <dd className="col-sm-8 mb-0">{formatDate(order.date)}</dd>

              <dt className="col-sm-4 text-secondary fw-medium">Order Status</dt>
              <dd className="col-sm-8 fw-semibold mb-0 mercora-text-success">
                {order.status}
              </dd>

              <dt className="col-sm-4 text-secondary fw-medium">Payment Method</dt>
              <dd className="col-sm-8 mb-0">{order.paymentMethod}</dd>

              <dt className="col-sm-4 text-secondary fw-medium">Order Total</dt>
              <dd className="col-sm-8 fw-bold tabular-nums mb-0">
                {formatPrice(order.total)}
              </dd>
            </dl>
          </div>

          <div className="mb-4">
            <h2 className="h6 fw-bold mb-2">Customer Information</h2>
            <p className="small text-secondary mb-0 mercora-lh-body">
              <strong className="text-dark">{order.customer.fullName}</strong>
              <br />
              {order.customer.email} · {order.customer.phone}
              <br />
              {order.customer.address}, {order.customer.city}, {order.customer.state}{' '}
              {order.customer.pincode}
            </p>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 pt-2">
            <Link to="/orders" className="btn-mercora-primary">
              View My Orders
            </Link>
            <Link to="/products" className="btn-mercora-outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
