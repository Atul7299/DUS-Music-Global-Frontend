import { useMemo } from 'react';
import { useSEO } from '../hooks/useSEO';
import { useSiteData } from '../hooks/useSiteData';

function toAbsoluteUrl(rawUrl, origin) {
  if (!rawUrl) return '';
  if (
    rawUrl.startsWith('http://') ||
    rawUrl.startsWith('https://') ||
    rawUrl.startsWith('data:')
  ) {
    return rawUrl;
  }
  const cleanOrigin = (origin || '').replace(/\/+$/, '');
  if (!cleanOrigin) return rawUrl;
  return `${cleanOrigin}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`;
}

export default function SEO({ pageKey, title, description, image, keywords, robots }) {
  const { data } = useSiteData();
  const seo = data.seo || {};
  const pageOverride = pageKey && seo.pageSeo ? seo.pageSeo[pageKey] || {} : {};

  const runtimeOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://dusstudios.com';
  const baseOrigin = (seo.canonicalBaseUrl || '').trim().replace(/\/+$/, '') || runtimeOrigin;
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const canonicalUrl = `${baseOrigin}${pathname}`;

  const resolvedTitle =
    pageOverride.title?.trim() ||
    title ||
    seo.siteTitle ||
    'DUS STUDIOS LTD — YOUR MUSIC. OUR WORLD.';
  const resolvedDescription =
    pageOverride.description?.trim() || description || seo.metaDescription;
  const resolvedKeywords =
    pageOverride.keywords?.trim() || keywords || seo.keywords;
  const resolvedImage = toAbsoluteUrl(
    pageOverride.ogImage?.trim() || image || seo.ogImage || '/dus-studios-logo.png',
    baseOrigin
  );
  const resolvedOgTitle =
    pageOverride.title?.trim() || title || seo.ogTitle?.trim() || seo.siteTitle;
  const resolvedOgDescription =
    pageOverride.description?.trim() ||
    description ||
    seo.ogDescription?.trim() ||
    seo.metaDescription;

  const schemaJsonLd = useMemo(() => {
    if (seo.enableSchema === false || robots?.includes('noindex')) return null;

    const sameAs = Object.values(seo.socialProfiles || {})
      .map((u) => String(u || '').trim())
      .filter(Boolean);

    const orgSchema = {
      '@type': seo.schemaType || 'MusicGroup',
      '@id': `${baseOrigin}/#organization`,
      name: 'DUS STUDIOS LTD',
      legalName: 'DUS STUDIOS LTD',
      url: baseOrigin,
      logo: toAbsoluteUrl(seo.ogImage || '/dus-studios-logo.png', baseOrigin),
      description: seo.metaDescription || resolvedDescription,
      telephone: seo.phone || '+91 7052657987',
      ...(seo.publicEmail ? { email: seo.publicEmail } : {}),
      ...(seo.schemaFoundingYear ? { foundingDate: seo.schemaFoundingYear } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: seo.address || '37 Raghubar Enclave, Chandan Picnic Spot, Indira Nagar',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        postalCode: '226015',
        addressCountry: 'IN',
      },
      ...(sameAs.length ? { sameAs } : {}),
    };

    const websiteSchema = {
      '@type': 'WebSite',
      '@id': `${baseOrigin}/#website`,
      url: baseOrigin,
      name: seo.ogSiteName || 'DUS STUDIOS LTD',
      publisher: { '@id': `${baseOrigin}/#organization` },
    };

    const tracks = (data.songs || []).slice(0, 10).map((song, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'MusicRecording',
        name: song.title,
        byArtist: {
          '@type': 'MusicGroup',
          name: song.artistName,
        },
        genre: song.genre,
        inLanguage: song.language || 'Hindi',
        datePublished: song.releaseDate,
        url: song.youtubeUrl || song.spotifyUrl || `${baseOrigin}/releases`,
      },
    }));

    return {
      '@context': 'https://schema.org',
      '@graph': [
        orgSchema,
        websiteSchema,
        ...(tracks.length
          ? [
              {
                '@type': 'ItemList',
                name: 'Latest Music Releases — DUS STUDIOS LTD',
                itemListElement: tracks,
              },
            ]
          : []),
      ],
    };
  }, [
    seo.enableSchema,
    seo.schemaType,
    seo.socialProfiles,
    seo.ogImage,
    seo.metaDescription,
    seo.phone,
    seo.publicEmail,
    seo.schemaFoundingYear,
    seo.address,
    seo.ogSiteName,
    baseOrigin,
    resolvedDescription,
    robots,
    data.songs,
  ]);

  useSEO({
    title: resolvedTitle,
    description: resolvedDescription,
    image: resolvedImage,
    keywords: resolvedKeywords,
    url: typeof window !== 'undefined' ? window.location.href : canonicalUrl,
    canonicalUrl,
    robots: robots || seo.robots || 'index, follow',
    author: seo.author || 'DUS STUDIOS LTD',
    language: seo.language || 'en-IN',
    locale: seo.locale || 'en_IN',
    themeColor: seo.themeColor || '#07070b',
    ogTitle: resolvedOgTitle,
    ogDescription: resolvedOgDescription,
    ogType: seo.ogType || 'website',
    ogSiteName: seo.ogSiteName || 'DUS STUDIOS LTD',
    twitterCard: seo.twitterCard || 'summary_large_image',
    twitterHandle: seo.twitterHandle || '',
    googleSiteVerification: seo.googleSiteVerification || '',
    bingVerification: seo.bingVerification || '',
    gaMeasurementId: seo.gaMeasurementId || '',
    schemaJsonLd,
  });

  return null;
}
