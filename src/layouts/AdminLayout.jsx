import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Music,
  Film,
  Briefcase,
  Inbox,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Artists', to: '/admin/artists', icon: Users },
  { label: 'Songs & Albums', to: '/admin/catalog', icon: Music },
  { label: 'Shorts & Videos', to: '/admin/media-videos', icon: Film },
  { label: 'DUS Bhakti Sagar', to: '/admin/bhakti-sagar', icon: Music },
  { label: 'Services', to: '/admin/services', icon: Briefcase },
  { label: 'Enquiries & Distribution', to: '/admin/submissions', icon: Inbox },
  { label: 'Media Library', to: '/admin/media', icon: ImageIcon },
  { label: 'SEO & Site Settings', to: '/admin/seo', icon: Settings },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#07070b] text-white flex">
      <SEO title="Admin Panel | DUS STUDIOS LTD" robots="noindex, nofollow" />
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#0c0c14] border-r border-white/10 flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
            <Link to="/admin" className="flex items-center gap-3">
              <BrandLogo variant="white" className="h-9 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-5">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-3">
              Label Management
            </p>
            <nav className="space-y-1">
              {ADMIN_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? 'bg-violet-600/25 text-white border border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-zinc-400 truncate">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider bg-violet-600/30 text-violet-200">
              Role: {user?.role}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-200 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-xs font-medium text-red-300 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-8 border-b border-white/10 bg-[#0a0a12]/80 backdrop-blur-md flex items-center justify-between lg:justify-end">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-xl bg-white/5 text-white"
            aria-label="Open admin sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-xs text-zinc-400">
            DUS STUDIOS LTD • Content & Operations Portal
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
