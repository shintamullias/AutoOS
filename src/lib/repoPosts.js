// Artikel yang ditulis di repo (src/content/blog/*.md) dan terbit otomatis sesuai publishAt.
// Kalau slug yang sama diedit dari dashboard, versi dashboard yang dipakai.
const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true });

function parse(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const meta = { faq: [] };
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    const k = line.slice(0, i).trim();
    const v = line.slice(i + 1).trim();
    if (k === 'faq') { const [q, a] = v.split('::').map((x) => x.trim()); if (q && a) meta.faq.push({ q, a }); }
    else meta[k] = v;
  }
  return { status: 'published', source: 'repo', ...meta, content: m[2].trim() };
}

export const repoPosts = Object.values(files).map(parse).filter((p) => p && p.slug);
