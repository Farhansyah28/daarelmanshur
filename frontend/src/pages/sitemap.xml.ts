import type { APIRoute } from 'astro';
import { getAllPosts } from '../lib/pocketbase';

export const GET: APIRoute = async ({ request }) => {
  const siteUrl = new URL(request.url).origin;
  const posts = await getAllPosts();

  const staticPages = [
    '',
    '/profil',
    '/program',
    '/berita',
    '/psb',
    '/galeri',
    '/unduhan',
    '/kontak'
  ];

  const staticUrls = staticPages.map(page => `
    <url>
      <loc>${siteUrl}${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>${page === '' ? '1.0' : '0.8'}</priority>
    </url>
  `).join('');

  const postUrls = posts.map(post => `
    <url>
      <loc>${siteUrl}/berita/${post.slug}</loc>
      <lastmod>${post.publish_date ? new Date(post.publish_date).toISOString() : new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.7</priority>
    </url>
  `).join('');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">
  ${staticUrls}
  ${postUrls}
</urlset>`;

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
