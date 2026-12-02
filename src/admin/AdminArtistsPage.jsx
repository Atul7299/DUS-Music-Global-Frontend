import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import ImagePickerField from './ImagePickerField';

const EMPTY_ARTIST = {
  name: '',
  slug: '',
  stageTitle: '',
  genre: '',
  bio: '',
  image: '/images/artist-1.webp',
  bannerImage: '/images/hero-1.webp',
  isFeatured: true,
  isSample: false,
  sampleNotice: '',
  popularTracks: [],
  socialLinks: { instagram: '', youtube: '', spotify: '', x: '' },
};

export default function AdminArtistsPage() {
  const { refresh } = useSiteData();
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_ARTIST);
  const [tracksText, setTracksText] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const load = () => {
    setLoading(true);
    adminService
      .list('artists')
      .then(setArtists)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setEditing('new');
    setForm(EMPTY_ARTIST);
    setTracksText('');
  };

  const openEdit = (artist) => {
    setEditing(artist._id);
    setForm({
      ...EMPTY_ARTIST,
      ...artist,
      socialLinks: { ...EMPTY_ARTIST.socialLinks, ...(artist.socialLinks || {}) },
    });
    setTracksText(
      (artist.popularTracks || [])
        .map((t) => `${t.title}|${t.youtubeUrl || ''}|${t.spotifyUrl || ''}`)
        .join('\n')
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const popularTracks = tracksText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [title, youtubeUrl = '', spotifyUrl = ''] = line.split('|').map((s) => s.trim());
        return { title, youtubeUrl, spotifyUrl };
      });

    const payload = { ...form, popularTracks };
    try {
      if (editing === 'new') {
        await adminService.create('artists', payload);
        setMessage('Artist created.');
      } else {
        await adminService.update('artists', editing, payload);
        setMessage('Artist updated.');
      }
      setEditing(null);
      load();
      refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this artist profile?')) return;
    await adminService.remove('artists', id);
    load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Manage Artists</h1>
          <p className="text-sm text-zinc-400">
            Add, edit, or delete artist profiles and dynamic profile pages.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-glow"
        >
          <Plus className="w-4 h-4" /> Add Artist
        </button>
      </div>

      {message && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-200 flex items-center justify-between">
          <span>{message}</span>
          <button type="button" onClick={() => setMessage('')}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-zinc-400 text-sm">Loading artists...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {artists.map((artist) => (
            <div key={artist._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
              <img
                src={resolveMediaUrl(artist.image)}
                alt={artist.name}
                className="h-52 w-full object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{artist.name}</h3>
                    {artist.isSample && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-violet-600/30 text-violet-200">
                        Sample
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-violet-300 mt-0.5">{artist.genre}</p>
                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{artist.bio}</p>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => openEdit(artist)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(artist._id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-xs font-medium text-red-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 border border-violet-500/30">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                {editing === 'new' ? 'Add Artist Profile' : 'Edit Artist Profile'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="p-2 text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Artist Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">URL Slug (auto if empty)</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="artist-name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Genre</label>
                  <input
                    value={form.genre}
                    onChange={(e) => setForm({ ...form, genre: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Stage Title</label>
                  <input
                    value={form.stageTitle}
                    onChange={(e) => setForm({ ...form, stageTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">Biography *</label>
                <textarea
                  rows={3}
                  required
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImagePickerField
                  label="Artist Portrait *"
                  value={form.image}
                  onChange={(url) => setForm({ ...form, image: url })}
                  category="artists"
                />
                <ImagePickerField
                  label="Profile Banner Image"
                  value={form.bannerImage}
                  onChange={(url) => setForm({ ...form, bannerImage: url })}
                  category="artists"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  Popular Tracks (one per line: Title | YouTube URL | Spotify URL)
                </label>
                <textarea
                  rows={3}
                  value={tracksText}
                  onChange={(e) => setTracksText(e.target.value)}
                  placeholder="Track Title | https://youtube.com/... | https://open.spotify.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  value={form.socialLinks.instagram}
                  onChange={(e) =>
                    setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })
                  }
                  placeholder="Instagram URL"
                  className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                />
                <input
                  value={form.socialLinks.youtube}
                  onChange={(e) =>
                    setForm({ ...form, socialLinks: { ...form.socialLinks, youtube: e.target.value } })
                  }
                  placeholder="YouTube URL"
                  className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                />
                <input
                  value={form.socialLinks.spotify}
                  onChange={(e) =>
                    setForm({ ...form, socialLinks: { ...form.socialLinks, spotify: e.target.value } })
                  }
                  placeholder="Spotify URL"
                  className="px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={Boolean(form.isSample)}
                  onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
                />
                Mark as Sample Placeholder Profile
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-5 py-2.5 rounded-full bg-white/5 text-xs font-semibold text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
                >
                  <Check className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Artist'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
