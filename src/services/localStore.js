import { DEFAULT_SEO, FALLBACK_SITE_DATA } from '../data/fallbackSiteData.js';

const SITE_DATA_KEY = 'dus_studios_site_data_v1';
const SUBMISSIONS_KEY = 'dus_studios_submissions_v1';
const MEDIA_KEY = 'dus_studios_media_v1';
const TOKEN_KEY = 'dus_admin_token';
const SESSION_KEY = 'dus_admin_session_v1';

export const ADMIN_CREDENTIALS = {
  email: 'dusstudiosltd@gmail.com',
  password: 'DUSSTUDIOS@15',
  name: 'DUS STUDIOS Admin',
  role: 'admin',
};

export const DEFAULT_SEO_EXTENDED = {
  ...DEFAULT_SEO,
  canonicalBaseUrl: '',
  author: 'DUS STUDIOS LTD',
  robots: 'index, follow',
  language: 'en-IN',
  locale: 'en_IN',
  themeColor: '#07070b',
  ogTitle: '',
  ogDescription: '',
  ogType: 'website',
  ogSiteName: 'DUS STUDIOS LTD',
  twitterCard: 'summary_large_image',
  twitterHandle: '',
  googleSiteVerification: '',
  bingVerification: '',
  gaMeasurementId: '',
  gtmId: '',
  enableSchema: true,
  schemaType: 'MusicGroup',
  schemaFoundingYear: '2024',
  socialProfiles: {
    youtube: '',
    instagram: '',
    spotify: '',
    facebook: '',
    x: '',
  },
  pageSeo: {
    home: { title: '', description: '', keywords: '', ogImage: '' },
    releases: { title: '', description: '', keywords: '', ogImage: '' },
    artists: { title: '', description: '', keywords: '', ogImage: '' },
    bhaktiSagar: { title: '', description: '', keywords: '', ogImage: '' },
    shorts: { title: '', description: '', keywords: '', ogImage: '' },
    videos: { title: '', description: '', keywords: '', ogImage: '' },
    services: { title: '', description: '', keywords: '', ogImage: '' },
    distribute: { title: '', description: '', keywords: '', ogImage: '' },
    about: { title: '', description: '', keywords: '', ogImage: '' },
    contact: { title: '', description: '', keywords: '', ogImage: '' },
  },
  customRobotsTxt: '',
};

const COLLECTION_KEYS = ['songs', 'albums', 'artists', 'shorts', 'videos', 'services', 'bhajans'];
const SUBMISSION_KEYS = ['enquiries', 'distributions'];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function makeId(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function getDefaultSiteData() {
  return clone({
    ...FALLBACK_SITE_DATA,
    seo: DEFAULT_SEO_EXTENDED,
  });
}

function mergeSeoDefaults(seo = {}) {
  return {
    ...clone(DEFAULT_SEO_EXTENDED),
    ...(seo || {}),
    socialProfiles: {
      ...DEFAULT_SEO_EXTENDED.socialProfiles,
      ...(seo?.socialProfiles || {}),
    },
    pageSeo: {
      ...clone(DEFAULT_SEO_EXTENDED.pageSeo),
      ...(seo?.pageSeo || {}),
    },
  };
}

export function getSiteData() {
  try {
    const raw = localStorage.getItem(SITE_DATA_KEY);
    if (!raw) {
      return getDefaultSiteData();
    }
    const parsed = JSON.parse(raw);
    const defaults = getDefaultSiteData();
    return {
      seo: mergeSeoDefaults(parsed.seo),
      shorts: Array.isArray(parsed.shorts) ? parsed.shorts : defaults.shorts,
      songs: Array.isArray(parsed.songs) ? parsed.songs : defaults.songs,
      albums: Array.isArray(parsed.albums) ? parsed.albums : defaults.albums,
      artists: Array.isArray(parsed.artists) ? parsed.artists : defaults.artists,
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      videos: Array.isArray(parsed.videos) ? parsed.videos : defaults.videos,
      bhajans: Array.isArray(parsed.bhajans) ? parsed.bhajans : defaults.bhajans,
    };
  } catch {
    return getDefaultSiteData();
  }
}

export function saveSiteData(nextData) {
  const normalized = {
    ...nextData,
    seo: mergeSeoDefaults(nextData.seo),
  };
  localStorage.setItem(SITE_DATA_KEY, JSON.stringify(normalized));
  return normalized;
}

function getSubmissions() {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_KEY);
    if (!raw) return { enquiries: [], distributions: [] };
    const parsed = JSON.parse(raw);
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      distributions: Array.isArray(parsed.distributions) ? parsed.distributions : [],
    };
  } catch {
    return { enquiries: [], distributions: [] };
  }
}

function saveSubmissions(submissions) {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
}

function getMediaAssets() {
  try {
    const raw = localStorage.getItem(MEDIA_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMediaAssets(assets) {
  localStorage.setItem(MEDIA_KEY, JSON.stringify(assets));
}

export const localAuth = {
  login(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPassword = String(password || '');
    if (
      cleanEmail === ADMIN_CREDENTIALS.email.toLowerCase() &&
      cleanPassword === ADMIN_CREDENTIALS.password
    ) {
      const token = `dus_local_${Date.now().toString(36)}`;
      const user = {
        id: 'admin-dus-studios',
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: ADMIN_CREDENTIALS.role,
      };
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user }));
      return { token, user };
    }
    const err = new Error('Invalid username or password.');
    err.response = { status: 401, data: { message: 'Invalid username or password.' } };
    throw err;
  },

  me() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      const err = new Error('Not authenticated');
      err.response = { status: 401, data: { message: 'Not authenticated' } };
      throw err;
    }
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const session = JSON.parse(raw);
        if (session?.user && session?.token === token) {
          return { user: session.user };
        }
      }
    } catch {
      // fall through
    }
    if (token.startsWith('dus_local_')) {
      return {
        user: {
          id: 'admin-dus-studios',
          name: ADMIN_CREDENTIALS.name,
          email: ADMIN_CREDENTIALS.email,
          role: ADMIN_CREDENTIALS.role,
        },
      };
    }
    const err = new Error('Session expired');
    err.response = { status: 401, data: { message: 'Session expired' } };
    throw err;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(SESSION_KEY);
  },
};

export const localAdminStore = {
  getDashboard() {
    const data = getSiteData();
    const submissions = getSubmissions();
    const media = getMediaAssets();
    return {
      counts: {
        artists: data.artists.length,
        bhajans: data.bhajans.length,
        songs: data.songs.length,
        albums: data.albums.length,
        shorts: data.shorts.length,
        videos: data.videos.length,
        services: data.services.length,
        enquiries: submissions.enquiries.length,
        newEnquiries: submissions.enquiries.filter((e) => e.status === 'new').length,
        distributions: submissions.distributions.length,
        pendingDistributions: submissions.distributions.filter((d) => d.status === 'pending').length,
        media: media.length,
      },
      recentDistributions: submissions.distributions.slice(0, 5),
      recentEnquiries: submissions.enquiries.slice(0, 5),
    };
  },

  list(resource) {
    if (COLLECTION_KEYS.includes(resource)) {
      return getSiteData()[resource] || [];
    }
    if (SUBMISSION_KEYS.includes(resource)) {
      return getSubmissions()[resource] || [];
    }
    return [];
  },

  create(resource, payload) {
    const now = new Date().toISOString();
    if (COLLECTION_KEYS.includes(resource)) {
      const data = getSiteData();
      const list = [...(data[resource] || [])];
      const baseSlug = payload.slug || slugify(payload.title || payload.name || '');
      const item = {
        ...payload,
        _id: payload._id || makeId(resource.slice(0, -1)),
        ...(baseSlug ? { slug: baseSlug } : {}),
        createdAt: now,
        updatedAt: now,
      };
      // Put newly created songs, albums, videos, and bhajans at the top so they appear immediately
      if (['songs', 'albums', 'videos', 'bhajans'].includes(resource)) {
        list.unshift(item);
      } else {
        list.push(item);
      }
      data[resource] = list;
      saveSiteData(data);
      return item;
    }

    if (SUBMISSION_KEYS.includes(resource)) {
      const submissions = getSubmissions();
      const item = {
        ...payload,
        _id: makeId(resource.slice(0, -1)),
        status: payload.status || (resource === 'distributions' ? 'pending' : 'new'),
        createdAt: now,
        updatedAt: now,
      };
      submissions[resource] = [item, ...(submissions[resource] || [])];
      saveSubmissions(submissions);
      return item;
    }
    return null;
  },

  update(resource, id, payload) {
    const now = new Date().toISOString();
    if (COLLECTION_KEYS.includes(resource)) {
      const data = getSiteData();
      const list = data[resource] || [];
      let updated = null;
      data[resource] = list.map((item) => {
        if (item._id !== id) return item;
        const baseSlug =
          payload.slug !== undefined
            ? payload.slug || slugify(payload.title || payload.name || item.slug || '')
            : item.slug;
        updated = {
          ...item,
          ...payload,
          ...(baseSlug ? { slug: baseSlug } : {}),
          _id: id,
          updatedAt: now,
        };
        return updated;
      });
      saveSiteData(data);
      return updated;
    }

    if (SUBMISSION_KEYS.includes(resource)) {
      const submissions = getSubmissions();
      let updated = null;
      submissions[resource] = (submissions[resource] || []).map((item) => {
        if (item._id !== id) return item;
        updated = { ...item, ...payload, _id: id, updatedAt: now };
        return updated;
      });
      saveSubmissions(submissions);
      return updated;
    }
    return null;
  },

  remove(resource, id) {
    if (COLLECTION_KEYS.includes(resource)) {
      const data = getSiteData();
      data[resource] = (data[resource] || []).filter((item) => item._id !== id);
      saveSiteData(data);
      return { deleted: true };
    }
    if (SUBMISSION_KEYS.includes(resource)) {
      const submissions = getSubmissions();
      submissions[resource] = (submissions[resource] || []).filter((item) => item._id !== id);
      saveSubmissions(submissions);
      return { deleted: true };
    }
    return { deleted: false };
  },

  getSeo() {
    return getSiteData().seo;
  },

  updateSeo(payload) {
    const data = getSiteData();
    data.seo = mergeSeoDefaults({ ...data.seo, ...payload });
    saveSiteData(data);
    return data.seo;
  },

  listMedia() {
    return getMediaAssets();
  },

  async uploadMedia(file, category = 'general') {
    const dataUrl = await optimizeImageFileToDataUrl(file);
    const asset = {
      _id: makeId('media'),
      filename: file.name,
      originalName: file.name,
      category,
      provider: 'browser-webp',
      size: Math.round((dataUrl.length * 3) / 4),
      url: dataUrl,
      altText: file.name.replace(/\.[^.]+$/, ''),
      createdAt: new Date().toISOString(),
    };
    const assets = [asset, ...getMediaAssets()];
    saveMediaAssets(assets);
    return asset;
  },

  deleteMedia(id) {
    const assets = getMediaAssets().filter((a) => a._id !== id);
    saveMediaAssets(assets);
    return { deleted: true };
  },

  exportBackup() {
    return {
      version: 1,
      app: 'DUS STUDIOS LTD',
      exportedAt: new Date().toISOString(),
      siteData: getSiteData(),
      media: getMediaAssets(),
      submissions: getSubmissions(),
    };
  },

  importBackup(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new Error('Invalid backup JSON file.');
    }
    const source = payload.siteData || payload;
    const current = getSiteData();
    const merged = {
      seo: mergeSeoDefaults(source.seo || current.seo),
      shorts: Array.isArray(source.shorts) ? source.shorts : current.shorts,
      songs: Array.isArray(source.songs) ? source.songs : current.songs,
      albums: Array.isArray(source.albums) ? source.albums : current.albums,
      artists: Array.isArray(source.artists) ? source.artists : current.artists,
      services: Array.isArray(source.services) ? source.services : current.services,
      videos: Array.isArray(source.videos) ? source.videos : current.videos,
      bhajans: Array.isArray(source.bhajans) ? source.bhajans : current.bhajans,
    };
    saveSiteData(merged);
    if (Array.isArray(payload.media)) {
      saveMediaAssets(payload.media);
    }
    if (payload.submissions && typeof payload.submissions === 'object') {
      saveSubmissions({
        enquiries: Array.isArray(payload.submissions.enquiries) ? payload.submissions.enquiries : [],
        distributions: Array.isArray(payload.submissions.distributions)
          ? payload.submissions.distributions
          : [],
      });
    }
    return merged;
  },

  resetToDefaults() {
    localStorage.removeItem(SITE_DATA_KEY);
    return getDefaultSiteData();
  },
};

function optimizeImageFileToDataUrl(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        try {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const width = Math.round(img.width * scale);
          const height = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const webp = canvas.toDataURL('image/webp', quality);
          if (webp && webp.startsWith('data:image/webp')) {
            resolve(webp);
          } else {
            resolve(canvas.toDataURL('image/jpeg', quality));
          }
        } catch {
          resolve(String(reader.result));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
