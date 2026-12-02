import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Music, Youtube, Instagram, Disc, Play, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import { publicService } from '../services/publicService';
import { resolveMediaUrl } from '../services/api';
import { DEFAULT_ARTISTS, DEFAULT_SONGS } from '../data/fallbackSiteData';

export default function ArtistProfilePage() {
  const { slug } = useParams();
  const [artist, setArtist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    publicService
      .getArtistBySlug(slug)
      .then((res) => {
        if (res && typeof res === 'object' && res.artist) {
          setArtist(res.artist);
          setSongs(res.songs || []);
          return;
        }
        throw new Error('Invalid API response');
      })
      .catch((err) => {
        const isBackendNotFound =
          err?.response?.status === 404 &&
          err.response?.headers?.['content-type']?.includes('application/json');
        const fallbackArtist = !isBackendNotFound
          ? DEFAULT_ARTISTS.find((a) => a.slug === slug)
          : null;
        if (fallbackArtist) {
          setArtist(fallbackArtist);
          setSongs(DEFAULT_SONGS.filter((s) => s.artistId === fallbackArtist._id));
        } else {
          setError('Artist profile could not be found.');
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-[#07070b]">
        <div className="h-10 w-10 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error || !artist) {
    return (
      <div className="min-h-screen pt-32 px-4 flex flex-col items-center justify-center text-center bg-[#07070b] space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Artist Not Found</h1>
        <p className="text-zinc-400">{error}</p>
        <Link
          to="/artists"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Artists
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07070b] pb-20">
      <SEO
        title={artist.seoTitle || `${artist.name} | DUS Global Music`}
        description={artist.seoDescription || artist.bio}
        image={resolveMediaUrl(artist.image)}
      />

      {/* Cinematic Banner */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={resolveMediaUrl(artist.bannerImage || artist.image)}
          alt={`${artist.name} banner`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-[#07070b]/65 to-[#07070b]/40" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 relative z-10 space-y-12">
        <Link
          to="/artists"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-300 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> All Artists
        </Link>

        <div className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <img
              src={resolveMediaUrl(artist.image)}
              alt={artist.name}
              className="w-full aspect-[3/4] object-cover rounded-2xl border border-violet-500/30 shadow-glow"
            />
          </div>
          <div className="md:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-600/25 border border-violet-400/40 text-violet-200">
                {artist.genre}
              </span>
              {artist.isSample && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/15 text-zinc-300">
                  {artist.sampleNotice || 'Sample Profile (Replaceable in /admin)'}
                </span>
              )}
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
                {artist.name}
              </h1>
              {artist.stageTitle && (
                <p className="text-sm text-violet-300 font-medium mt-1">{artist.stageTitle}</p>
              )}
            </div>

            <p className="text-zinc-300 leading-relaxed text-base">{artist.bio}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {artist.socialLinks?.instagram && (
                <a
                  href={artist.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-violet-600/30 border border-white/10 text-xs font-semibold text-white transition"
                >
                  <Instagram className="w-4 h-4 text-pink-400" /> Instagram
                </a>
              )}
              {artist.socialLinks?.youtube && (
                <a
                  href={artist.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-red-600/30 border border-white/10 text-xs font-semibold text-white transition"
                >
                  <Youtube className="w-4 h-4 text-red-400" /> YouTube
                </a>
              )}
              {artist.socialLinks?.spotify && (
                <a
                  href={artist.socialLinks.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-emerald-600/30 border border-white/10 text-xs font-semibold text-white transition"
                >
                  <Disc className="w-4 h-4 text-emerald-400" /> Spotify
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Popular Tracks */}
        {artist.popularTracks?.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Music className="w-5 h-5 text-violet-400" />
              Popular Tracks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {artist.popularTracks.map((track, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-violet-600/25 border border-violet-400/30 flex items-center justify-center text-violet-300 font-bold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{track.title}</p>
                      {track.duration && (
                        <p className="text-xs text-zinc-400">{track.duration}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {track.youtubeUrl && (
                      <a
                        href={track.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Play ${track.title} on YouTube`}
                        className="p-2.5 rounded-full bg-red-600/20 hover:bg-red-600/40 text-red-300 transition"
                      >
                        <Play className="w-4 h-4 fill-current" />
                      </a>
                    )}
                    {track.spotifyUrl && (
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Play ${track.title} on Spotify`}
                        className="p-2.5 rounded-full bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 transition"
                      >
                        <Disc className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Catalog Releases by this Artist */}
        {songs.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">Catalog Releases</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {songs.map((song) => (
                <div key={song._id} className="glass-card rounded-3xl overflow-hidden">
                  <img
                    src={resolveMediaUrl(song.artwork)}
                    alt={song.title}
                    className="aspect-square w-full object-cover"
                  />
                  <div className="p-5 space-y-2">
                    <h3 className="font-display text-lg font-bold text-white">{song.title}</h3>
                    <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {song.releaseDate}
                    </p>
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
