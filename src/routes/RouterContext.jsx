import { createContext, useContext, useEffect, useState } from 'react';
import { matchRoute } from './router.js';

const RouterContext = createContext(null);

function getCurrentLocation() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(getCurrentLocation);

  useEffect(() => {
    function handlePopState() {
      setLocation(getCurrentLocation());
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigate(to, options = {}) {
    const { replace = false, state = null, scrollTop = true } = options;
    const targetUrl = String(to || '/');
    const urlObject = new URL(targetUrl, window.location.origin);
    const nextPathname = urlObject.pathname || '/';
    const nextSearch = urlObject.search || '';
    const fullPath = `${nextPathname}${nextSearch}`;

    if (replace) {
      window.history.replaceState(state, '', fullPath);
    } else if (
      window.location.pathname !== nextPathname ||
      window.location.search !== nextSearch
    ) {
      window.history.pushState(state, '', fullPath);
    }

    setLocation({ pathname: nextPathname, search: nextSearch });

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  const route = matchRoute(location.pathname);

  return (
    <RouterContext.Provider
      value={{
        pathname: location.pathname,
        search: location.search,
        route,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}
