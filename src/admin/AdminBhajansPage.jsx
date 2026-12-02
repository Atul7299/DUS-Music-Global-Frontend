import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import { getYoutubeThumbnail } from '../utils/youtube';
import ImagePickerField from './ImagePickerField';

const EMPTY_BHAJAN = {
  title: '',
  artistName: '',
  speakerType: 'Maharaj Ji',
  category: 'Shiv Bhajan',
  deity: '',
  artwork: '/images/bhajan-5.webp',
  duration: '5:00',
  youtubeUrl: '',
  spotifyUrl: '',
  description: '',
  order: 1,
};

export default function AdminBhajansPage() {
  const { refresh } = useSiteData();
  const [bhajans, setBhajans] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_BHAJAN);
  const [saving, setSaving] = useState(false);

  const load = () => adminService.list('bhajans').then(setBhajans);
  useEffect(() => {
    load();
  }, []);

  const openModal = (item = null) => {
    setForm(item ? { ...EMPTY_BHAJAN, ...item } : EMPTY_BHAJAN);
    setEditing(item?._id || 'new');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing === 'new') {
        await adminService.create('bhajans', form);
      } else {
        await adminService.update('bhajans', editing, form);
      }
      setEditing(null);
      await load();
      refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this bhajan?')) return;
    await adminService.remove('bhajans', id);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">DUS Bhakti Sagar</h1>
          <p className="text-sm text-zinc-400">
            Add, edit, or manage bhajans by Maharaj Ji and devotional artists with YouTube & Spotify links.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="w-4 h-4" /> Add Bhajan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bhajans.map((b) => (
          <div key={b._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
            <img src={resolveMediaUrl(b.artwork)} alt={b.title} className="h-44 w-full object-cover" />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-amber-300 font-semibold">
                  {b.speakerType} • {b.category}
                </span>
                <h3 className="font-display font-bold text-white mt-1 line-clamp-1">{b.title}</h3>
                <p className="text-xs text-violet-300 mt-0.5">{b.artistName}</p>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => openModal(b)}
                  className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium inline-flex items-center justify-center gap-1"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(b._id)}
                  className="px-3 py-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-red-300"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 border border-violet-500/30">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                {editing === 'new' ? 'Add Bhajan' : 'Edit Bhajan'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Bhajan Title *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.artistName}
                  onChange={(e) => setForm({ ...form, artistName: e.target.value })}
                  placeholder="Maharaj Ji / Kalakar *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
                <select
                  value={form.speakerType}
                  onChange={(e) => setForm({ ...form, speakerType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                >
                  <option value="Maharaj Ji">Maharaj Ji</option>
                  <option value="Devotional Artist">Devotional Artist</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="Category (e.g. Shiv Bhajan)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
                <input
                  value={form.deity}
                  onChange={(e) => setForm({ ...form, deity: e.target.value })}
                  placeholder="Deity"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
                <input
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  placeholder="Duration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <input
                type="url"
                required
                value={form.youtubeUrl}
                onChange={(e) => {
                  const nextUrl = e.target.value;
                  const autoThumb = getYoutubeThumbnail(nextUrl);
                  setForm((prev) => ({
                    ...prev,
                    youtubeUrl: nextUrl,
                    artwork:
                      autoThumb && (!prev.artwork || prev.artwork.startsWith('/images/bhajan-'))
                        ? autoThumb
                        : prev.artwork,
                  }));
                }}
                placeholder="YouTube Video URL *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />

              <input
                type="url"
                value={form.spotifyUrl}
                onChange={(e) => setForm({ ...form, spotifyUrl: e.target.value })}
                placeholder="Spotify Track URL"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />

              <ImagePickerField
                label="Bhajan Artwork *"
                value={form.artwork}
                onChange={(url) => setForm({ ...form, artwork: url })}
                category="bhajans"
              />

              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Short description"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-full bg-white/5 text-xs text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-violet-600 text-xs font-semibold text-white"
                >
                  <Check className="w-4 h-4" /> Save Bhajan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
