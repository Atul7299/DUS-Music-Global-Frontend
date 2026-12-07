import { useSEO } from '../hooks/useSEO';
import { useSiteData } from '../hooks/useSiteData';

export default function SEO({ title, description, image, keywords }) {
  const { data } = useSiteData();
  const seo = data.seo || {};

  useSEO({
    title: title || seo.siteTitle || 'DUS STUDIOS LTD — YOUR MUSIC. OUR WORLD.',
    description: description || seo.metaDescription,
    image: image || seo.ogImage || '/dus-studios-logo.png',
    keywords: keywords || seo.keywords,
    url: typeof window !== 'undefined' ? window.location.href : '',
  });

  return null;
}
