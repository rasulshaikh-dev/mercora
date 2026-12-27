import { useEffect } from 'react';
import './App.css';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';
import { Link } from './components/common/Link.jsx';
import { NotificationContainer } from './components/common/NotificationContainer.jsx';
import { ProtectedRoute } from './components/common/ProtectedRoute.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { BrandMarkIcon } from './components/ui/Icons.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { NotificationProvider } from './context/NotificationContext.jsx';
import { OrdersProvider } from './context/OrdersContext.jsx';
import { ReviewsProvider } from './context/ReviewsContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { useRouter } from './routes/RouterContext.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { AccountPage } from './pages/AccountPage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { OrderSuccessPage } from './pages/OrderSuccessPage.jsx';
import { OrdersPage } from './pages/OrdersPage.jsx';
import { ProductDetailsPage } from './pages/ProductDetailsPage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { WishlistPage } from './pages/WishlistPage.jsx';
import { RouterProvider } from './routes/RouterContext.jsx';
import { isPublicRoute } from './routes/router.js';

function renderProtectedPage(route) {
  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'products':
      return <ProductsPage />;
    case 'product-details':
      return <ProductDetailsPage productId={route.params.id} />;
    case 'cart':
      return <CartPage />;
    case 'checkout':
      return <CheckoutPage />;
    case 'account':
      return <AccountPage />;
    case 'orders':
      return <OrdersPage />;
    case 'wishlist':
      return <WishlistPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'order-success':
      return <OrderSuccessPage orderNumber={route.params.orderNumber} />;
    default:
      return <NotFoundPage pathname={route.params.pathname} />;
  }
}

function AuthLayout({ children }) {
  const { route } = useRouter();

  return (
    <div className="mercora-app">
      <header className="mercora-auth-header py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <Link to="/login" className="mercora-brand" ariaLabel="MERCORA">
            <span className="mercora-brand-mark">
              <BrandMarkIcon size={17} />
            </span>
            <span>MERCORA</span>
          </Link>
          <div className="d-flex align-items-center gap-3">
            <Link
              to="/login"
              className={`mercora-nav-link ${route.name === 'login' ? 'active' : ''}`}
            >
              Login
            </Link>
            <Link
              to="/register"
              className={`mercora-nav-link ${route.name === 'register' ? 'active' : ''}`}
            >
              Register
            </Link>
          </div>
        </div>
      </header>
      <NotificationContainer />
      <main className="mercora-auth-main">{children}</main>
      <footer className="mercora-auth-footer py-3">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <p className="mb-0">© 2026 Mercora. All rights reserved.</p>
          <p className="mb-0">Discover More. Shop Smarter.</p>
        </div>
      </footer>
    </div>
  );
}

function AppContent() {
  const { route, navigate } = useRouter();
  const { isAuthenticated } = useAuth();
  const publicPage = isPublicRoute(route.name);

  useEffect(() => {
    if (!isAuthenticated && !publicPage) {
      navigate('/login', { replace: true });
    } else if (isAuthenticated && publicPage) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, publicPage, navigate]);

  if (!isAuthenticated) {
    return (
      <AuthLayout>
        {route.name === 'register' ? <RegisterPage /> : <LoginPage />}
      </AuthLayout>
    );
  }

  return (
    <div className="mercora-app">
      <Navbar />
      <NotificationContainer />
      <main className="mercora-main">
        <ProtectedRoute>
          {publicPage ? <HomePage /> : renderProtectedPage(route)}
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <NotificationProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <OrdersProvider>
                <ReviewsProvider>
                  <RouterProvider>
                    <AppContent />
                  </RouterProvider>
                </ReviewsProvider>
              </OrdersProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </NotificationProvider>
    </ErrorBoundary>
  );
}
