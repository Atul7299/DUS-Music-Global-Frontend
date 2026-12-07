import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Youtube, Music2, Calendar, ArrowUpRight, X, Disc3, ExternalLink } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import {
  resolveSongLinks,
  getYoutubePlayerUrl,
  getSpotifyEmbedUrl,
} from '../utils/streaming';

export default function LatestReleases({
  limit = 6,
  showViewAll = true,
  songsOverride = null,
  hideHeader = false,
}) {
  const { data } = useSiteData();
  const [selectedSong, setSelectedSong] = useState(null);
  const [activePlayer, setActivePlayer] = useState(null); // 'youtube' | 'spotify' | null

  const sourceSongs = songsOverride !== null ? songsOverride : data.songs || [];
  const songs = sourceSongs.slice(0, limit);

  const openModal = (song, initialPlayer = null) => {
    setSelectedSong(song);
    setActivePlayer(initialPlayer);
  };

  const closeModal = () => {
    setSelectedSong(null);
    setActivePlayer(null);
  };

  useEffect(() => {
    if (!selectedSong) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSong]);

  const selectedLinks = selectedSong ? resolveSongLinks(selectedSong) : null;
  const youtubeEmbedUrl = selectedLinks ? getYoutubePlayerUrl(selectedLinks.youtubeUrl) : '';
  const spotifyEmbedUrl = selectedLinks ? getSpotifyEmbedUrl(selectedLinks.spotifyUrl) : '';

  return (
    <section
      id="latest-releases"
      className={hideHeader ? 'relative' : 'relative py-20 sm:py-24 bg-[#090910]'}
    >
      <div className={hideHeader ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {!hideHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
                Catalog & Singles
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
                LATEST MUSIC RELEASES
              </h2>
              <p className="text-zinc-400 mt-2 max-w-2xl">
                Fresh studio singles, regional hits, and featured releases. Click any track to preview or stream directly on YouTube and Spotify.
              </p>
            </div>
            {showViewAll && (
              <Link
                to="/releases"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card hover:border-violet-400/60 text-sm font-semibold text-white transition shrink-0"
              >
                All Releases <ArrowUpRight className="w-4 h-4 text-violet-400" />
              </Link>
            )}
          </div>
        )}

        {songs.length === 0 ? (
          <p className="text-zinc-400 py-12 text-center">No releases matched your filter.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {songs.map((song, idx) => {
              const { youtubeUrl, spotifyUrl } = resolveSongLinks(song);
              return (
                <motion.article
                  key={song._id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx, 5) * 0.05 }}
                  className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openModal(song)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openModal(song);
                      }
                    }}
                    aria-label={`Open player for ${song.title}`}
                    className="relative aspect-square overflow-hidden bg-[#12121d] cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <img
                      src={resolveMediaUrl(song.artwork)}
                      alt={`${song.title} artwork`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090910] via-[#090910]/15 to-transparent opacity-85" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/70 backdrop-blur-md border border-white/15 text-violet-200">
                        {song.genre || 'Music'}
                      </span>
                      {song.isSample && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider bg-violet-600/35 border border-violet-400/40 text-violet-100">
                          Sample
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(song);
                      }}
                      aria-label={`Listen now to ${song.title}`}
                      className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center shadow-glow-strong transition-transform duration-300 group-hover:scale-110"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-violet-300 transition line-clamp-1">
                        {song.title}
                      </h3>
                      <p className="text-sm font-medium text-violet-300 mt-1">{song.artistName}</p>
                      <div className="flex items-center gap-3 text-xs text-zinc-400 mt-2.5">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                          {song.releaseDate}
                        </span>
                        {song.duration && <span>• {song.duration}</span>}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(song)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-violet-600/25 hover:bg-violet-600 text-violet-200 hover:text-white border border-violet-500/40 transition"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Listen Now
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${song.title} on YouTube`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-red-600/25 border border-white/10 hover:border-red-400/50 text-zinc-200 transition"
                        >
                          <Youtube className="w-3.5 h-3.5 text-red-400" />
                          YouTube
                        </a>
                        <a
                          href={spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Stream ${song.title} on Spotify`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-emerald-600/25 border border-white/10 hover:border-emerald-400/50 text-zinc-200 transition"
                        >
                          <Music2 className="w-3.5 h-3.5 text-emerald-400" />
                          Spotify
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Listen Now Quick Modal */}
      {selectedSong && selectedLinks && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Listen to ${selectedSong.title}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-3xl max-w-lg w-full p-6 space-y-5 relative border border-violet-500/40 shadow-glow-strong max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close listen modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 pr-8">
              <img
                src={resolveMediaUrl(selectedSong.artwork)}
                alt={selectedSong.title}
                className="w-20 h-20 rounded-2xl object-cover border border-white/10 shrink-0"
              />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-violet-400 font-semibold">
                  <Disc3 className="w-3.5 h-3.5 animate-spin" />
                  {selectedSong.isSample ? 'Sample Release Preview' : 'Official Release'}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-1 line-clamp-2">
                  {selectedSong.title}
                </h3>
                <p className="text-sm text-zinc-300 truncate">{selectedSong.artistName}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs text-zinc-400 space-y-1.5">
              <p>
                Genre: <span className="text-zinc-200">{selectedSong.genre || 'Music'}</span> •{' '}
                Language: <span className="text-zinc-200">{selectedSong.language || 'Hindi'}</span>
              </p>
              <p>
                Release Date: <span className="text-zinc-200">{selectedSong.releaseDate}</span>
                {selectedSong.duration && (
                  <>
                    {' '}
                    • Duration: <span className="text-zinc-200">{selectedSong.duration}</span>
                  </>
                )}
              </p>
              {selectedSong.isSample && (
                <p className="text-violet-300 pt-1">
                  Note: Sample metadata shown for demonstration. Update streaming URLs anytime in the Admin Panel.
                </p>
              )}
            </div>

            {/* Embedded In-Modal Player Toggle */}
            {(youtubeEmbedUrl || spotifyEmbedUrl) && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  {youtubeEmbedUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setActivePlayer((prev) => (prev === 'youtube' ? null : 'youtube'))
                      }
                      className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                        activePlayer === 'youtube'
                          ? 'bg-red-600/30 border-red-400 text-white'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-zinc-300'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current text-red-400" />
                      {activePlayer === 'youtube' ? 'Hide YouTube Player' : 'Play Here (YouTube)'}
                    </button>
                  )}
                  {spotifyEmbedUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setActivePlayer((prev) => (prev === 'spotify' ? null : 'spotify'))
                      }
                      className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                        activePlayer === 'spotify'
                          ? 'bg-emerald-600/30 border-emerald-400 text-white'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-zinc-300'
                      }`}
                    >
                      <Music2 className="w-3.5 h-3.5 text-emerald-400" />
                      {activePlayer === 'spotify' ? 'Hide Spotify Player' : 'Play Here (Spotify)'}
                    </button>
                  )}
                </div>

                {activePlayer === 'youtube' && youtubeEmbedUrl && (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
                    <iframe
                      src={youtubeEmbedUrl}
                      title={`${selectedSong.title} YouTube Player`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                )}

                {activePlayer === 'spotify' && spotifyEmbedUrl && (
                  <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
                    <iframe
                      src={spotifyEmbedUrl}
                      title={`${selectedSong.title} Spotify Player`}
                      width="100%"
                      height="152"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="border-0"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Direct Platform Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={selectedLinks.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600/20 hover:bg-red-600/35 border border-red-500/40 text-white text-sm font-semibold transition"
              >
                <Youtube className="w-4 h-4 text-red-400" />
                Open YouTube
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={selectedLinks.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-white text-sm font-semibold transition"
              >
                <Music2 className="w-4 h-4 text-emerald-400" />
                Open Spotify
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
