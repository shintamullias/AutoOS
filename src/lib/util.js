import { marked } from 'marked';

export const SITE = 'Transgo Buddies';
export const rupiah = (n) => 'Rp' + Number(n || 0).toLocaleString('id-ID');
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const dt = (s) => new Date(s + 'T00:00:00Z');
export const dayName = (s) => HARI[dt(s).getUTCDay()];
export const dateLong = (s) => { const d = dt(s); return `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
export const dateShort = (s) => { const d = dt(s); return `${d.getUTCDate()} ${BLN[d.getUTCMonth()]}`; };
export const isWeekday = (s) => dt(s).getUTCDay() === 1;
export const tripType = (s) => { const g = dt(s).getUTCDay(); return g === 0 || g === 6 ? 'Weekend' : 'Weekday'; };
export const fmtDateTime = (iso) => { if (!iso) return ''; const d = new Date(iso); return `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };

// Tanggal hari ini di WIB (YYYY-MM-DD)
export const todayWIB = () => new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);

export const STATUS = { buka: 'Buka', hampir: 'Hampir penuh', penuh: 'Penuh', batal: 'Batal' };

export function upcoming(data, { dest, limit } = {}) {
  const t = todayWIB();
  let list = data.departures.filter((x) => x.date >= t && x.status !== 'batal').sort((a, b) => a.date.localeCompare(b.date));
  if (dest) list = list.filter((x) => x.dest === dest);
  return limit ? list.slice(0, limit) : list;
}

export function waLink(settings, text) {
  return `https://wa.me/${settings.waNumber}?text=${encodeURIComponent(text)}`;
}
export const waTripText = (dest, date) => `Halo kak, mau daftar open trip ${dest.name}${date ? ' tanggal ' + dateShort(date) : ''}. Masih ada kursi?`;

export const isPublished = (p) => p.status === 'published' && (!p.publishAt || new Date(p.publishAt).getTime() <= Date.now());
export const publishedPosts = (data) => data.posts.filter(isPublished).sort((a, b) => new Date(b.publishAt || 0) - new Date(a.publishAt || 0));

export function renderMarkdown(md) {
  const toc = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, '');
    const id = slugify(plain);
    if (depth === 2) toc.push({ id, text: plain });
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };
  const html = marked.parse(md || '', { renderer, async: false });
  return { html, toc };
}

export const slugify = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
export const words = (md) => String(md || '').split(/\s+/).filter(Boolean).length;
