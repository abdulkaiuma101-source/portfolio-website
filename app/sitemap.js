import { getPosts, SITE } from '@/lib/blog';

export default function sitemap() {
  return [
    { url: SITE },
    { url: `${SITE}/blog` },
    ...getPosts().map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.published })),
  ];
}
