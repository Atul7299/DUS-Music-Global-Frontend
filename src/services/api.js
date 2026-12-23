import axios from 'axios';

const CONFIGURED_API_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
const API_BASE_URL = CONFIGURED_API_URL || '/api';

export function isRemoteBackendEnabled() {
  return Boolean(CONFIGURED_API_URL);
}

export function isValidJsonPayload(data) {
  return data !== null && typeof data === 'object';
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dus_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem('dus_admin_token');
    if (
      error.response?.status === 401 &&
      token &&
      !token.startsWith('dus_local_') &&
      window.location.pathname.startsWith('/admin')
    ) {
      localStorage.removeItem('dus_admin_token');
    }
    return Promise.reject(error);
  }
);

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('/images/') ||
    url.startsWith('data:') ||
    url.startsWith('blob:')
  ) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    const base = CONFIGURED_API_URL ? CONFIGURED_API_URL.replace(/\/api\/?$/, '') : '';
    return `${base}${url}`;
  }
  return url;
}
