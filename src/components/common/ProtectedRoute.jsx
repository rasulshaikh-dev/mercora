import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useRouter } from '../../routes/RouterContext.jsx';

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const { navigate } = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
