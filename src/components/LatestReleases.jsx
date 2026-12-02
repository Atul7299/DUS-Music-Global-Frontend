import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Youtube, Music2, Calendar, ArrowUpRight, X, Disc3 } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import { extractYoutubeId } from '../utils/youtube';

function extractSpotifyTrackId(url = '') {
  const match = String(url).match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/);
  return match ? match[1] : '';
}

export default function LatestReleases({
  limit = 6,
  showViewAll = true,
  songsOverride = null,
  hideHeader = false,
}) {
  const { data } = useSiteData();
  const [selectedSong, setSelectedSong] = useState(null);
  const [playerMode, setPlayerMode] = useState('youtube');
  const sourceSongs = songsOverride ?? (data.songs || []);
  const songs = sourceSongs.slice(0, limit);

  const openModal = (song) => {
    setSelectedSong(song);
    setPlayerMode(extractYoutubeId(song.youtubeUrl) ? 'youtube' : 'spotify');
  };

  const selectedYtId = selectedSong ? extractYoutubeId(selectedSong.youtubeUrl) : '';
  const selectedSpId = selectedSong ? extractSpotifyTrackId(selectedSong.spotifyUrl) : '';

  return (
    <section id="latest-releases" className="relative py-20 sm:py-24 bg-[#090910]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
                Catalog & Featured Releases
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
                LATEST MUSIC RELEASES
              </h2>
              <p className="text-zinc-400 mt-2 max-w-2xl">
                Stream featured singles directly on YouTube and Spotify, or manage catalog releases anytime via the Admin Dashboard.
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
            {songs.map((song, idx) => (
              <motion.article
                key={song._id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden bg-[#12121d]">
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
                    onClick={() => openModal(song)}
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
                      {song.youtubeUrl && (
                        <a
                          href={song.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${song.title} on YouTube`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-red-600/25 border border-white/10 hover:border-red-400/50 text-zinc-200 transition"
                        >
                          <Youtube className="w-3.5 h-3.5 text-red-400" />
                          YouTube
                        </a>
                      )}
                      {song.spotifyUrl && (
                        <a
                          href={song.spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Stream ${song.title} on Spotify`}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-emerald-600/25 border border-white/10 hover:border-emerald-400/50 text-zinc-200 transition"
                        >
                          <Music2 className="w-3.5 h-3.5 text-emerald-400" />
                          Spotify
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Listen Now Smart Player Modal */}
      {selectedSong && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Listen to ${selectedSong.title}`}
          onClick={() => setSelectedSong(null)}
        >
          <div
            className="glass-card rounded-3xl max-w-lg w-full p-6 space-y-5 relative border border-violet-500/40 shadow-glow-strong"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSong(null)}
              aria-label="Close listen modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 pr-8">
              <img
                src={resolveMediaUrl(selectedSong.artwork)}
                alt={selectedSong.title}
                className="w-20 h-20 rounded-2xl object-cover border border-white/15 shrink-0"
              />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-violet-400 font-semibold">
                  <Disc3 className="w-3.5 h-3.5 animate-spin" />
                  Now Listening • {selectedSong.genre || 'Music'}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-1 truncate">
                  {selectedSong.title}
                </h3>
                <p className="text-sm text-zinc-300 truncate">{selectedSong.artistName}</p>
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-black/45 border border-white/10 text-xs text-zinc-300 flex flex-wrap items-center justify-between gap-2">
              <span>
                Language: <strong className="text-white">{selectedSong.language || 'Hindi'}</strong>
              </span>
              <span>
                Released: <strong className="text-white">{selectedSong.releaseDate}</strong>
              </span>
              {selectedSong.duration && (
                <span>
                  Duration: <strong className="text-white">{selectedSong.duration}</strong>
                </span>
              )}
            </div>

            {/* Inline Quick Player Switcher (YouTube Video / Spotify Track) */}
            {(selectedYtId || selectedSpId) && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  {selectedYtId && (
                    <button
                      type="button"
                      onClick={() => setPlayerMode('youtube')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                        playerMode === 'youtube'
                          ? 'bg-red-600/30 border border-red-400/60 text-white'
                          : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      YouTube Preview
                    </button>
                  )}
                  {selectedSpId && (
                    <button
                      type="button"
                      onClick={() => setPlayerMode('spotify')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                        playerMode === 'spotify'
                          ? 'bg-emerald-600/30 border border-emerald-400/60 text-white'
                          : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Spotify Player
                    </button>
                  )}
                </div>

                {playerMode === 'youtube' && selectedYtId && (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/10">
                    <iframe
                      src={`https://www.youtube.com/embed/${selectedYtId}?autoplay=1&rel=0`}
                      title={`${selectedSong.title} YouTube player`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                )}

                {playerMode === 'spotify' && selectedSpId && (
                  <div className="w-full rounded-2xl overflow-hidden bg-black border border-white/10">
                    <iframe
                      src={`https://open.spotify.com/embed/track/${selectedSpId}?theme=0`}
                      title={`${selectedSong.title} Spotify player`}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedSong.youtubeUrl && (
                <a
                  href={selectedSong.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600/20 hover:bg-red-600/35 border border-red-500/40 text-white text-sm font-semibold transition"
                >
                  <Youtube className="w-4 h-4 text-red-400" />
                  Open YouTube
                </a>
              )}
              {selectedSong.spotifyUrl && (
                <a
                  href={selectedSong.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-white text-sm font-semibold transition"
                >
                  <Music2 className="w-4 h-4 text-emerald-400" />
                  Open Spotify
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
