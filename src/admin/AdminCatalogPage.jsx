import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import ImagePickerField from './ImagePickerField';

const EMPTY_SONG = {
  title: '',
  artistName: '',
  releaseDate: '2026-12-01',
  artwork: '/images/album-1.webp',
  genre: 'Pop / Fusion',
  language: 'Hindi',
  duration: '3:20',
  youtubeUrl: '',
  spotifyUrl: '',
  isSample: false,
};

const EMPTY_ALBUM = {
  title: '',
  artistName: '',
  releaseDate: '2026-12-01',
  coverImage: '/images/album-2.webp',
  genre: 'Pop / Fusion',
  description: '',
  youtubeUrl: '',
  spotifyUrl: '',
  isSample: false,
};

export default function AdminCatalogPage() {
  const { refresh } = useSiteData();
  const [tab, setTab] = useState('songs');
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_SONG);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const [s, a] = await Promise.all([adminService.list('songs'), adminService.list('albums')]);
    setSongs(s);
    setAlbums(a);
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (type, item = null) => {
    if (type === 'songs') {
      setForm(item ? { ...EMPTY_SONG, ...item } : EMPTY_SONG);
    } else {
      setForm(item ? { ...EMPTY_ALBUM, ...item } : EMPTY_ALBUM);
    }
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
    if (!window.confirm('Delete this item?')) return;
    await adminService.remove(type, id);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Songs & Albums</h1>
          <p className="text-sm text-zinc-400">
            Manage Latest Music Releases, singles, EPs, and streaming links.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openModal(tab)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-glow"
          >
            <Plus className="w-4 h-4" /> Add {tab === 'songs' ? 'Song' : 'Album'}
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-3">
        {['songs', 'albums'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
              tab === t
                ? 'bg-violet-600 text-white'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {t} ({t === 'songs' ? songs.length : albums.length})
          </button>
        ))}
      </div>

      {tab === 'songs' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {songs.map((song) => (
            <div key={song._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
              <img
                src={resolveMediaUrl(song.artwork)}
                alt={song.title}
                className="h-44 w-full object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-display font-bold text-white">{song.title}</h3>
                  <p className="text-xs text-violet-300 mt-0.5">{song.artistName}</p>
                  <p className="text-xs text-zinc-400 mt-1">
                    {song.genre} • {song.releaseDate}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => openModal('songs', song)}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium inline-flex items-center justify-center gap-1"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete('songs', song._id)}
                    className="px-3 py-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-red-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {albums.map((album) => (
            <div key={album._id} className="glass-card rounded-2xl p-5 flex gap-4 items-center">
              <img
                src={resolveMediaUrl(album.coverImage)}
                alt={album.title}
                className="w-24 h-24 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-white truncate">{album.title}</h3>
                <p className="text-xs text-violet-300">{album.artistName}</p>
                <p className="text-xs text-zinc-400 mt-1">{album.releaseDate}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => openModal('albums', album)}
                    className="px-3 py-1.5 rounded-lg bg-white/5 text-xs"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete('albums', album._id)}
                    className="px-3 py-1.5 rounded-lg bg-red-600/15 text-red-300 text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 border border-violet-500/30">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                {editing.id === 'new' ? 'Add' : 'Edit'} {editing.type === 'songs' ? 'Song' : 'Album'}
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
                placeholder="Title *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.artistName}
                  onChange={(e) => setForm({ ...form, artistName: e.target.value })}
                  placeholder="Artist Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
                <input
                  type="date"
                  required
                  value={form.releaseDate}
                  onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={form.genre}
                  onChange={(e) => setForm({ ...form, genre: e.target.value })}
                  placeholder="Genre"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
                {editing.type === 'songs' && (
                  <input
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    placeholder="Duration (e.g. 3:25)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                )}
              </div>

              <ImagePickerField
                label="Artwork / Cover Image *"
                value={editing.type === 'songs' ? form.artwork : form.coverImage}
                onChange={(url) =>
                  setForm(
                    editing.type === 'songs'
                      ? { ...form, artwork: url }
                      : { ...form, coverImage: url }
                  )
                }
                category="artwork"
              />

              <input
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                placeholder="YouTube URL"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <input
                value={form.spotifyUrl}
                onChange={(e) => setForm({ ...form, spotifyUrl: e.target.value })}
                placeholder="Spotify URL (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />

              {editing.type === 'albums' && (
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Album description"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              )}

              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={Boolean(form.isSample)}
                  onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
                />
                Mark as Sample Demo Item
              </label>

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
