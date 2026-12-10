# Website Transgo Buddies

Astro (SSR) untuk Vercel. Konten (jadwal, destinasi, blog, testimoni, pengaturan) disimpan di Vercel Blob dan diubah lewat `/admin`.

## Setup di Vercel
1. Import repo ini di Vercel (framework terdeteksi otomatis: Astro).
2. Project → Storage → Create → **Blob**, sambungkan ke project (otomatis menambah `BLOB_READ_WRITE_TOKEN`).
3. Settings → Environment Variables → tambah `ADMIN_PASSWORD`.
4. Redeploy. Buka `/admin`.

Opsional: `SITE_URL` (mis. `https://transgobuddies.com`) untuk canonical dan sitemap.

## Development
`ADMIN_PASSWORD=xxx LOCAL_STORE=/tmp/store.json npm run dev`
Tanpa `LOCAL_STORE`/Blob, website memakai data awal di `src/lib/seed.js` (read-only).
