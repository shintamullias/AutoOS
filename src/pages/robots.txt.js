export function GET({ site }) {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, { headers: { 'Content-Type': 'text/plain' } });
}
