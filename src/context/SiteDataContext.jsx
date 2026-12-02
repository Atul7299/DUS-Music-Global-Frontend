import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { publicService } from '../services/publicService';

const DEFAULT_SEO = {
  siteTitle: 'DUS Global Music — YOUR MUSIC. OUR WORLD.',
  metaDescription:
    'DUS Global Music is a premier music label and music production company in Lucknow, India. Discover. Create. Distribute. Grow.',
  ogImage: '/dus-logo-original.png',
  keywords: 'DUS Global Music, music label Lucknow, music distribution, music production',
  publicEmail: '',
  phone: '+91 7052657987',
  whatsappNumber: '917052657987',
  address:
    '37 Raghubar Enclave, Chandan Picnic Spot, Indira Nagar, Lucknow – 226015, Uttar Pradesh, India.',
  heroSlides: [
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
      backdropImage: '/images/hero-artist-shilpa.webp',
      mobilePosition: '70% 15%',
      ctaLabel: 'Explore Music',
      ctaLink: '/releases',
      visualCreditNote: 'Khesari Lal Yadav (CC BY-SA 4.0, Wikimedia Commons) — Editorial reference only.',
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
  ],
};

const SiteDataContext = createContext({
  data: {
    seo: DEFAULT_SEO,
    shorts: [],
    songs: [],
    albums: [],
    artists: [],
    services: [],
    videos: [],
  },
  loading: true,
  refresh: () => {},
});

export function SiteDataProvider({ children }) {
  const [data, setData] = useState({
    seo: DEFAULT_SEO,
    shorts: [],
    songs: [],
    albums: [],
    artists: [],
    services: [],
    videos: [],
  });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const home = await publicService.getHomeData();
      setData({
        seo: { ...DEFAULT_SEO, ...(home.seo || {}) },
        shorts: home.shorts || [],
        songs: home.songs || [],
        albums: home.albums || [],
        artists: home.artists || [],
        services: home.services || [],
        videos: home.videos || [],
      });
    } catch (err) {
      console.warn('[SiteData] Using fallback metadata while API is offline:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SiteDataContext.Provider value={{ data, loading, refresh }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteDataContext() {
  return useContext(SiteDataContext);
}
