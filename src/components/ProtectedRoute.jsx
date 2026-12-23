import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminLoginPage from '../admin/AdminLoginPage';

export default function ProtectedRoute({ children, roles = ['admin', 'editor'] }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07070b] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
          <p className="text-sm text-zinc-400 tracking-wide">Verifying Admin Session...</p>
        </div>
      </div>
    );
  }

  // Show the login form directly at /admin (or any /admin/* route) when signed out
  if (!isAuthenticated) {
    return <AdminLoginPage stayOnCurrentRoute />;
  }

  if (roles.length && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
