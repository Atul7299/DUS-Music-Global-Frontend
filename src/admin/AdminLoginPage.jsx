import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, ArrowLeft, Eye, EyeOff, UserCheck } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage({ stayOnCurrentRoute = false }) {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated && !stayOnCurrentRoute) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      if (!stayOnCurrentRoute) {
        navigate('/admin', { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Login failed. Please verify your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07070b] flex items-center justify-center p-4 relative overflow-hidden">
      <SEO title="Admin Login | DUS STUDIOS LTD" robots="noindex, nofollow" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[540px] h-[340px] bg-violet-600/20 blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md glass-card rounded-3xl p-8 space-y-6 border border-violet-500/30 shadow-glow">
        <div className="text-center space-y-3">
          <BrandLogo variant="white" className="h-11 w-auto mx-auto" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">DUS Studios Admin Panel</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Sign in to manage website SEO, new songs, artists, and catalog releases.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Username / Email
            </label>
            <div className="relative">
              <UserCheck className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dusstudiosltd@gmail.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-white transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold text-sm shadow-glow disabled:opacity-60 transition"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Signing In...' : 'Open Admin Panel'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-violet-300 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
