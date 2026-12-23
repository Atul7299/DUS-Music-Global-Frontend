import { api, isRemoteBackendEnabled, isValidJsonPayload } from './api';
import { getSiteData, localAdminStore } from './localStore';

async function getWithLocalFallback(remoteFn, localFn) {
  if (!isRemoteBackendEnabled()) {
    return localFn();
  }
  try {
    const res = await remoteFn();
    if (isValidJsonPayload(res.data) || Array.isArray(res.data)) {
      return res.data;
    }
  } catch {
    // Fall back to local store
  }
  return localFn();
}

export const publicService = {
  getHomeData: () =>
    getWithLocalFallback(
      () => api.get('/public/home'),
      () => getSiteData()
    ),

  getArtists: () =>
    getWithLocalFallback(
      () => api.get('/public/artists'),
      () => getSiteData().artists
    ),

  getArtistBySlug: (slug) =>
    getWithLocalFallback(
      () => api.get(`/public/artists/${slug}`),
      () => {
        const artist = getSiteData().artists.find((a) => a.slug === slug);
        return artist ? { artist } : null;
      }
    ),

  getSongs: () =>
    getWithLocalFallback(
      () => api.get('/public/songs'),
      () => getSiteData().songs
    ),

  getAlbums: () =>
    getWithLocalFallback(
      () => api.get('/public/albums'),
      () => getSiteData().albums
    ),

  getShorts: () =>
    getWithLocalFallback(
      () => api.get('/public/shorts'),
      () => getSiteData().shorts
    ),

  getVideos: () =>
    getWithLocalFallback(
      () => api.get('/public/videos'),
      () => getSiteData().videos
    ),

  getServices: () =>
    getWithLocalFallback(
      () => api.get('/public/services'),
      () => getSiteData().services
    ),

  getBhajans: () =>
    getWithLocalFallback(
      () => api.get('/public/bhajans'),
      () => getSiteData().bhajans
    ),

  getSeo: () =>
    getWithLocalFallback(
      () => api.get('/public/seo'),
      () => getSiteData().seo
    ),

  submitEnquiry: async (payload) => {
    if (isRemoteBackendEnabled()) {
      try {
        const res = await api.post('/public/enquiries', payload);
        if (isValidJsonPayload(res.data) && res.data.message) {
          return res.data;
        }
      } catch {
        // Fall back to local store
      }
    }
    localAdminStore.create('enquiries', payload);
    return {
      message: 'Thank you! Your enquiry has been received by the DUS STUDIOS LTD team.',
    };
  },

  submitDistribution: async (payload) => {
    if (isRemoteBackendEnabled()) {
      try {
        const res = await api.post('/public/distribution', payload);
        if (isValidJsonPayload(res.data) && res.data.message) {
          return res.data;
        }
      } catch {
        // Fall back to local store
      }
    }
    localAdminStore.create('distributions', payload);
    return {
      message:
        'Your music distribution request has been submitted! Our A&R team will review your track shortly.',
    };
  },
};
