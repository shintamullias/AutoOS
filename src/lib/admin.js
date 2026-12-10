import { isAuthed } from './auth.js';
import { hasStore, update } from './store.js';

export const guard = (Astro) => (isAuthed(Astro.cookies) ? null : Astro.redirect('/admin'));

// Jalankan aksi POST; kembalikan {msg, err}
export async function handle(Astro, fn) {
  if (Astro.request.method !== 'POST') return {};
  if (!hasStore()) return { err: 'Belum bisa menyimpan: Blob store belum tersambung.' };
  try {
    const form = await Astro.request.formData();
    let msg = 'Tersimpan.';
    let redirect = null;
    await update(async (data) => {
      const r = await fn(form, data);
      if (typeof r === 'string') msg = r;
      if (r && r.redirect) { redirect = r.redirect; msg = r.msg || msg; }
    });
    return { msg, redirect };
  } catch (e) {
    console.error(e);
    return { err: 'Gagal menyimpan: ' + (e.message || e) };
  }
}

export const lines = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
export const pairs = (s, sep) => lines(s).map((l) => { const i = l.indexOf(sep); return i < 0 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + sep.length).trim()]; });
export const str = (f, k) => String(f.get(k) ?? '').trim();
export const num = (f, k) => Number(f.get(k) || 0);
