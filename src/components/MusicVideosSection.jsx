import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Youtube, Play, ArrowUpRight, Film } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';

export default function MusicVideosSection({ showViewAll = true }) {
  const { data } = useSiteData();
  const videos = data.videos || [];
  if (!videos.length) return null;

  const featured = videos.find((v) => v.isFeatured) || videos[0];
  const rest = videos.filter((v) => v._id !== featured._id);

  return (
    <section id="music-videos" className="relative py-20 sm:py-24 bg-[#07070b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              <Film className="w-3.5 h-3.5" />
              Visual Storytelling (Sample Gallery)
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
              MUSIC VIDEO GALLERY
            </h2>
            <p className="text-zinc-400 mt-2 max-w-2xl">
              Cinematic premieres, live studio captures, and official performance films integrated directly with YouTube.
            </p>
          </div>
          {showViewAll && (
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card hover:border-violet-400/60 text-sm font-semibold text-white transition shrink-0"
            >
              All Music Videos <ArrowUpRight className="w-4 h-4 text-violet-400" />
            </Link>
          )}
        </div>

        {/* Featured Video Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-8 border border-violet-500/30 shadow-glow"
        >
          <a
            href={featured.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-7 relative aspect-video lg:aspect-[16/10] lg:max-h-[460px] group overflow-hidden bg-black"
          >
            <img
              src={resolveMediaUrl(featured.thumbnail)}
              alt={featured.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-violet-600/80 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider text-white">
              {featured.category || 'Featured Video'}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600/90 group-hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.65)] transition-transform duration-300 group-hover:scale-110">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
            </div>
          </a>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                Featured Premiere
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {featured.title}
              </h3>
              <p className="text-base font-medium text-violet-300">{featured.artistName}</p>
              {featured.description && (
                <p className="text-sm text-zinc-300 leading-relaxed pt-1">
                  {featured.description}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              {featured.releaseDate && (
                <span className="text-xs text-zinc-400">Released: {featured.releaseDate}</span>
              )}
              <a
                href={featured.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white text-sm font-semibold shadow-lg transition"
              >
                <Youtube className="w-4 h-4" />
                Watch on YouTube
              </a>
            </div>
          </div>
        </motion.div>

        {/* Video Grid */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rest.slice(0, 3).map((video, idx) => (
              <motion.div
                key={video._id || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
              >
                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video overflow-hidden bg-black block"
                >
                  <img
                    src={resolveMediaUrl(video.thumbnail)}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-violet-600/85 text-white flex items-center justify-center shadow-glow transition-transform group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </a>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-violet-400 font-semibold">
                      {video.category || 'Music Video'}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white mt-1 line-clamp-2">
                      {video.title}
                    </h4>
                    <p className="text-sm text-zinc-400 mt-1">{video.artistName}</p>
                  </div>
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-red-600/25 border border-white/10 hover:border-red-400/50 text-xs font-semibold text-white transition"
                  >
                    <Youtube className="w-4 h-4 text-red-400" />
                    Watch on YouTube
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
