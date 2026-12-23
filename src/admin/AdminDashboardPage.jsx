import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Music,
  Disc3,
  Flame,
  Film,
  Briefcase,
  Inbox,
  Send,
  Image as ImageIcon,
  Plus,
  Search,
} from 'lucide-react';
import { adminService } from '../services/adminService';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getDashboard()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <div className="h-9 w-9 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  const counts = stats?.counts || {};
  const cards = [
    { label: 'Songs', value: counts.songs ?? 0, icon: Music, to: '/admin/catalog' },
    { label: 'Albums', value: counts.albums ?? 0, icon: Disc3, to: '/admin/catalog' },
    { label: 'DUS Bhakti Sagar', value: counts.bhajans ?? 0, icon: Music, to: '/admin/bhakti-sagar' },
    { label: 'Artists', value: counts.artists ?? 0, icon: Users, to: '/admin/artists' },
    { label: 'Music Shorts', value: counts.shorts ?? 0, icon: Flame, to: '/admin/media-videos' },
    { label: 'Music Videos', value: counts.videos ?? 0, icon: Film, to: '/admin/media-videos' },
    { label: 'Services', value: counts.services ?? 0, icon: Briefcase, to: '/admin/services' },
    {
      label: 'Contact Enquiries',
      value: counts.enquiries ?? 0,
      sub: `${counts.newEnquiries ?? 0} new`,
      icon: Inbox,
      to: '/admin/submissions',
    },
    {
      label: 'Distribution Requests',
      value: counts.distributions ?? 0,
      sub: `${counts.pendingDistributions ?? 0} pending`,
      icon: Send,
      to: '/admin/submissions',
    },
    { label: 'Media Assets', value: counts.media ?? 0, icon: ImageIcon, to: '/admin/media' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage website SEO, add new songs & releases, and monitor incoming requests.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/catalog?add=song"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-xs font-semibold text-white shadow-glow transition"
          >
            <Plus className="w-4 h-4" /> Add New Song
          </Link>
          <Link
            to="/admin/seo"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-violet-400/35 text-xs font-semibold text-violet-200 transition"
          >
            <Search className="w-4 h-4" /> SEO Control Center
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">{c.label}</p>
              <p className="font-display text-3xl font-black text-white mt-1">{c.value}</p>
              {c.sub && <p className="text-xs text-violet-300 mt-1">{c.sub}</p>}
            </div>
            <div className="w-11 h-11 rounded-2xl bg-violet-600/20 border border-violet-400/30 flex items-center justify-center text-violet-300">
              <c.icon className="w-5 h-5" />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Distribution Requests */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Recent Distribution Requests
            </h2>
            <Link to="/admin/submissions" className="text-xs text-violet-400 hover:underline">
              Manage All
            </Link>
          </div>
          {stats?.recentDistributions?.length ? (
            <div className="space-y-3">
              {stats.recentDistributions.map((d) => (
                <div
                  key={d._id}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {d.songName} — {d.artistName}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                      {d.musicLanguage} • {d.genre} • {d.phone}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase bg-violet-600/25 text-violet-200 shrink-0">
                    {d.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No distribution requests submitted yet.</p>
          )}
        </div>

        {/* Recent Contact Enquiries */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Recent Contact Enquiries
            </h2>
            <Link to="/admin/submissions" className="text-xs text-violet-400 hover:underline">
              Manage All
            </Link>
          </div>
          {stats?.recentEnquiries?.length ? (
            <div className="space-y-3">
              {stats.recentEnquiries.map((e) => (
                <div
                  key={e._id}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {e.name} — {e.subject || 'Enquiry'}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                      {e.email} • {e.phone}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase bg-emerald-600/25 text-emerald-200 shrink-0">
                    {e.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-zinc-500">No contact enquiries submitted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
