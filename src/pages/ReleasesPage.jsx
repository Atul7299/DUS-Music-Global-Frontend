import { useState, useMemo } from 'react';
import { Search, Disc3, Youtube, Music2, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import LatestReleases from '../components/LatestReleases';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';

export default function ReleasesPage() {
  const { data } = useSiteData();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');

  const genres = useMemo(() => {
    const set = new Set(['All']);
    (data.songs || []).forEach((s) => s.genre && set.add(s.genre));
    return Array.from(set);
  }, [data.songs]);

  const filteredSongs = useMemo(() => {
    return (data.songs || []).filter((song) => {
      const matchGenre = genre === 'All' || song.genre === genre;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        song.title?.toLowerCase().includes(q) ||
        song.artistName?.toLowerCase().includes(q);
      return matchGenre && matchQuery;
    });
  }, [data.songs, genre, query]);

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#07070b]">
      <SEO
        title="Music Releases & Albums | DUS Global Music"
        description="Explore the latest singles, EPs, and demo releases from DUS Global Music."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              Discography & Catalog
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-white mt-2">
              MUSIC RELEASES
            </h1>
            <p className="text-zinc-400 mt-2 max-w-xl">
              Stream sample tracks, albums, and upcoming catalog entries managed by DUS Global Music.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search song or artist..."
                className="pl-10 pr-4 py-2.5 rounded-full bg-white/5 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white w-full sm:w-64"
              />
            </div>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              aria-label="Filter releases by genre"
              className="px-4 py-2.5 rounded-full bg-[#111119] border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filtered Singles Grid */}
        {query || genre !== 'All' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSongs.map((song) => (
              <div key={song._id} className="glass-card rounded-3xl overflow-hidden flex flex-col">
                <img
                  src={resolveMediaUrl(song.artwork)}
                  alt={song.title}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-6 space-y-3">
                  <h3 className="font-display text-xl font-bold text-white">{song.title}</h3>
                  <p className="text-sm text-violet-300">{song.artistName}</p>
                  <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {song.releaseDate}
                  </p>
                  <div className="flex gap-2 pt-2">
                    {song.youtubeUrl && (
                      <a
                        href={song.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 hover:border-red-400/50"
                      >
                        <Youtube className="w-3.5 h-3.5 text-red-400" /> YouTube
                      </a>
                    )}
                    {song.spotifyUrl && (
                      <a
                        href={song.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 hover:border-emerald-400/50"
                      >
                        <Music2 className="w-3.5 h-3.5 text-emerald-400" /> Spotify
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {filteredSongs.length === 0 && (
              <p className="text-zinc-400 col-span-full py-12 text-center">
                No releases matched your filter.
              </p>
            )}
          </div>
        ) : (
          <LatestReleases limit={50} showViewAll={false} />
        )}

        {/* Albums / EPs */}
        {data.albums?.length > 0 && (
          <div className="pt-8 border-t border-white/10 space-y-6">
            <div className="flex items-center gap-2">
              <Disc3 className="w-5 h-5 text-violet-400" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                ALBUMS & EPs (SAMPLE)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.albums.map((album) => (
                <div
                  key={album._id}
                  className="glass-card rounded-3xl p-5 flex flex-col sm:flex-row gap-5 items-center"
                >
                  <img
                    src={resolveMediaUrl(album.coverImage)}
                    alt={album.title}
                    className="w-full sm:w-40 aspect-square rounded-2xl object-cover"
                  />
                  <div className="space-y-2 flex-1">
                    <span className="text-[11px] uppercase tracking-wider text-violet-400 font-semibold">
                      {album.genre} • {album.releaseDate}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">{album.title}</h3>
                    <p className="text-sm text-violet-300">{album.artistName}</p>
                    {album.description && (
                      <p className="text-xs text-zinc-400 leading-relaxed">{album.description}</p>
                    )}
                    <div className="flex gap-2 pt-2">
                      {album.youtubeUrl && (
                        <a
                          href={album.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10"
                        >
                          <Youtube className="w-3.5 h-3.5 text-red-400" /> YouTube
                        </a>
                      )}
                      {album.spotifyUrl && (
                        <a
                          href={album.spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10"
                        >
                          <Music2 className="w-3.5 h-3.5 text-emerald-400" /> Spotify
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
