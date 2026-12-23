import { useEffect } from 'react';

function setMetaTag(selector, attrName, attrVal, content) {
  const existing = document.querySelector(selector);
  if (!content) {
    if (existing) existing.remove();
    return;
  }
  let el = existing;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href) {
  if (!href) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setStructuredData(schemaObj) {
  const existing = document.getElementById('dus-seo-schema');
  if (!schemaObj) {
    if (existing) existing.remove();
    return;
  }
  let script = existing;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'dus-seo-schema';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

function ensureGa4Script(measurementId) {
  const cleanId = String(measurementId || '').trim();
  if (!/^G-[A-Z0-9]+$/i.test(cleanId)) return;
  if (document.getElementById(`ga4-script-${cleanId}`)) return;

  const srcScript = document.createElement('script');
  srcScript.id = `ga4-script-${cleanId}`;
  srcScript.async = true;
  srcScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
  document.head.appendChild(srcScript);

  const inlineScript = document.createElement('script');
  inlineScript.id = `ga4-init-${cleanId}`;
  inlineScript.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${cleanId}');`;
  document.head.appendChild(inlineScript);
}

export function useSEO({
  title,
  description,
  image,
  keywords,
  url,
  canonicalUrl,
  robots,
  author,
  language,
  locale,
  themeColor,
  ogTitle,
  ogDescription,
  ogType,
  ogSiteName,
  twitterCard,
  twitterHandle,
  googleSiteVerification,
  bingVerification,
  gaMeasurementId,
  schemaJsonLd,
}) {
  useEffect(() => {
    if (language) {
      document.documentElement.lang = language;
    }

    if (title) {
      document.title = title;
    }

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag('meta[name="author"]', 'name', 'author', author);
    setMetaTag('meta[name="robots"]', 'name', 'robots', robots);
    setMetaTag('meta[name="theme-color"]', 'name', 'theme-color', themeColor);

    // Search Console / Webmaster Verification
    setMetaTag(
      'meta[name="google-site-verification"]',
      'name',
      'google-site-verification',
      googleSiteVerification
    );
    setMetaTag('meta[name="msvalidate.01"]', 'name', 'msvalidate.01', bingVerification);

    // Open Graph
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType || 'website');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', ogTitle || title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      ogDescription || description
    );
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', image);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl || url);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', ogSiteName);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', locale);

    // Twitter / X Card
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', twitterCard || 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', ogTitle || title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      ogDescription || description
    );
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    setMetaTag('meta[name="twitter:site"]', 'name', 'twitter:site', twitterHandle);

    // Canonical URL
    setCanonicalLink(canonicalUrl || url);

    // Structured Data
    setStructuredData(schemaJsonLd);

    // Google Analytics 4
    if (gaMeasurementId) {
      ensureGa4Script(gaMeasurementId);
    }
  }, [
    title,
    description,
    image,
    keywords,
    url,
    canonicalUrl,
    robots,
    author,
    language,
    locale,
    themeColor,
    ogTitle,
    ogDescription,
    ogType,
    ogSiteName,
    twitterCard,
    twitterHandle,
    googleSiteVerification,
    bingVerification,
    gaMeasurementId,
    schemaJsonLd,
  ]);
}
