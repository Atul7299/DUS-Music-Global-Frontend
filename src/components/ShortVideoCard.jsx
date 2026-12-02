import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink, Volume2, VolumeX } from 'lucide-react';
import { resolveMediaUrl } from '../services/api';
import { extractYoutubeId, getYoutubeEmbedUrl } from '../utils/youtube';

export default function ShortVideoCard({
  short,
  idx = 0,
  soundEnabled,
  hasInteracted,
  onToggleSound,
  onUnlockAudio,
  className = '',
}) {
  const [isHovered, setIsHovered] = useState(false);
  const iframeRef = useRef(null);
  const videoId = extractYoutubeId(short.youtubeUrl);
  const shouldMute = !(soundEnabled && hasInteracted);
  const embedSrc = isHovered && videoId ? getYoutubeEmbedUrl(videoId, { muted: shouldMute }) : '';

  // Sync mute state live via YouTube IFrame postMessage when sound toggle changes during hover
  useEffect(() => {
    if (!isHovered || !iframeRef.current?.contentWindow) return;
    const win = iframeRef.current.contentWindow;
    const cmd = soundEnabled && hasInteracted ? 'unMute' : 'mute';
    win.postMessage(JSON.stringify({ event: 'command', func: cmd, args: [] }), '*');
    if (soundEnabled && hasInteracted) {
      win.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }), '*');
      win.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
    }
  }, [soundEnabled, hasInteracted, isHovered]);

  const handleIframeLoad = () => {
    if (!iframeRef.current?.contentWindow) return;
    const win = iframeRef.current.contentWindow;
    win.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
    if (soundEnabled && hasInteracted) {
      win.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*');
      win.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [100] }), '*');
    }
  };

  return (
    <motion.a
      href={short.youtubeUrl || 'https://www.youtube.com/'}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(idx, 7) * 0.04 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={() => {
        onUnlockAudio?.();
        setIsHovered(false);
      }}
      className={`group relative aspect-[9/16] rounded-3xl overflow-hidden border border-violet-500/30 bg-[#0b0b13] transition-all duration-300 hover:-translate-y-2 hover:border-violet-400 hover:shadow-[0_0_48px_-6px_rgba(168,85,247,0.85)] focus:outline-none focus:ring-2 focus:ring-violet-500 ${className}`}
      aria-label={`Watch ${short.title} by ${short.artistName} on YouTube`}
    >
      {/* Thumbnail Image */}
      <img
        src={resolveMediaUrl(short.thumbnail)}
        alt={`${short.title} — ${short.artistName}`}
        loading="lazy"
        className={`w-full h-full object-cover object-center transition-all duration-500 ${
          isHovered && videoId ? 'opacity-20 scale-105' : 'opacity-100 group-hover:scale-105'
        }`}
      />

      {/* Live Hover Video & Audio Player (pointer-events-none so card click opens YouTube directly) */}
      {isHovered && embedSrc && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden bg-black">
          <iframe
            ref={iframeRef}
            src={embedSrc}
            onLoad={handleIframeLoad}
            title={`Preview: ${short.title}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            className="w-full h-full scale-[1.02] border-0 pointer-events-none"
          />
        </div>
      )}

      {/* Subtle Dark Gradients */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#050509] via-transparent to-black/45" />

      {/* Top Controls: Status & Sound Toggle */}
      <div className="absolute top-3.5 inset-x-3.5 z-30 flex items-center justify-between gap-2">
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border transition ${
            isHovered && videoId
              ? 'bg-violet-600/85 border-violet-300/60 text-white shadow-glow'
              : 'bg-black/70 border-white/15 text-violet-200'
          }`}
        >
          {isHovered && videoId
            ? shouldMute
              ? 'Playing (Muted)'
              : 'Playing • Audio'
            : short.durationLabel || 'YouTube'}
        </span>

        <button
          type="button"
          data-sound-toggle="true"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleSound?.();
          }}
          aria-label={soundEnabled && hasInteracted ? 'Mute hover preview' : 'Enable sound on hover'}
          title={soundEnabled && hasInteracted ? 'Mute hover audio' : 'Enable hover audio'}
          className="p-2 rounded-full bg-black/75 hover:bg-violet-600 border border-white/20 text-white backdrop-blur-md transition"
        >
          {soundEnabled && hasInteracted ? (
            <Volume2 className="w-3.5 h-3.5 text-violet-300" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-zinc-300" />
          )}
        </button>
      </div>

      {/* Center Play Overlay (fades out while video is actively playing on hover) */}
      <div
        className={`absolute inset-0 z-20 pointer-events-none flex items-center justify-center transition-opacity duration-300 ${
          isHovered && videoId ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-violet-500/40 blur-md group-hover:scale-125 transition-transform duration-300" />
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 border border-violet-200/50 flex items-center justify-center text-white shadow-[0_0_32px_rgba(168,85,247,0.9)] transition-transform duration-300 group-hover:scale-110">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </div>
        </div>
      </div>

      {/* Bottom Metadata + Direct YouTube Cue */}
      <div className="absolute bottom-0 inset-x-0 z-30 p-4 space-y-1 bg-gradient-to-t from-black/95 via-black/70 to-transparent pointer-events-none">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-300 truncate">
          {short.artistName}
        </p>
        <div className="flex items-end justify-between gap-2">
          <h3 className="font-display text-base font-bold text-white leading-snug line-clamp-2">
            {short.title}
          </h3>
          <ExternalLink className="w-4 h-4 text-zinc-300 shrink-0 opacity-85 group-hover:opacity-100 group-hover:text-violet-300 transition" />
        </div>
      </div>
    </motion.a>
  );
}
