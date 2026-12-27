/**
 * Native History API route matching helpers (no React Router).
 */

export function normalizePathname(pathname) {
  if (!pathname || typeof pathname !== 'string') {
    return '/';
  }
  const [pathOnly] = pathname.split('?');
  const cleaned = pathOnly.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function matchRoute(pathname) {
  const normalized = normalizePathname(pathname);

  const staticRoutes = {
    '/': { name: 'home', params: {} },
    '/products': { name: 'products', params: {} },
    '/cart': { name: 'cart', params: {} },
    '/checkout': { name: 'checkout', params: {} },
    '/login': { name: 'login', params: {} },
    '/register': { name: 'register', params: {} },
    '/account': { name: 'account', params: {} },
    '/orders': { name: 'orders', params: {} },
    '/wishlist': { name: 'wishlist', params: {} },
    '/about': { name: 'about', params: {} },
    '/contact': { name: 'contact', params: {} },
  };

  if (staticRoutes[normalized]) {
    return staticRoutes[normalized];
  }

  const productMatch = normalized.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    return {
      name: 'product-details',
      params: { id: decodeURIComponent(productMatch[1]) },
    };
  }

  const orderSuccessMatch = normalized.match(/^\/order-success\/([^/]+)$/);
  if (orderSuccessMatch) {
    return {
      name: 'order-success',
      params: { orderNumber: decodeURIComponent(orderSuccessMatch[1]) },
    };
  }

  return { name: 'not-found', params: { pathname: normalized } };
}

export function parseSearchParam(searchString, key) {
  if (!searchString || typeof searchString !== 'string') {
    return '';
  }
  const params = new URLSearchParams(searchString);
  return params.get(key) ?? '';
}

export function isPublicRoute(routeName) {
  return routeName === 'login' || routeName === 'register';
}
