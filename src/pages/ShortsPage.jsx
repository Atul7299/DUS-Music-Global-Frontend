import { Flame, Volume2, VolumeX } from 'lucide-react';
import SEO from '../components/SEO';
import { useSiteData } from '../hooks/useSiteData';
import ShortVideoCard from '../components/ShortVideoCard';
import { useHoverAudioUnlock } from '../components/TrendingShorts';

export default function ShortsPage() {
  const { data } = useSiteData();
  const shorts = data.shorts || [];
  const { soundEnabled, hasInteracted, toggleSound, unlockAudio } = useHoverAudioUnlock();

  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="shorts"
        title="Trending Music Shorts | DUS STUDIOS LTD"
        description="Experience the Music. Feel the Moments. Hover to preview with sound and click to open on YouTube."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              <Flame className="w-3.5 h-3.5 text-fuchsia-400" /> Hover to Play • Click for YouTube
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-white mt-2">
              TRENDING MUSIC SHORTS
            </h1>
            <p className="text-zinc-400 mt-2">
              Experience the Music. Feel the Moments. Hover over any card to preview with audio, or click to open that exact video on YouTube.
            </p>
          </div>

          <button
            type="button"
            data-sound-toggle="true"
            onClick={toggleSound}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition shrink-0 ${
              soundEnabled && hasInteracted
                ? 'bg-violet-600/25 border-violet-400/60 text-white'
                : 'bg-white/5 border-white/15 text-zinc-200'
            }`}
          >
            {soundEnabled && hasInteracted ? (
              <>
                <Volume2 className="w-4 h-4 text-violet-300" /> Hover Sound: ON
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-fuchsia-400" />
                {soundEnabled ? 'Enable Hover Sound' : 'Hover Sound: OFF'}
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {shorts.map((short, idx) => (
            <ShortVideoCard
              key={short._id || idx}
              short={short}
              idx={idx}
              soundEnabled={soundEnabled}
              hasInteracted={hasInteracted}
              onToggleSound={toggleSound}
              onUnlockAudio={unlockAudio}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
