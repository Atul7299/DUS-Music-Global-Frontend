import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { publicService } from '../services/publicService';
import { DEFAULT_SEO, FALLBACK_SITE_DATA } from '../data/fallbackSiteData';

const SiteDataContext = createContext({
  data: FALLBACK_SITE_DATA,
  loading: true,
  refresh: () => {},
});

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(FALLBACK_SITE_DATA);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const home = await publicService.getHomeData();
      // Guard against SPA HTML rewrites returning a string when no backend is attached
      if (home && typeof home === 'object' && Array.isArray(home.songs)) {
        setData({
          seo: { ...DEFAULT_SEO, ...(home.seo || {}) },
          shorts: home.shorts || [],
          songs: home.songs || [],
          albums: home.albums || [],
          artists: home.artists || [],
          services: home.services || [],
          videos: home.videos || [],
          bhajans:
            Array.isArray(home.bhajans) && home.bhajans.length > 0
              ? home.bhajans
              : FALLBACK_SITE_DATA.bhajans,
        });
      }
    } catch (err) {
      console.warn('[SiteData] Using fallback catalog data while API is offline:', err.message);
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
