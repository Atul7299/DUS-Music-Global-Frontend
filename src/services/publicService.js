import { api } from './api';

export const publicService = {
  getHomeData: async () => (await api.get('/public/home')).data,
  getArtists: async () => (await api.get('/public/artists')).data,
  getArtistBySlug: async (slug) => (await api.get(`/public/artists/${slug}`)).data,
  getSongs: async () => (await api.get('/public/songs')).data,
  getAlbums: async () => (await api.get('/public/albums')).data,
  getShorts: async () => (await api.get('/public/shorts')).data,
  getVideos: async () => (await api.get('/public/videos')).data,
  getServices: async () => (await api.get('/public/services')).data,
  getBhajans: async () => (await api.get('/public/bhajans')).data,
  getSeo: async () => (await api.get('/public/seo')).data,
  submitEnquiry: async (payload) => (await api.post('/public/enquiries', payload)).data,
  submitDistribution: async (payload) => (await api.post('/public/distribution', payload)).data,
};
