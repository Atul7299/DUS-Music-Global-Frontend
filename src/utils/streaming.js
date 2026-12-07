import { extractYoutubeId } from './youtube';

function isGenericHomepage(url, hostKeyword) {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    const isSameHost = parsed.hostname.toLowerCase().includes(hostKeyword);
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    return isSameHost && (!cleanPath || cleanPath === '') && !parsed.search;
  } catch {
    return true;
  }
}

export function resolveSongLinks(song = {}) {
  const query = encodeURIComponent(`${song.title || ''} ${song.artistName || ''}`.trim());

  const youtubeUrl = !isGenericHomepage(song.youtubeUrl, 'youtube.com')
    ? song.youtubeUrl
    : `https://www.youtube.com/results?search_query=${query}`;

  const spotifyUrl = !isGenericHomepage(song.spotifyUrl, 'spotify.com')
    ? song.spotifyUrl
    : `https://open.spotify.com/search/${query}`;

  return { youtubeUrl, spotifyUrl };
}

export function getYoutubePlayerUrl(youtubeUrl) {
  const videoId = extractYoutubeId(youtubeUrl);
  if (!videoId) return '';
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const params = new URLSearchParams({
    autoplay: '1',
    controls: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (origin) params.set('origin', origin);
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export function getSpotifyEmbedUrl(spotifyUrl = '') {
  if (!spotifyUrl) return '';
  try {
    const parsed = new URL(spotifyUrl);
    if (!parsed.hostname.includes('spotify.com')) return '';
    // Handle optional /intl-xx/ prefix before track|album|playlist|episode
    const match = parsed.pathname.match(/\/(track|album|playlist|episode)\/([a-zA-Z0-9]+)/);
    if (!match) return '';
    const [, type, id] = match;
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
  } catch {
    return '';
  }
}
