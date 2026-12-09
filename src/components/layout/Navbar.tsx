
import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Search,
  ShoppingBag,
  Heart,
  Package,
  Menu,
  X,
  User,
} from 'lucide-react'
import { useAppSelector } from '../../hooks/redux'

function Navbar() {
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const cartItems = useAppSelector((state) => state.cart.items)
  const wishlistItems = useAppSelector((state) => state.wishlist.items)
  const user = useAppSelector((state) => state.auth.user)

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const wishlistCount = wishlistItems.length

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = search.trim()

    navigate(
      query
        ? `/products?search=${encodeURIComponent(query)}`
        : '/products',
    )

    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  const navClass = (path: string) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-600 ${
      location.pathname === path
        ? 'bg-blue-50 font-bold text-blue-600'
        : 'text-slate-600'
    }`

  const accountPath = user ? '/account' : '/login'
  const accountLabel = user ? 'Account' : 'Login'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Main Navbar */}
        <div className="flex min-h-16 items-center justify-between gap-3 py-3">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="shrink-0 text-2xl font-extrabold tracking-tight text-slate-900"
            aria-label="Mercora home"
          >
            Mercora<span className="text-blue-600">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link to="/" className={navClass('/')}>
              Home
            </Link>

            <Link to="/products" className={navClass('/products')}>
              Products
            </Link>

            <Link to="/about" className={navClass('/about')}>
              About Us
            </Link>

            <Link to="/contact" className={navClass('/contact')}>
              Contact
            </Link>
          </nav>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="hidden min-w-0 flex-1 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 lg:flex lg:max-w-xs"
            role="search"
          >
            <Search size={18} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent px-3 text-sm outline-none"
            />

            <button
              type="submit"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Search
            </button>
          </form>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className={navClass('/wishlist') + ' hidden lg:flex'}
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <Heart size={18} />
            <span>Wishlist</span>

            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
              {wishlistCount}
            </span>
          </Link>

          {/* Orders */}
          <Link
            to="/orders"
            className={navClass('/orders') + ' hidden lg:flex'}
          >
            <Package size={18} />
            Orders
          </Link>

          {/* Cart - Immediately Before Account */}
          <Link
            to="/cart"
            className="ml-auto flex shrink-0 items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-blue-50 hover:text-blue-600 lg:ml-0"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <ShoppingBag size={19} />
            <span className="hidden sm:inline">Cart</span>

            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs text-white">
              {cartCount}
            </span>
          </Link>

          {/* Account - At the Far Right */}
          <Link
            to={accountPath}
            className={navClass(accountPath) + ' hidden lg:flex'}
          >
            <User size={18} />
            {accountLabel}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-slate-200 py-4 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-2"
            >
              <Link to="/" onClick={closeMenu} className={navClass('/')}>
                Home
              </Link>

              <Link
                to="/products"
                onClick={closeMenu}
                className={navClass('/products')}
              >
                Products
              </Link>

              <Link
                to="/about"
                onClick={closeMenu}
                className={navClass('/about')}
              >
                About Us
              </Link>

              <Link
                to="/contact"
                onClick={closeMenu}
                className={navClass('/contact')}
              >
                Contact
              </Link>

              <Link
                to="/wishlist"
                onClick={closeMenu}
                className={navClass('/wishlist')}
              >
                <Heart size={18} />
                Wishlist
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
                  {wishlistCount}
                </span>
              </Link>

              <Link
                to="/orders"
                onClick={closeMenu}
                className={navClass('/orders')}
              >
                <Package size={18} />
                Orders
              </Link>

              <Link
                to="/cart"
                onClick={closeMenu}
                className={navClass('/cart')}
              >
                <ShoppingBag size={18} />
                Cart ({cartCount})
              </Link>

              <Link
                to={accountPath}
                onClick={closeMenu}
                className={navClass(accountPath)}
              >
                <User size={18} />
                {accountLabel}
              </Link>
            </nav>

            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              role="search"
              className="mt-4 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 focus-within:border-blue-500"
            >
              <Search size={18} className="shrink-0 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full min-w-0 bg-transparent px-3 text-sm outline-none"
              />

              <button
                type="submit"
                className="text-sm font-semibold text-blue-600"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
