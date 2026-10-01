import { pages } from '@/data/pages';
import { site } from '@/data/site';

export default function sitemap() {
  return pages.map(({ path }) => ({ url: new URL(path, site.url).href }));
}
