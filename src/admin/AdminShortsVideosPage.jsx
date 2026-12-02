import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check, ExternalLink } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import { getYoutubeThumbnail } from '../utils/youtube';
import ImagePickerField from './ImagePickerField';

const EMPTY_SHORT = {
  title: '',
  artistName: '',
  thumbnail: '/images/short-1.webp',
  youtubeUrl: 'https://www.youtube.com/shorts/',
  durationLabel: '0:40',
  order: 1,
  isActive: true,
  isSample: false,
};

const EMPTY_VIDEO = {
  title: '',
  artistName: '',
  description: '',
  thumbnail: '/images/hero-1.webp',
  youtubeUrl: 'https://www.youtube.com/',
  releaseDate: '2026-12-01',
  category: 'Music Video',
  isFeatured: false,
  isSample: false,
};

export default function AdminShortsVideosPage() {
  const { refresh } = useSiteData();
  const [tab, setTab] = useState('shorts');
  const [shorts, setShorts] = useState([]);
  const [videos, setVideos] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_SHORT);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const [s, v] = await Promise.all([adminService.list('shorts'), adminService.list('videos')]);
    setShorts(s);
    setVideos(v);
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (type, item = null) => {
    setForm(
      type === 'shorts'
        ? { ...EMPTY_SHORT, ...(item || {}) }
        : { ...EMPTY_VIDEO, ...(item || {}) }
    );
    setEditing({ type, id: item?._id || 'new' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing.id === 'new') {
        await adminService.create(editing.type, form);
      } else {
        await adminService.update(editing.type, editing.id, form);
      }
      setEditing(null);
      await load();
      refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Delete this video item?')) return;
    await adminService.remove(type, id);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Shorts & Music Videos</h1>
          <p className="text-sm text-zinc-400">
            Manage Trending 9:16 Music Shorts and YouTube Music Video Gallery entries.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(tab)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="w-4 h-4" /> Add {tab === 'shorts' ? 'Music Short' : 'Music Video'}
        </button>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'shorts', label: `Music Shorts (${shorts.length})` },
          { id: 'videos', label: `Music Videos (${videos.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider ${
              tab === t.id ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {(tab === 'shorts' ? shorts : videos).map((item) => (
          <div key={item._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
            <img
              src={resolveMediaUrl(item.thumbnail)}
              alt={item.title}
              className={`${tab === 'shorts' ? 'h-64' : 'h-44'} w-full object-cover`}
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-white line-clamp-1">{item.title}</h3>
                  {item.isFeatured && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-violet-600/30 text-violet-200">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs text-violet-300 mt-0.5">{item.artistName}</p>
                <a
                  href={item.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white mt-2"
                >
                  YouTube Link <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => openModal(tab, item)}
                  className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium inline-flex items-center justify-center gap-1"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(tab, item._id)}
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
                {editing.id === 'new' ? 'Add' : 'Edit'}{' '}
                {editing.type === 'shorts' ? 'Music Short' : 'Music Video'}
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
                placeholder="Video / Song Title *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <input
                required
                value={form.artistName}
                onChange={(e) => setForm({ ...form, artistName: e.target.value })}
                placeholder="Artist Name *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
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
                    thumbnail:
                      autoThumb && (!prev.thumbnail || prev.thumbnail.startsWith('/images/short-'))
                        ? autoThumb
                        : prev.thumbnail,
                  }));
                }}
                placeholder="YouTube Video / Shorts URL *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />

              <ImagePickerField
                label="Thumbnail Image *"
                value={form.thumbnail}
                onChange={(url) => setForm({ ...form, thumbnail: url })}
                category={editing.type}
              />

              {editing.type === 'shorts' ? (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={form.durationLabel}
                    onChange={(e) => setForm({ ...form, durationLabel: e.target.value })}
                    placeholder="Duration (e.g. 0:42)"
                    className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    placeholder="Order"
                    className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      placeholder="Category"
                      className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                    />
                    <input
                      type="date"
                      value={form.releaseDate}
                      onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Video description"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                  <label className="flex items-center gap-2 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={Boolean(form.isFeatured)}
                      onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    />
                    Set as Featured Video Premiere
                  </label>
                </>
              )}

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
                  <Check className="w-4 h-4" /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
