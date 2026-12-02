import { api } from './api';

export const adminService = {
  getDashboard: async () => (await api.get('/admin/dashboard')).data,

  list: async (resource) => (await api.get(`/admin/${resource}`)).data,
  create: async (resource, payload) => (await api.post(`/admin/${resource}`, payload)).data,
  update: async (resource, id, payload) => (await api.put(`/admin/${resource}/${id}`, payload)).data,
  patch: async (resource, id, payload) => (await api.patch(`/admin/${resource}/${id}`, payload)).data,
  remove: async (resource, id) => (await api.delete(`/admin/${resource}/${id}`)).data,

  getSeo: async () => (await api.get('/admin/seo')).data,
  updateSeo: async (payload) => (await api.put('/admin/seo', payload)).data,

  listMedia: async () => (await api.get('/admin/media')).data,
  uploadMedia: async (formData) =>
    (
      await api.post('/admin/media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    ).data,
  deleteMedia: async (id) => (await api.delete(`/admin/media/${id}`)).data,
};
