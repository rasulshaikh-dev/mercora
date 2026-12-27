import { Link } from '../common/Link.jsx';
import { BrandMarkIcon } from '../ui/Icons.jsx';

export function Footer() {
  return (
    <footer className="mercora-footer pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-12 col-md-6 col-lg-4">
            <Link
              to="/"
              className="mercora-brand mercora-text-white mb-3"
              ariaLabel="MERCORA Home"
            >
              <span className="mercora-brand-mark">
                <BrandMarkIcon size={17} />
              </span>
              <span>MERCORA</span>
            </Link>
            <p className="small mb-0 mercora-measure-sm mercora-lh-relaxed">
              Discover More. Shop Smarter. Explore thoughtfully selected everyday
              essentials and enjoy a streamlined online shopping experience.
            </p>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h2 className="mercora-footer-heading">Quick Links</h2>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/" className="mercora-footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="mercora-footer-link">
                  Shop Products
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="mercora-footer-link">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="mercora-footer-link">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/account" className="mercora-footer-link">
                  Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <h2 className="mercora-footer-heading">Customer Support</h2>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/orders" className="mercora-footer-link">
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="mercora-footer-link">
                  Checkout
                </Link>
              </li>
              <li>
                <Link to="/contact" className="mercora-footer-link">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="mercora-footer-link">
                  Help &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <h2 className="mercora-footer-heading">Contact</h2>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small">
              <li>
                <a
                  href="mailto:support@mercora.com"
                  className="mercora-footer-link"
                >
                  support@mercora.com
                </a>
              </li>
              <li>Customer Support</li>
              <li>India</li>
            </ul>
          </div>
        </div>

        <div className="mercora-footer-bottom pt-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <p className="mb-0">© 2026 Mercora. All rights reserved.</p>
          <p className="mb-0">Discover More. Shop Smarter.</p>
        </div>
      </div>
    </footer>
  );
}
