import { get, put } from '@vercel/blob';
import { seed } from './seed.js';
import { repoPosts } from './repoPosts.js';

const withRepo = (data) => {
  const have = new Set(data.posts.map((p) => p.slug));
  return { ...data, posts: [...data.posts, ...repoPosts.filter((p) => !have.has(p.slug))] };
};

const KEY = 'data/content.json';
let cache = null;
let cacheAt = 0;

import { readFile, writeFile } from 'node:fs/promises';

// LOCAL_STORE=path/ke/file.json untuk development tanpa Vercel Blob.
const LOCAL = process.env.LOCAL_STORE;
export const hasStore = () => Boolean(LOCAL || process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

// Baca seluruh konten. Tanpa Blob store, pakai data awal (read-only).
export async function load(opts = {}) {
  return withRepo(await loadRaw(opts));
}

async function loadRaw({ fresh = false } = {}) {
  if (!hasStore()) return seed();
  if (!fresh && cache && Date.now() - cacheAt < 15000) return cache;
  if (LOCAL) {
    try { cache = { ...seed(), ...JSON.parse(await readFile(LOCAL, 'utf8')) }; } catch { cache = seed(); await save(cache); }
    cacheAt = Date.now();
    return cache;
  }
  try {
    const res = await get(KEY, { access: 'private', useCache: false });
    if (res && res.statusCode === 200) {
      const text = await new Response(res.stream).text();
      cache = { ...seed(), ...JSON.parse(text) };
    } else {
      cache = seed();
      await save(cache);
    }
  } catch (e) {
    console.error('load content failed', e);
    cache = cache || seed();
  }
  cacheAt = Date.now();
  return cache;
}

export async function save(data) {
  if (!hasStore()) throw new Error('Blob store belum tersambung');
  if (LOCAL) { await writeFile(LOCAL, JSON.stringify(data, null, 1)); cache = data; cacheAt = Date.now(); return; }
  await put(KEY, JSON.stringify(data), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
  cache = data;
  cacheAt = Date.now();
}

export async function update(fn) {
  const data = structuredClone(await loadRaw({ fresh: true }));
  await fn(data);
  await save(data);
  return data;
}
