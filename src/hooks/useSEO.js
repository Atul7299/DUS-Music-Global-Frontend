import { useEffect } from 'react';

function setMetaTag(selector, attrName, attrVal, content) {
  if (!content) return;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSEO({ title, description, image, keywords, url }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    }
    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    }
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    if (image) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
    }
    if (url) {
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', url);
    }
  }, [title, description, image, keywords, url]);
}
