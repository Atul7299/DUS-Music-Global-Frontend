import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { publicService } from '../services/publicService';
import { isRemoteBackendEnabled } from '../services/api';
import { DEFAULT_SEO_EXTENDED, getSiteData } from '../services/localStore';
import { FALLBACK_SITE_DATA } from '../data/fallbackSiteData';

const SiteDataContext = createContext({
  data: FALLBACK_SITE_DATA,
  loading: true,
  refresh: () => {},
});

export function SiteDataProvider({ children }) {
  const [data, setData] = useState(() => getSiteData());
  const [loading, setLoading] = useState(isRemoteBackendEnabled());

  const refresh = useCallback(async () => {
    const localSnapshot = getSiteData();
    setData(localSnapshot);

    if (!isRemoteBackendEnabled()) {
      setLoading(false);
      return;
    }

    try {
      const home = await publicService.getHomeData();
      if (home && typeof home === 'object' && Array.isArray(home.songs)) {
        setData({
          seo: { ...DEFAULT_SEO_EXTENDED, ...(home.seo || {}) },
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
      console.warn('[SiteData] Using local catalog data:', err.message);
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
