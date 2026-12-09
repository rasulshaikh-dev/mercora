
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

function Footer() {
  return (
     <footer className="mt-16 bg-slate-900 text-slate-300"> 
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <ShoppingBag size={26} />
            Mercora
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
            Discover more. Shop smarter. Find products you love with a
            simple and enjoyable shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition hover:text-white">
                Shop Products
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="transition hover:text-white">
                My Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="transition hover:text-white">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link to="/account" className="transition hover:text-white">
                My Account
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-5 font-semibold text-white">
            Customer Support
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/orders" className="transition hover:text-white">
                My Orders
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="transition hover:text-white">
                Checkout
              </Link>
            </li>
            <li>
              <a
                href="mailto:support@mercora.com"
                className="transition hover:text-white"
              >
                Contact Us
              </a>
            </li>
            <li>
              <span className="text-slate-400">
                Help & Support
              </span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 font-semibold text-white">
            Get in Touch
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={17} />
              <a
                href="mailto:support@mercora.com"
                className="transition hover:text-white"
              >
                support@mercora.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={17} />
              <span>Customer Support</span>
            </li>

            <li className="flex items-center gap-3">
              <MapPin size={17} />
              <span>India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Mercora. All rights reserved.
          </p>

          <p>
            Designed with care for a better shopping experience.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
