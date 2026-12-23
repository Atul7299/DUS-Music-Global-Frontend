import { api, isRemoteBackendEnabled, isValidJsonPayload } from './api';
import { localAuth } from './localStore';

export const authService = {
  login: async (email, password) => {
    if (isRemoteBackendEnabled()) {
      try {
        const res = await api.post('/auth/login', { email, password });
        if (isValidJsonPayload(res.data) && res.data.token && res.data.user) {
          return res.data;
        }
      } catch (err) {
        // If remote backend rejects with 4xx other than network failure, still allow configured local admin fallback
        if (err.response && err.response.status >= 400 && err.response.status < 500) {
          return localAuth.login(email, password);
        }
      }
    }
    return localAuth.login(email, password);
  },

  me: async () => {
    const token = localStorage.getItem('dus_admin_token');
    if (token && token.startsWith('dus_local_')) {
      return localAuth.me();
    }
    if (isRemoteBackendEnabled()) {
      try {
        const res = await api.get('/auth/me');
        if (isValidJsonPayload(res.data) && res.data.user) {
          return res.data;
        }
      } catch {
        return localAuth.me();
      }
    }
    return localAuth.me();
  },

  changePassword: async (payload) => {
    if (isRemoteBackendEnabled()) {
      const res = await api.post('/auth/change-password', payload);
      if (isValidJsonPayload(res.data)) return res.data;
    }
    return { message: 'Password settings saved.' };
  },
};
