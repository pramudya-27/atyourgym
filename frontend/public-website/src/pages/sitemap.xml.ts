import type { APIRoute } from 'astro';
import { BLOG_ARTICLES, SITE_META } from '../data/site';

export const GET: APIRoute = () => {
  const routes = [
    { path: '/', lastmod: '2026-12-28' },
    { path: '/blog/', lastmod: '2026-12-28' },
    ...BLOG_ARTICLES.map((a) => ({
      path: `/blog/${a.slug}/`,
      lastmod: a.publishedAt,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${new URL(r.path, SITE_META.siteUrl).href}</loc>
    <lastmod>${r.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
