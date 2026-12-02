import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Flame, Volume2, VolumeX } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import ShortVideoCard from './ShortVideoCard';

const FALLBACK_SHORTS = [
  {
    _id: 's1',
    title: 'Rajaji Ke Dilwa',
    artistName: 'Pawan Singh & Shivani Singh',
    thumbnail: '/images/short-yt-1.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=cQM55aOrZCg',
    durationLabel: '3:52',
    isSample: false,
  },
  {
    _id: 's2',
    title: 'Photauwa',
    artistName: 'Khesari Lal Yadav',
    thumbnail: '/images/short-yt-2.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=sO-tw97a_2g',
    durationLabel: '3:44',
    isSample: false,
  },
  {
    _id: 's3',
    title: 'Baaton Ko Teri',
    artistName: 'Arijit Singh',
    thumbnail: '/images/short-yt-3.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=c19t5ORk8Xo',
    durationLabel: '4:41',
    isSample: false,
  },
  {
    _id: 's4',
    title: 'Khalasi — Coke Studio Bharat',
    artistName: 'Aditya Gadhvi x Achint',
    thumbnail: '/images/short-yt-4.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=t7wSjy9Lv-o',
    durationLabel: '4:18',
    isSample: false,
  },
  {
    _id: 's5',
    title: 'Gawanawa Na Jaib Re',
    artistName: 'Shilpi Raj',
    thumbnail: '/images/short-yt-5.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=FC1m0rEJgXc',
    durationLabel: '3:36',
    isSample: false,
  },
  {
    _id: 's6',
    title: 'Born To Shine',
    artistName: 'Diljit Dosanjh',
    thumbnail: '/images/short-yt-6.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=dCmp56tSSmA',
    durationLabel: '3:34',
    isSample: false,
  },
  {
    _id: 's7',
    title: 'Bairi Piya (Official Video)',
    artistName: 'Shreya Ghoshal',
    thumbnail: '/images/short-yt-7.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=qJa_WD5mNho',
    durationLabel: '5:12',
    isSample: false,
  },
  {
    _id: 's8',
    title: 'Live Concert Stage Session',
    artistName: 'Sunidhi Chauhan',
    thumbnail: '/images/short-yt-8.webp',
    youtubeUrl: 'https://www.youtube.com/watch?v=56uQ9Ds_7gg',
    durationLabel: '0:48',
    isSample: false,
  },
];

export function useHoverAudioUnlock() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const unlock = (e) => {
      if (e.target?.closest?.('[data-sound-toggle]')) return;
      setHasInteracted(true);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const toggleSound = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setSoundEnabled(true);
      return;
    }
    setSoundEnabled((prev) => !prev);
  };

  return {
    soundEnabled,
    hasInteracted,
    toggleSound,
    unlockAudio: () => setHasInteracted(true),
  };
}

export default function TrendingShorts() {
  const { data } = useSiteData();
  const scrollRef = useRef(null);
  const { soundEnabled, hasInteracted, toggleSound, unlockAudio } = useHoverAudioUnlock();

  const shorts = data.shorts?.length ? data.shorts : FALLBACK_SHORTS;

  const scrollByAmount = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="trending-shorts"
      className="relative py-16 sm:py-22 bg-[#07070b] border-t border-white/10 overflow-hidden"
    >
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[240px] bg-violet-600/20 blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/35 text-violet-300 text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <Flame className="w-3.5 h-3.5 text-fuchsia-400" />
              Hover to Play • Click for YouTube
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white">
              TRENDING MUSIC SHORTS
            </h2>
            <p className="text-zinc-300 text-base sm:text-lg mt-2">
              Experience the Music. Feel the Moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-sound-toggle="true"
              onClick={toggleSound}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition ${
                soundEnabled && hasInteracted
                  ? 'bg-violet-600/25 border-violet-400/60 text-white shadow-glow'
                  : 'bg-white/5 border-white/15 text-zinc-200 hover:border-violet-400/50'
              }`}
            >
              {soundEnabled && hasInteracted ? (
                <>
                  <Volume2 className="w-4 h-4 text-violet-300" />
                  Hover Sound: ON
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-fuchsia-400" />
                  {soundEnabled ? 'Enable Hover Sound' : 'Hover Sound: OFF'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll shorts left"
              className="p-3 rounded-full glass-card hover:border-violet-400 text-white transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll shorts right"
              className="p-3 rounded-full glass-card hover:border-violet-400 text-white transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal 9:16 Carousel with Hover-to-Play + Mobile Swipe */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {shorts.map((short, idx) => (
            <ShortVideoCard
              key={short._id || idx}
              short={short}
              idx={idx}
              soundEnabled={soundEnabled}
              hasInteracted={hasInteracted}
              onToggleSound={toggleSound}
              onUnlockAudio={unlockAudio}
              className="shrink-0 w-[230px] sm:w-[265px] snap-start"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
