import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Disc3, PhoneCall } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Releases', to: '/releases' },
  { label: 'Shorts', to: '/shorts' },
  { label: 'DUS Bhakti Sagar', to: '/bhakti-sagar' },
  { label: 'Videos', to: '/videos' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07070b]/88 backdrop-blur-xl border-b border-violet-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[#07070b]/90 via-[#07070b]/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="DUS Global Music Home"
          className="flex items-center gap-3 group shrink-0"
        >
          <BrandLogo variant="white" className="h-10 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-105" />
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-2.5 xl:px-3.5 py-2 rounded-full text-sm font-medium tracking-wide whitespace-nowrap transition-all ${
                  isActive
                    ? 'text-white bg-violet-600/25 border border-violet-400/40 shadow-[0_0_20px_rgba(139,92,246,0.3)]'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <a
            href="tel:+917052657987"
            className="inline-flex items-center gap-2 px-3 xl:px-3.5 py-2 rounded-full text-xs font-medium text-zinc-200 border border-white/10 hover:border-violet-400/50 hover:text-white whitespace-nowrap transition"
          >
            <PhoneCall className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            +91 7052657987
          </a>
          <Link
            to="/distribute"
            className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-glow whitespace-nowrap transition-all"
          >
            <Disc3 className="w-4 h-4 shrink-0" />
            Distribute Music
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:border-violet-400/50 transition"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a12]/98 backdrop-blur-2xl border-b border-violet-500/20 px-4 pb-6 pt-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition ${
                    isActive
                      ? 'bg-violet-600/25 text-white border border-violet-400/30'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2.5">
              <Link
                to="/distribute"
                className="w-full text-center py-3 rounded-xl font-semibold bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-glow"
              >
                Join Our Label / Distribute Music
              </Link>
              <a
                href="tel:+917052657987"
                className="w-full text-center py-3 rounded-xl font-medium border border-white/15 text-zinc-200"
              >
                Call +91 7052657987
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
