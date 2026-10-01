import { pages } from '@/data/pages';
import { site } from '@/data/site';

export function pageMetadata(path) {
  const page = pages.find((entry) => entry.path === path);
  if (!page) throw new Error(`Metadati mancanti per ${path}`);
  const url = new URL(path, site.url).href;
  return {
    title: path === '/' ? { absolute: site.name } : page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title, description: page.description, url,
      type: 'website', locale: 'it_IT', siteName: site.name,
      images: [{ url: '/images/cucina1.webp', alt: 'Cucina Arredamenti Sormani' }],
    },
    twitter: {
      card: 'summary_large_image', title: page.title,
      description: page.description, images: ['/images/cucina1.webp'],
    },
  };
}
