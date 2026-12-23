import { api, isRemoteBackendEnabled, isValidJsonPayload } from './api';
import { localAdminStore } from './localStore';

function useLocalMode() {
  const token = localStorage.getItem('dus_admin_token') || '';
  return !isRemoteBackendEnabled() || token.startsWith('dus_local_');
}

async function withFallback(remoteFn, localFn) {
  if (useLocalMode()) {
    return localFn();
  }
  try {
    const res = await remoteFn();
    if (isValidJsonPayload(res.data) || Array.isArray(res.data)) {
      return res.data;
    }
  } catch {
    // Fall back to local store when API is unreachable
  }
  return localFn();
}

export const adminService = {
  getDashboard: () =>
    withFallback(
      () => api.get('/admin/dashboard'),
      () => localAdminStore.getDashboard()
    ),

  list: (resource) =>
    withFallback(
      () => api.get(`/admin/${resource}`),
      () => localAdminStore.list(resource)
    ),

  create: (resource, payload) =>
    withFallback(
      () => api.post(`/admin/${resource}`, payload),
      () => localAdminStore.create(resource, payload)
    ),

  update: (resource, id, payload) =>
    withFallback(
      () => api.put(`/admin/${resource}/${id}`, payload),
      () => localAdminStore.update(resource, id, payload)
    ),

  patch: (resource, id, payload) =>
    withFallback(
      () => api.patch(`/admin/${resource}/${id}`, payload),
      () => localAdminStore.update(resource, id, payload)
    ),

  remove: (resource, id) =>
    withFallback(
      () => api.delete(`/admin/${resource}/${id}`),
      () => localAdminStore.remove(resource, id)
    ),

  getSeo: () =>
    withFallback(
      () => api.get('/admin/seo'),
      () => localAdminStore.getSeo()
    ),

  updateSeo: (payload) =>
    withFallback(
      () => api.put('/admin/seo', payload),
      () => localAdminStore.updateSeo(payload)
    ),

  listMedia: () =>
    withFallback(
      () => api.get('/admin/media'),
      () => localAdminStore.listMedia()
    ),

  uploadMedia: async (formData) => {
    if (!useLocalMode()) {
      try {
        const res = await api.post('/admin/media', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (isValidJsonPayload(res.data) && res.data.url) {
          return res.data;
        }
      } catch {
        // Fall through to client-side media upload
      }
    }
    const file = formData.get('image');
    const category = formData.get('category') || 'general';
    if (!file) throw new Error('No image selected.');
    return localAdminStore.uploadMedia(file, category);
  },

  deleteMedia: (id) =>
    withFallback(
      () => api.delete(`/admin/media/${id}`),
      () => localAdminStore.deleteMedia(id)
    ),

  exportBackup: () => localAdminStore.exportBackup(),
  importBackup: (json) => localAdminStore.importBackup(json),
  resetToDefaults: () => localAdminStore.resetToDefaults(),
};
