import { Link } from 'react-router-dom';
import { Disc3, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#07070b] flex items-center justify-center px-4 pt-20">
      <SEO title="404 — Page Not Found | DUS STUDIOS LTD" robots="noindex, nofollow" />
      <div className="glass-card rounded-3xl max-w-lg w-full p-10 text-center space-y-6 border border-violet-500/30">
        <div className="w-16 h-16 rounded-2xl bg-violet-600/20 border border-violet-400/40 flex items-center justify-center text-violet-300 mx-auto">
          <Disc3 className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Error 404
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white mt-2">
            TRACK NOT FOUND
          </h1>
          <p className="text-sm text-zinc-400 mt-3">
            The page or release link you requested does not exist or has moved.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-semibold shadow-glow"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/releases"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/15 text-white text-sm font-semibold hover:border-violet-400/50 transition"
          >
            Explore Releases
          </Link>
        </div>
      </div>
    </div>
  );
}
