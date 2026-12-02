import { api } from './api';

export const authService = {
  login: async (email, password) => (await api.post('/auth/login', { email, password })).data,
  me: async () => (await api.get('/auth/me')).data,
  changePassword: async (payload) => (await api.post('/auth/change-password', payload)).data,
};
