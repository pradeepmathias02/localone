import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-8 text-yellow-300">Loading session...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};
