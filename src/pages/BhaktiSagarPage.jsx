import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  X,
  Play,
  Youtube,
  Music2,
  Sparkles,
  SkipBack,
  SkipForward,
  Radio,
} from 'lucide-react';
import SEO from '../components/SEO';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';
import { publicService } from '../services/publicService';
import { DEFAULT_BHAJANS } from '../data/fallbackSiteData';
import { extractYoutubeId } from '../utils/youtube';

function extractSpotifyTrackId(url = '') {
  const match = String(url).match(/open\.spotify\.com\/track\/([a-zA-Z0-9]+)/);
  return match ? match[1] : '';
}

const QUICK_CHIPS = [
  'All Bhajans',
  'Maharaj Ji',
  'Pandit Pradeep Mishra Ji',
  'Aniruddhacharya Ji Maharaj',
  'Jaya Kishori Ji',
  'Indresh Upadhyay Ji',
  'Shiv Bhajan',
  'Krishna Bhajan',
  'Hanuman & Ram',
  'Bhojpuri Bhakti',
  'Kirtan',
];

export default function BhaktiSagarPage() {
  const { data } = useSiteData();
  const [fallbackBhajans, setFallbackBhajans] = useState(DEFAULT_BHAJANS);
  const bhajans =
    data.bhajans && data.bhajans.length > 0 ? data.bhajans : fallbackBhajans;
  const playerRef = useRef(null);

  useEffect(() => {
    if (!data.bhajans || data.bhajans.length === 0) {
      publicService
        .getBhajans()
        .then((res) => {
          if (Array.isArray(res) && res.length > 0) setFallbackBhajans(res);
        })
        .catch(() => {});
    }
  }, [data.bhajans]);

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Bhajans');
  const [activeBhajan, setActiveBhajan] = useState(null);
  const [playerMode, setPlayerMode] = useState('youtube');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bhajans.filter((item) => {
      const matchChip =
        activeFilter === 'All Bhajans' ||
        item.speakerType === activeFilter ||
        item.category === activeFilter ||
        item.artistName === activeFilter;

      const matchQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.artistName?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.deity?.toLowerCase().includes(q) ||
        item.speakerType?.toLowerCase().includes(q);

      return matchChip && matchQuery;
    });
  }, [bhajans, activeFilter, query]);

  const playOnSite = (bhajan, preferredMode = 'youtube') => {
    setActiveBhajan(bhajan);
    const hasYt = Boolean(extractYoutubeId(bhajan.youtubeUrl));
    const hasSp = Boolean(extractSpotifyTrackId(bhajan.spotifyUrl));
    if (preferredMode === 'spotify' && hasSp) {
      setPlayerMode('spotify');
    } else if (hasYt) {
      setPlayerMode('youtube');
    } else if (hasSp) {
      setPlayerMode('spotify');
    }
    setTimeout(() => {
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const stepTrack = (dir) => {
    if (!activeBhajan || !filtered.length) return;
    const idx = filtered.findIndex((b) => b._id === activeBhajan._id);
    const nextIdx = (idx + dir + filtered.length) % filtered.length;
    playOnSite(filtered[nextIdx], playerMode);
  };

  const activeYtId = activeBhajan ? extractYoutubeId(activeBhajan.youtubeUrl) : '';
  const activeSpId = activeBhajan ? extractSpotifyTrackId(activeBhajan.spotifyUrl) : '';

  return (
    <div className="min-h-screen bg-[#07070b] pt-28 pb-20 relative overflow-hidden">
      <SEO
        pageKey="bhaktiSagar"
        title="DUS Bhakti Sagar — Bhajans, Kirtan & Maharaj Ji | DUS STUDIOS LTD"
        description="Search and listen to devotional bhajans by Pandit Pradeep Mishra Ji, Aniruddhacharya Ji Maharaj, Jaya Kishori Ji, Indresh Upadhyay Ji, Hariharan, Jubin Nautiyal, Pawan Singh, and Khesari Lal Yadav."
      />

      {/* Ambient Saffron & Violet Aura */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[340px] rounded-full bg-amber-500/12 blur-[150px] pointer-events-none" />
      <div className="absolute top-32 right-0 w-[460px] h-[380px] rounded-full bg-violet-600/18 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Prominent Search Bar */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-amber-400/25 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-semibold uppercase tracking-[0.22em]">
                <Sparkles className="w-3.5 h-3.5" />
                Devotional Collection • Bhajan & Kirtan
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tight">
                DUS{' '}
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-violet-400 bg-clip-text text-transparent">
                  BHAKTI SAGAR
                </span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-300 max-w-2xl">
                Listen to sacred bhajans by Pujya Maharaj Ji (Pradeep Mishra Ji, Aniruddhacharya Ji, Jaya Kishori Ji, Indresh Upadhyay Ji, Bageshwar Dham) and devotional artists right here, or open directly on YouTube and Spotify.
              </p>
            </div>

            <div className="text-xs text-zinc-400 shrink-0">
              Showing <strong className="text-white">{filtered.length}</strong> of{' '}
              <strong className="text-white">{bhajans.length}</strong> bhajans
            </div>
          </div>

          {/* Top Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-amber-300 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bhajan, Maharaj Ji (Pradeep Mishra, Aniruddhacharya, Jaya Kishori...), artist, or deity (Shiv, Krishna, Ram, Hanuman)..."
              aria-label="Search bhajans"
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-black/60 border border-white/15 focus:border-amber-400 focus:outline-none text-sm sm:text-base text-white placeholder-zinc-400 shadow-inner"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Maharaj Ji & Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveFilter(chip)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition border ${
                  activeFilter === chip
                    ? 'bg-gradient-to-r from-amber-500 to-violet-600 text-white border-amber-300/60 shadow-glow'
                    : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:border-amber-400/40'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Website Theater Player (Plays directly on website with YouTube Video + Spotify Player) */}
        {activeBhajan && (
          <motion.div
            ref={playerRef}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl p-6 sm:p-8 border border-amber-400/40 shadow-[0_0_50px_-10px_rgba(245,158,11,0.35)] space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={resolveMediaUrl(activeBhajan.artwork)}
                  alt={activeBhajan.title}
                  className="w-16 h-16 rounded-2xl object-cover border border-amber-400/40 shrink-0"
                />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    Playing on DUS Bhakti Sagar
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white truncate">
                    {activeBhajan.title}
                  </h2>
                  <p className="text-sm text-violet-300 truncate">{activeBhajan.artistName}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepTrack(-1)}
                  aria-label="Previous bhajan"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepTrack(1)}
                  aria-label="Next bhajan"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBhajan(null)}
                  aria-label="Close inline bhajan player"
                  className="p-2.5 rounded-full bg-white/5 hover:bg-red-600/30 border border-white/10 text-zinc-300 hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Player Mode Tabs + External Open Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {activeYtId && (
                  <button
                    type="button"
                    onClick={() => setPlayerMode('youtube')}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                      playerMode === 'youtube'
                        ? 'bg-red-600/35 border border-red-400 text-white'
                        : 'bg-white/5 border border-white/10 text-zinc-300 hover:text-white'
                    }`}
                  >
                    YouTube Video Player
                  </button>
                )}
                {activeSpId && (
                  <button
                    type="button"
                    onClick={() => setPlayerMode('spotify')}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                      playerMode === 'spotify'
                        ? 'bg-emerald-600/35 border border-emerald-400 text-white'
                        : 'bg-white/5 border border-white/10 text-zinc-300 hover:text-white'
                    }`}
                  >
                    Spotify Audio Player
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeBhajan.youtubeUrl && (
                  <a
                    href={activeBhajan.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/25 hover:bg-red-600/45 border border-red-500/40 text-xs font-semibold text-white transition"
                  >
                    <Youtube className="w-4 h-4 text-red-400" />
                    Watch on YouTube
                  </a>
                )}
                {activeBhajan.spotifyUrl && (
                  <a
                    href={activeBhajan.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600/25 hover:bg-emerald-600/45 border border-emerald-500/40 text-xs font-semibold text-white transition"
                  >
                    <Music2 className="w-4 h-4 text-emerald-400" />
                    Listen on Spotify
                  </a>
                )}
              </div>
            </div>

            {/* Embedded Player */}
            {playerMode === 'youtube' && activeYtId && (
              <div className="aspect-video max-h-[440px] w-full rounded-2xl overflow-hidden bg-black border border-white/10">
                <iframe
                  src={`https://www.youtube.com/embed/${activeYtId}?autoplay=1&rel=0`}
                  title={`${activeBhajan.title} YouTube video player`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            )}

            {playerMode === 'spotify' && activeSpId && (
              <div className="w-full rounded-2xl overflow-hidden bg-black border border-white/10">
                <iframe
                  src={`https://open.spotify.com/embed/track/${activeSpId}?theme=0`}
                  title={`${activeBhajan.title} Spotify player`}
                  width="100%"
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="border-0"
                />
              </div>
            )}
          </motion.div>
        )}

        {/* Bhajans Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center space-y-3">
            <p className="font-display text-2xl font-bold text-white">No matching bhajans found</p>
            <p className="text-sm text-zinc-400">
              Try searching for Pradeep Mishra, Aniruddhacharya, Jaya Kishori, Shiv, Krishna, or Hanuman.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveFilter('All Bhajans');
              }}
              className="mt-2 px-5 py-2.5 rounded-full bg-violet-600 text-xs font-semibold text-white"
            >
              Show All Bhajans
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((bhajan, idx) => {
              const isPlaying = activeBhajan?._id === bhajan._id;
              return (
                <motion.article
                  key={bhajan._id || idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx, 8) * 0.03 }}
                  className={`group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col ${
                    isPlaying ? 'border-amber-400/70 shadow-[0_0_35px_-8px_rgba(245,158,11,0.5)]' : ''
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden bg-[#12121d]">
                    <img
                      src={resolveMediaUrl(bhajan.artwork)}
                      alt={bhajan.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090910] via-[#090910]/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border ${
                          bhajan.speakerType === 'Maharaj Ji'
                            ? 'bg-amber-500/25 border-amber-300/50 text-amber-200'
                            : 'bg-violet-600/35 border-violet-300/40 text-violet-100'
                        }`}
                      >
                        {bhajan.speakerType}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-black/70 border border-white/15 text-zinc-200">
                        {bhajan.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => playOnSite(bhajan, 'youtube')}
                      aria-label={`Play ${bhajan.title} on website`}
                      className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-violet-600 hover:from-amber-400 hover:to-violet-500 text-white flex items-center justify-center shadow-glow-strong transition-transform duration-300 group-hover:scale-110"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-200 transition line-clamp-2">
                        {bhajan.title}
                      </h3>
                      <p className="text-sm font-semibold text-violet-300 mt-1">
                        {bhajan.artistName}
                      </p>
                      <p className="text-xs text-zinc-400 mt-1.5">
                        {bhajan.deity ? `${bhajan.deity} • ` : ''}
                        {bhajan.duration}
                      </p>
                      {bhajan.description && (
                        <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                          {bhajan.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => playOnSite(bhajan, 'youtube')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 hover:text-white border border-amber-400/40 transition"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Play Here
                      </button>

                      <div className="flex items-center gap-2">
                        {bhajan.youtubeUrl && (
                          <a
                            href={bhajan.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${bhajan.title} on YouTube`}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-medium bg-white/5 hover:bg-red-600/25 border border-white/10 hover:border-red-400/50 text-zinc-200 transition"
                          >
                            <Youtube className="w-3.5 h-3.5 text-red-400" />
                            YouTube
                          </a>
                        )}
                        {bhajan.spotifyUrl && (
                          <a
                            href={bhajan.spotifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Listen to ${bhajan.title} on Spotify`}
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
