import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate('/admin', { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07070b] flex items-center justify-center p-4 relative overflow-hidden">
      <SEO title="Admin Login | DUS Global Music" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[540px] h-[340px] bg-violet-600/20 blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md glass-card rounded-3xl p-8 space-y-6 border border-violet-500/30 shadow-glow">
        <div className="text-center space-y-3">
          <BrandLogo variant="white" className="h-11 w-auto mx-auto" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Label Admin Portal</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Sign in with your administrator credentials to manage DUS Global Music.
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
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dusglobalmusic.local"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold text-sm shadow-glow disabled:opacity-60 transition"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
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
