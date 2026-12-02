import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Disc3,
  Flame,
  Users,
  Mic2,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSiteData } from '../hooks/useSiteData';
import { resolveMediaUrl } from '../services/api';

const HERO_SLIDES_FALLBACK = [
  {
    title: 'YOUR MUSIC. OUR WORLD.',
    subtitle: 'Discover. Create. Distribute. Grow.',
    caption: 'Official Music Label • Lucknow',
    description:
      'Elevating Bhojpuri, Hindi, and independent soundscapes from Lucknow to global streaming stages with world-class studio production and visual storytelling.',
    image: '/images/hero-artist-pawan.webp',
    backdropImage: '/images/hero-sonu-1.webp',
    ctaLabel: 'Explore Music',
    ctaLink: '/releases',
    visualCreditNote: 'Pawan Singh (CC BY-SA 4.0, Wikimedia Commons) — Editorial reference only.',
  },
  {
    title: 'STAGE ENERGY. STUDIO PRECISION.',
    subtitle: 'Discover. Create. Distribute. Grow.',
    caption: 'Live Performance Culture • Bhojpuri & Indian Pop',
    description:
      'From electrifying stage anthems to broadcast-ready vocal mastering, we build sound and cinema-grade music videos made to move millions.',
    image: '/images/hero-artist-khesari.webp',
    backdropImage: '/images/hero-sonu-1.webp',
    ctaLabel: 'Explore Music',
    ctaLink: '/releases',
    visualCreditNote: 'Khesari Lal Yadav — User-provided editorial reference.',
  },
  {
    title: 'DISCOVER THE NEXT BIG SOUND.',
    subtitle: 'Discover. Create. Distribute. Grow.',
    caption: 'Recording • Mixing • Artist Management',
    description:
      'Partnering with visionary vocalists, composers, and performers to shape chart-ready singles, vertical music shorts, and global release campaigns.',
    image: '/images/hero-artist-sunidhi.webp',
    backdropImage: '/images/hero-sonu-1.webp',
    ctaLabel: 'Join Our Label',
    ctaLink: '/distribute',
    visualCreditNote: 'Sunidhi Chauhan (CC BY 4.0, Wikimedia Commons) — Editorial reference only.',
  },
  {
    title: 'FROM LOCAL TALENT TO GLOBAL REACH.',
    subtitle: 'Discover. Create. Distribute. Grow.',
    caption: '150+ Global DSPs • Lucknow HQ',
    description:
      'Seamless worldwide distribution across Spotify, Apple Music, YouTube Music, and JioSaavn paired with transparent artist-first partnerships.',
    image: '/images/hero-artist-sonu.webp',
    backdropImage: '/images/hero-studio-3.webp',
    ctaLabel: 'Explore Music',
    ctaLink: '/releases',
    visualCreditNote: 'Sonu Nigam (CC BY-SA 2.0, Wikimedia Commons) — Editorial reference only.',
  },
  {
    title: 'YOUR MUSIC. OUR WORLD.',
    subtitle: 'Discover. Create. Distribute. Grow.',
    caption: 'Arena Lights • Video Production • Global Reach',
    description:
      'Crafted in Indira Nagar, Lucknow for artists ready to command live stages, viral short-form feeds, and international streaming charts.',
    image: '/images/hero-artist-shilpa.webp',
    backdropImage: '/images/hero-sonu-1.webp',
    ctaLabel: 'Join Our Label',
    ctaLink: '/distribute',
    visualCreditNote: 'Shilpa Rao concert (CC0, Wikimedia Commons) — Editorial reference only.',
  },
];

export default function HeroSlider() {
  const { data } = useSiteData();
  const cmsSlides = data.seo?.heroSlides;
  const slides =
    cmsSlides?.length >= 4 && cmsSlides[0]?.backdropImage
      ? cmsSlides
      : HERO_SLIDES_FALLBACK;

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, index]);

  const current = slides[index % slides.length];
  const heroImage = current.image || '/images/hero-artist-pawan.webp';

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      aria-label="DUS Global Music Featured Showcase"
      className="relative min-h-[760px] sm:min-h-[840px] lg:min-h-screen flex items-end lg:items-center overflow-hidden bg-[#06060b] pt-20 pb-3 lg:pb-8"
    >
      {/* 1. Ambient Electric Purple Stage Glows */}
      <div className="absolute -top-32 left-[5%] w-[500px] h-[500px] rounded-full bg-violet-700/20 blur-[160px] pointer-events-none" />
      <div className="absolute top-1/4 right-[8%] w-[520px] h-[520px] rounded-full bg-purple-600/25 blur-[160px] pointer-events-none animate-pulse" />
      <div className="absolute -bottom-24 left-[15%] w-[380px] h-[380px] rounded-full bg-fuchsia-600/15 blur-[130px] pointer-events-none" />

      {/* 2. Right-Side Full-Bleed Artist Photography Panel (Desktop: strictly right side lg:left-[45%], Mobile: full top stage) */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`artist-bleed-${heroImage}-${index}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 h-[62%] lg:h-auto lg:inset-y-0 lg:left-[45%] xl:left-[44%] lg:right-0 pointer-events-none"
        >
          <div className="relative w-full h-full overflow-hidden">
            <img
              src={resolveMediaUrl(heroImage)}
              alt={current.title}
              className="w-full h-full object-cover object-top brightness-105 contrast-105"
            />
            {/* Harmonize edges into dark obsidian & subtle electric purple rim */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#06060b] via-[#06060b]/80 to-transparent" />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#06060b]/85 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-950/40 via-transparent to-purple-800/20" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06060b] to-transparent" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 3. Seamless Cinema Gradient Overlays for Left Text Contrast */}
      <div className="hidden lg:block absolute inset-0 z-[4] bg-gradient-to-r from-[#06060b] from-35% via-[#06060b]/80 via-50% to-transparent pointer-events-none" />
      <div className="lg:hidden absolute inset-0 z-[4] bg-gradient-to-t from-[#06060b] from-38% via-[#06060b]/80 via-58% to-[#06060b]/25 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 z-[4] h-28 bg-gradient-to-b from-[#06060b]/85 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 z-[5] h-44 bg-gradient-to-t from-[#07070b] from-20% via-[#07070b]/92 via-55% to-transparent pointer-events-none" />

      {/* 4. Main Foreground Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 sm:pt-36 lg:pt-8 pb-2">
        <div className="max-w-xl lg:max-w-[560px] xl:max-w-xl space-y-3 sm:space-y-4 lg:space-y-5">
          {/* DUS Global Music Brand Lockup */}
          <div className="inline-flex flex-wrap items-center gap-3.5 px-4 py-2 rounded-2xl glass-card border border-violet-400/35 shadow-[0_0_28px_rgba(139,92,246,0.28)]">
            <BrandLogo variant="white" className="h-7 sm:h-8 w-auto" />
            <span className="h-4 w-px bg-white/20 hidden sm:block" />
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300">
              <Sparkles className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
              {current.caption || 'DUS Global Music • Lucknow'}
            </span>
          </div>

          {/* Animated Slide Headline & Copy */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`copy-${index}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="space-y-3 sm:space-y-4"
            >
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.02] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)]">
                {current.title === 'YOUR MUSIC. OUR WORLD.' ? (
                  <>
                    YOUR MUSIC.{' '}
                    <span className="text-gradient-violet block sm:inline">OUR WORLD.</span>
                  </>
                ) : (
                  current.title
                )}
              </h1>

              <p className="font-display text-lg sm:text-2xl font-semibold tracking-wide text-violet-300">
                {current.subtitle || 'Discover. Create. Distribute. Grow.'}
              </p>

              <p className="text-sm sm:text-base text-zinc-200 max-w-lg leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              to="/releases"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-glow-strong transition-all hover:scale-[1.03]"
            >
              <Play className="w-4 h-4 fill-current" />
              Explore Music
            </Link>
            <Link
              to="/distribute"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base bg-black/55 hover:bg-white/15 border border-white/25 hover:border-violet-400 text-white backdrop-blur-md transition-all"
            >
              Join Our Label
              <ArrowRight className="w-4 h-4 text-violet-300" />
            </Link>
          </div>

          {/* Quick Section Links */}
          <div className="pt-1 sm:pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            {[
              { label: 'Music Shorts', sub: '9:16 Reels', icon: Flame, href: '#trending-shorts' },
              { label: 'New Releases', sub: 'Audio & DSPs', icon: Disc3, href: '#latest-releases' },
              { label: 'Bhakti Sagar', sub: 'All Bhajans', icon: Users, href: '/bhakti-sagar', isRoute: true },
              { label: 'Studio Craft', sub: '6 Services', icon: Mic2, href: '#services' },
            ].map((pill) =>
              pill.isRoute ? (
                <Link
                  key={pill.label}
                  to={pill.href}
                  className="group px-3 py-2 sm:px-3 sm:py-2.5 rounded-2xl bg-black/50 hover:bg-violet-600/25 border border-white/10 hover:border-violet-400/50 backdrop-blur-md transition flex items-center gap-2"
                >
                  <pill.icon className="w-4 h-4 text-violet-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{pill.label}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{pill.sub}</p>
                  </div>
                </Link>
              ) : (
                <a
                  key={pill.label}
                  href={pill.href}
                  className="group px-3 py-2 sm:px-3 sm:py-2.5 rounded-2xl bg-black/50 hover:bg-violet-600/25 border border-white/10 hover:border-violet-400/50 backdrop-blur-md transition flex items-center gap-2"
                >
                  <pill.icon className="w-4 h-4 text-violet-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{pill.label}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{pill.sub}</p>
                  </div>
                </a>
              )
            )}
          </div>
        </div>

        {/* Bottom Slider Controls: Pagination Dots & Manual Arrows */}
        {slides.length > 1 && (
          <div className="mt-4 sm:mt-6 lg:mt-10 pt-3 sm:pt-4 lg:pt-5 border-t border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3" role="tablist" aria-label="Hero slide pagination">
              {slides.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  onClick={() => setIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === index
                      ? 'w-10 bg-gradient-to-r from-violet-400 to-fuchsia-500 shadow-[0_0_16px_rgba(168,85,247,0.85)]'
                      : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-medium text-zinc-400 tabular-nums">
                0{index + 1} / 0{slides.length}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero slide"
                className="p-3 rounded-full bg-black/55 hover:bg-violet-600/40 border border-white/20 hover:border-violet-400 text-white backdrop-blur-md transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero slide"
                className="p-3 rounded-full bg-black/55 hover:bg-violet-600/40 border border-white/20 hover:border-violet-400 text-white backdrop-blur-md transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
