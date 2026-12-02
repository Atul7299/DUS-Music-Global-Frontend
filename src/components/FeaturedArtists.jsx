import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Music, Youtube, Instagram, Disc } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';

export default function FeaturedArtists({ limit = 4, showViewAll = true }) {
  const { data } = useSiteData();
  const artists = (data.artists || []).slice(0, limit);

  return (
    <section id="featured-artists" className="relative py-20 sm:py-24 bg-[#07070b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              Talent Showcase (Sample Roster)
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
              FEATURED ARTISTS
            </h2>
            <p className="text-zinc-400 mt-2 max-w-2xl">
              Explore artist profiles, discographies, and social channels. Profiles marked Sample are demonstration placeholders and do not represent official celebrity endorsements.
            </p>
          </div>
          {showViewAll && (
            <Link
              to="/artists"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card hover:border-violet-400/60 text-sm font-semibold text-white transition shrink-0"
            >
              View All Artists <ArrowRight className="w-4 h-4 text-violet-400" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artists.map((artist, idx) => (
            <motion.div
              key={artist._id || artist.slug || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#11111a]">
                <img
                  src={resolveMediaUrl(artist.image)}
                  alt={artist.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090910] via-[#090910]/30 to-transparent" />
                {artist.isSample && (
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/70 border border-violet-400/40 text-violet-200">
                    Sample Profile
                  </span>
                )}
                <div className="absolute bottom-4 inset-x-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-violet-300">
                    {artist.genre}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                    {artist.name}
                  </h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-sm text-zinc-300 line-clamp-3 leading-relaxed">
                    {artist.bio}
                  </p>

                  {artist.popularTracks?.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                        Popular Tracks
                      </p>
                      {artist.popularTracks.slice(0, 2).map((t, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-zinc-200">
                          <Music className="w-3 h-3 text-violet-400 shrink-0" />
                          <span className="truncate">{t.title}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {artist.socialLinks?.instagram && (
                      <a
                        href={artist.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${artist.name} Instagram`}
                        className="p-2 rounded-full bg-white/5 hover:bg-violet-600/30 text-zinc-300 hover:text-white transition"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {artist.socialLinks?.youtube && (
                      <a
                        href={artist.socialLinks.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${artist.name} YouTube`}
                        className="p-2 rounded-full bg-white/5 hover:bg-red-600/30 text-zinc-300 hover:text-white transition"
                      >
                        <Youtube className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {artist.socialLinks?.spotify && (
                      <a
                        href={artist.socialLinks.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${artist.name} Spotify`}
                        className="p-2 rounded-full bg-white/5 hover:bg-emerald-600/30 text-zinc-300 hover:text-white transition"
                      >
                        <Disc className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <Link
                    to={`/artists/${artist.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition"
                  >
                    View Profile
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
