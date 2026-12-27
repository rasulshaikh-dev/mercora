import { Link } from '../components/common/Link.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useRouter } from '../routes/RouterContext.jsx';
import { formatDate } from '../utils/formatPrice.js';

export function AccountPage() {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const { wishlistCount } = useWishlist();
  const { navigate } = useRouter();
  const { info } = useNotification();

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    info('You have been logged out.');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">My Account</h1>
          <p className="mercora-page-subtitle">
            Manage your profile information and view your shopping activity.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-7">
              <div className="mercora-surface p-4">
                <h2 className="h5 fw-bold mb-4">Account Information</h2>
                <dl className="row mb-4 gy-3">
                  <dt className="col-sm-4 text-secondary fw-medium">Full Name</dt>
                  <dd className="col-sm-8 fw-semibold mb-0">{user.fullName}</dd>

                  <dt className="col-sm-4 text-secondary fw-medium">Email</dt>
                  <dd className="col-sm-8 fw-semibold mb-0">{user.email}</dd>

                  <dt className="col-sm-4 text-secondary fw-medium">Member Since</dt>
                  <dd className="col-sm-8 mb-0">{formatDate(user.createdAt)}</dd>

                  <dt className="col-sm-4 text-secondary fw-medium">Account Type</dt>
                  <dd className="col-sm-8 mb-0">Customer Account</dd>
                </dl>

                <div className="d-flex flex-wrap gap-2 pt-3 border-top">
                  <Link to="/orders" className="btn-mercora-primary">
                    My Orders
                  </Link>
                  <Link to="/products" className="btn-mercora-outline">
                    Continue Shopping
                  </Link>
                  <button
                    type="button"
                    className="btn btn-outline-danger fw-semibold px-3 btn-mercora-radius"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="mercora-surface p-4">
                <h2 className="h5 fw-bold mb-3">Quick Overview</h2>
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <span className="text-secondary">Orders Placed</span>
                  <span className="fs-5 fw-bold tabular-nums">{orders.length}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                  <span className="text-secondary">Wishlist Items</span>
                  <span className="fs-5 fw-bold tabular-nums">{wishlistCount}</span>
                </div>
                <div className="pt-3 d-flex gap-3 small">
                  <Link to="/orders" className="fw-semibold text-decoration-none mercora-link-primary">
                    View order history
                  </Link>
                  <Link to="/wishlist" className="fw-semibold text-decoration-none mercora-link-primary">
                    Open wishlist
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
