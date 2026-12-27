import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { useRouter } from '../../routes/RouterContext.jsx';
import { parseSearchParam } from '../../routes/router.js';
import { Link } from '../common/Link.jsx';
import {
  BrandMarkIcon,
  CartIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from '../ui/Icons.jsx';

export function Navbar() {
  const { pathname, search, navigate } = useRouter();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(() => parseSearchParam(search, 'search'));

  useEffect(() => {
    setSearchTerm(parseSearchParam(search, 'search'));
  }, [search]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname, search]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
    setIsMenuOpen(false);
  };

  const isActive = (targetPath) => {
    if (targetPath === '/') {
      return pathname === '/';
    }
    return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  };

  const shortUserName = user?.fullName ? user.fullName.split(' ')[0] : 'Account';

  return (
    <header className="mercora-navbar">
      <nav className="navbar navbar-expand-lg py-2" aria-label="Primary navigation">
        <div className="container">
          <Link to="/" className="mercora-brand" ariaLabel="MERCORA Home">
            <span className="mercora-brand-mark">
              <BrandMarkIcon size={17} />
            </span>
            <span>MERCORA</span>
          </Link>

          <div className="d-flex align-items-center gap-2 d-lg-none">
            <Link
              to="/wishlist"
              className="mercora-icon-action px-2"
              ariaLabel={`Wishlist, ${wishlistCount} saved`}
            >
              <HeartIcon size={19} />
              {wishlistCount > 0 && (
                <span className="mercora-count-badge">{wishlistCount}</span>
              )}
            </Link>
            <Link
              to="/cart"
              className="mercora-icon-action px-2"
              ariaLabel={`Shopping cart, ${itemCount} items`}
            >
              <CartIcon size={19} />
              {itemCount > 0 && <span className="mercora-count-badge">{itemCount}</span>}
            </Link>
            <button
              type="button"
              className="mercora-navbar-toggler"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mercoraNavbarCollapse"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>

          <div
            id="mercoraNavbarCollapse"
            className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
          >
            <ul className="navbar-nav me-auto ms-lg-4 mb-2 mb-lg-0 gap-lg-1 pt-3 pt-lg-0">
              <li className="nav-item">
                <Link
                  to="/"
                  className={`mercora-nav-link d-inline-block ${isActive('/') ? 'active' : ''}`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/products"
                  className={`mercora-nav-link d-inline-block ${
                    isActive('/products') ? 'active' : ''
                  }`}
                >
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/about"
                  className={`mercora-nav-link d-inline-block ${
                    isActive('/about') ? 'active' : ''
                  }`}
                >
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/contact"
                  className={`mercora-nav-link d-inline-block ${
                    isActive('/contact') ? 'active' : ''
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <form
              className="mercora-search-form my-2 my-lg-0 me-lg-3"
              role="search"
              onSubmit={handleSearchSubmit}
            >
              <label htmlFor="navbar-search-input" className="visually-hidden">
                Search products
              </label>
              <input
                id="navbar-search-input"
                type="search"
                className="mercora-search-input"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                type="submit"
                className="mercora-search-btn"
                aria-label="Submit search"
              >
                <SearchIcon size={17} />
              </button>
            </form>

            <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-1 gap-lg-2 pb-2 pb-lg-0">
              <Link
                to="/wishlist"
                className={`mercora-icon-action d-none d-lg-inline-flex ${
                  isActive('/wishlist') ? 'active' : ''
                }`}
                ariaLabel={`Wishlist, ${wishlistCount} items`}
              >
                <HeartIcon size={18} />
                <span className="mercora-count-badge" data-testid="navbar-wishlist-count">
                  {wishlistCount}
                </span>
              </Link>

              <Link
                to="/orders"
                className={`mercora-nav-link d-inline-block ${
                  isActive('/orders') ? 'active' : ''
                }`}
              >
                Orders
              </Link>

              <Link
                to="/cart"
                className={`mercora-icon-action d-none d-lg-inline-flex ${
                  isActive('/cart') ? 'active' : ''
                }`}
                ariaLabel={`Shopping cart, ${itemCount} items`}
              >
                <CartIcon size={18} />
                <span className="mercora-count-badge" data-testid="navbar-cart-count">
                  {itemCount}
                </span>
              </Link>

              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className={`mercora-icon-action ${
                  isActive('/account') || isActive('/login') || isActive('/register')
                    ? 'active'
                    : ''
                }`}
              >
                <UserIcon size={17} />
                <span>{isAuthenticated ? shortUserName : 'Login'}</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
