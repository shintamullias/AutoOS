import { put } from '@vercel/blob';
import { isAuthed } from '../../lib/auth.js';
import { hasStore, update } from '../../lib/store.js';
import { slugify } from '../../lib/util.js';

export async function POST({ request, cookies }) {
  if (!isAuthed(cookies)) return new Response('Unauthorized', { status: 401 });
  if (!hasStore()) return Response.json({ error: 'Blob store belum tersambung' }, { status: 400 });
  const form = await request.formData();
  const file = form.get('file');
  if (!file || typeof file === 'string') return Response.json({ error: 'File kosong' }, { status: 400 });
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return Response.json({ error: 'Format harus JPG, PNG, atau WEBP' }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return Response.json({ error: 'Maksimal 4 MB' }, { status: 400 });
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const name = slugify(String(form.get('name') || 'foto').replace(/\.[a-z]+$/i, '')) || 'foto';
  const blob = await put(`media/${name}.${ext}`, file, { access: 'private', addRandomSuffix: true, contentType: file.type });
  const item = { url: `/${blob.pathname}`, pathname: blob.pathname, name, alt: String(form.get('alt') || ''), at: new Date().toISOString() };
  await update((data) => { data.media = [item, ...(data.media || [])]; });
  return Response.json(item);
}
