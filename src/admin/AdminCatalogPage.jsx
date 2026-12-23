import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, Check, Search, CheckCircle2, Youtube, Music2 } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import { getYoutubeThumbnail } from '../utils/youtube';
import ImagePickerField from './ImagePickerField';

const TODAY = () => new Date().toISOString().slice(0, 10);

const createEmptySong = () => ({
  title: '',
  artistName: '',
  releaseDate: TODAY(),
  artwork: '/images/short-yt-1.webp',
  genre: 'Pop / Fusion',
  language: 'Hindi',
  duration: '3:30',
  youtubeUrl: '',
  spotifyUrl: '',
  isFeatured: true,
  isSample: false,
});

const createEmptyAlbum = () => ({
  title: '',
  artistName: '',
  releaseDate: TODAY(),
  coverImage: '/images/release-1.webp',
  genre: 'Pop / Fusion',
  description: '',
  youtubeUrl: '',
  spotifyUrl: '',
  isSample: false,
});

export default function AdminCatalogPage() {
  const { refresh } = useSiteData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState('songs');
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(createEmptySong);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const load = async () => {
    const [s, a] = await Promise.all([adminService.list('songs'), adminService.list('albums')]);
    setSongs(Array.isArray(s) ? s : []);
    setAlbums(Array.isArray(a) ? a : []);
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (searchParams.get('add') === 'song') {
      setTab('songs');
      setForm(createEmptySong());
      setEditing({ type: 'songs', id: 'new' });
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter(
      (s) =>
        s.title?.toLowerCase().includes(q) ||
        s.artistName?.toLowerCase().includes(q) ||
        s.genre?.toLowerCase().includes(q) ||
        s.language?.toLowerCase().includes(q)
    );
  }, [songs, query]);

  const openModal = (type, item = null) => {
    if (type === 'songs') {
      setForm(item ? { ...createEmptySong(), ...item } : createEmptySong());
    } else {
      setForm(item ? { ...createEmptyAlbum(), ...item } : createEmptyAlbum());
    }
    setEditing({ type, id: item?._id || 'new' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      if (editing.id === 'new') {
        await adminService.create(editing.type, form);
        setNotice(
          editing.type === 'songs'
            ? `"${form.title}" added! It is now visible in Latest Music Releases.`
            : `"${form.title}" album added!`
        );
      } else {
        await adminService.update(editing.type, editing.id, form);
        setNotice(`"${form.title}" updated successfully.`);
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
            Add new songs with YouTube/Spotify links & artwork — new releases appear directly on the website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openModal(tab)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-sm font-semibold text-white shadow-glow transition"
          >
            <Plus className="w-4 h-4" /> Add {tab === 'songs' ? 'New Song' : 'Album'}
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs text-emerald-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{notice}</span>
          </div>
          <button type="button" onClick={() => setNotice('')}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex gap-2">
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

        {tab === 'songs' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search songs or artist..."
              className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white/5 border border-white/10 focus:border-violet-500 focus:outline-none text-xs text-white"
            />
          </div>
        )}
      </div>

      {tab === 'songs' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSongs.map((song) => (
            <div key={song._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
              <div className="relative">
                <img
                  src={resolveMediaUrl(song.artwork)}
                  alt={song.title}
                  className="h-44 w-full object-cover"
                />
                {song.language && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 border border-white/15 text-[10px] font-semibold text-violet-200">
                    {song.language}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-display font-bold text-white line-clamp-1">{song.title}</h3>
                  <p className="text-xs text-violet-300 mt-0.5">{song.artistName}</p>
                  <p className="text-xs text-zinc-400 mt-1">
                    {song.genre} • {song.releaseDate} {song.duration ? `• ${song.duration}` : ''}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-zinc-400">
                    {song.youtubeUrl && (
                      <span className="inline-flex items-center gap-1 text-red-300">
                        <Youtube className="w-3.5 h-3.5" /> YouTube
                      </span>
                    )}
                    {song.spotifyUrl && (
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <Music2 className="w-3.5 h-3.5" /> Spotify
                      </span>
                    )}
                  </div>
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
          {filteredSongs.length === 0 && (
            <p className="col-span-full text-center text-sm text-zinc-400 py-10">
              No songs matched your search. Click &ldquo;Add New Song&rdquo; above to add one.
            </p>
          )}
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
                {editing.id === 'new' ? 'Add New' : 'Edit'}{' '}
                {editing.type === 'songs' ? 'Song' : 'Album'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  {editing.type === 'songs' ? 'Song Title *' : 'Album / EP Title *'}
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder={editing.type === 'songs' ? 'e.g. Dil Ki Dhadkan' : 'Album Title'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Artist / Singer Name *</label>
                  <input
                    required
                    value={form.artistName}
                    onChange={(e) => setForm({ ...form, artistName: e.target.value })}
                    placeholder="e.g. Pawan Singh / Artist"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Release Date *</label>
                  <input
                    type="date"
                    required
                    value={form.releaseDate}
                    onChange={(e) => setForm({ ...form, releaseDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Genre</label>
                  <input
                    value={form.genre}
                    onChange={(e) => setForm({ ...form, genre: e.target.value })}
                    placeholder="e.g. Bhojpuri Hit, Hindi Pop"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                {editing.type === 'songs' && (
                  <>
                    <div>
                      <label className="block text-xs text-zinc-300 mb-1">Language</label>
                      <input
                        list="dus-song-languages"
                        value={form.language || ''}
                        onChange={(e) => setForm({ ...form, language: e.target.value })}
                        placeholder="Hindi / Bhojpuri"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                      />
                      <datalist id="dus-song-languages">
                        <option value="Hindi" />
                        <option value="Bhojpuri" />
                        <option value="Punjabi" />
                        <option value="Awadhi" />
                        <option value="Haryanvi" />
                        <option value="Gujarati / Indie" />
                        <option value="English" />
                      </datalist>
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-300 mb-1">Duration</label>
                      <input
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: e.target.value })}
                        placeholder="e.g. 3:45"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                      />
                    </div>
                  </>
                )}
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  YouTube Song URL (auto-fills thumbnail if using default)
                </label>
                <input
                  value={form.youtubeUrl}
                  onChange={(e) => {
                    const nextUrl = e.target.value;
                    const autoThumb =
                      editing.type === 'songs' ? getYoutubeThumbnail(nextUrl) : '';
                    setForm((prev) => ({
                      ...prev,
                      youtubeUrl: nextUrl,
                      ...(editing.type === 'songs' &&
                      autoThumb &&
                      (!prev.artwork || prev.artwork === '/images/short-yt-1.webp')
                        ? { artwork: autoThumb }
                        : {}),
                    }));
                  }}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">Spotify URL (optional)</label>
                <input
                  value={form.spotifyUrl}
                  onChange={(e) => setForm({ ...form, spotifyUrl: e.target.value })}
                  placeholder="https://open.spotify.com/track/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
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

              {editing.type === 'albums' && (
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Album description"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              )}

              <div className="flex flex-wrap gap-5">
                {editing.type === 'songs' && (
                  <label className="flex items-center gap-2 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={Boolean(form.isFeatured)}
                      onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    />
                    Featured Release
                  </label>
                )}
                <label className="flex items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isSample)}
                    onChange={(e) => setForm({ ...form, isSample: e.target.checked })}
                  />
                  Mark as Sample Demo Item
                </label>
              </div>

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
                  className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
                >
                  <Check className="w-4 h-4" /> {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
