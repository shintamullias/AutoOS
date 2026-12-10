import { load } from '../lib/store.js';
import { publishedPosts } from '../lib/util.js';
export async function GET({ site }) {
  const data = await load();
  const u = (p) => new URL(p, site).href;
  const urls = ['/', '/jadwal', '/private-trip', '/cara-daftar', '/tentang', '/testimoni', '/blog', ...data.destinations.map((d) => `/trip/${d.slug}`)].map((p) => `<url><loc>${u(p)}</loc></url>`);
  for (const p of publishedPosts(data)) urls.push(`<url><loc>${u('/blog/' + p.slug)}</loc>${p.updatedAt || p.publishAt ? `<lastmod>${new Date(p.updatedAt || p.publishAt).toISOString()}</lastmod>` : ''}</url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
