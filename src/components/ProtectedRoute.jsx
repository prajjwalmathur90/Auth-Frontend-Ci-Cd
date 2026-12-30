import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <main className="page-shell"><p className="loading-message">Loading your account…</p></main>;
  }

  return user ? children : <Navigate to="/login" replace />;
}
