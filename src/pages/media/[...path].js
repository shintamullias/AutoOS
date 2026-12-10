import { get } from '@vercel/blob';

// Foto yang diupload lewat /admin/media disimpan privat di Vercel Blob dan disajikan lewat sini.
export async function GET({ params }) {
  const path = String(params.path || '');
  if (!path || path.includes('..')) return new Response('Not found', { status: 404 });
  try {
    const res = await get(`media/${path}`, { access: 'private' });
    if (!res || res.statusCode !== 200) return new Response('Not found', { status: 404 });
    return new Response(res.stream, {
      headers: {
        'content-type': res.blob?.contentType || 'application/octet-stream',
        'cache-control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (e) {
    console.error('media get failed', e);
    return new Response('Not found', { status: 404 });
  }
}
