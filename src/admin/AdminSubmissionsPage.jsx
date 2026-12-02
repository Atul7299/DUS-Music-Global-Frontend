import { useEffect, useState } from 'react';
import { Trash2, ExternalLink } from 'lucide-react';
import { adminService } from '../services/adminService';

export default function AdminSubmissionsPage() {
  const [tab, setTab] = useState('distributions');
  const [distributions, setDistributions] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  const load = async () => {
    const [d, e] = await Promise.all([
      adminService.list('distributions'),
      adminService.list('enquiries'),
    ]);
    setDistributions(d);
    setEnquiries(e);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (resource, id, status) => {
    await adminService.patch(resource, id, { status });
    load();
  };

  const removeItem = async (resource, id) => {
    if (!window.confirm('Delete this submission?')) return;
    await adminService.remove(resource, id);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">
          Enquiries & Distribution Requests
        </h1>
        <p className="text-sm text-zinc-400">
          Review incoming artist demo submissions and general label enquiries.
        </p>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={() => setTab('distributions')}
          className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider ${
            tab === 'distributions'
              ? 'bg-violet-600 text-white'
              : 'bg-white/5 text-zinc-400 hover:text-white'
          }`}
        >
          Distribution Requests ({distributions.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('enquiries')}
          className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider ${
            tab === 'enquiries'
              ? 'bg-violet-600 text-white'
              : 'bg-white/5 text-zinc-400 hover:text-white'
          }`}
        >
          Contact Enquiries ({enquiries.length})
        </button>
      </div>

      {tab === 'distributions' ? (
        <div className="space-y-4">
          {distributions.map((d) => (
            <div
              key={d._id}
              className="glass-card rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{d.songName}</h3>
                  <span className="text-xs text-violet-300 font-medium">by {d.artistName}</span>
                  <span className="px-2 py-0.5 rounded bg-white/5 text-[11px] text-zinc-300">
                    {d.musicLanguage} • {d.genre}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">
                  {d.email} • {d.phone}
                </p>
                {d.message && <p className="text-xs text-zinc-300 pt-1">{d.message}</p>}
                <a
                  href={d.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-violet-400 hover:underline pt-1"
                >
                  Open Demo / YouTube Link <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <select
                  value={d.status}
                  onChange={(e) => updateStatus('distributions', d._id, e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#0c0c14] border border-white/15 text-xs text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="approved">Approved</option>
                  <option value="declined">Declined</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeItem('distributions', d._id)}
                  className="p-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {distributions.length === 0 && (
            <p className="text-sm text-zinc-500 py-8">No distribution requests yet.</p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((e) => (
            <div
              key={e._id}
              className="glass-card rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{e.name}</h3>
                  {e.serviceInterest && (
                    <span className="px-2 py-0.5 rounded bg-violet-600/25 text-[11px] text-violet-200">
                      {e.serviceInterest}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400">
                  {e.email} • {e.phone} • {e.subject}
                </p>
                <p className="text-sm text-zinc-200 pt-1">{e.message}</p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <select
                  value={e.status}
                  onChange={(ev) => updateStatus('enquiries', e._id, ev.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#0c0c14] border border-white/15 text-xs text-white"
                >
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeItem('enquiries', e._id)}
                  className="p-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {enquiries.length === 0 && (
            <p className="text-sm text-zinc-500 py-8">No contact enquiries yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
