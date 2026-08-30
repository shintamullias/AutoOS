// Serverless: repurpose 1 konten ke banyak channel via Anthropic API.
// API key dibaca dari env Netlify (ANTHROPIC_API_KEY) — tidak pernah ke frontend.

const CHANNEL_BRIEF = {
  instagram:
    "Caption Instagram: hook 1 baris kuat di awal, 3-5 baris nilai, 1 CTA, 5-8 hashtag relevan di baris terpisah. Emoji secukupnya.",
  "instagram-carousel":
    "Carousel Instagram: 6-8 slide. Format tiap slide 'Slide N: <judul singkat>' lalu 1-2 baris isi. Slide 1 hook, slide terakhir CTA.",
  gbp:
    "Google Business Profile post: 1 paragraf ringkas (maks ~1500 karakter), fokus lokal + 1 CTA jelas (WhatsApp/telepon). Tanpa hashtag.",
  linkedin:
    "Post LinkedIn: pembuka insight/kredibilitas, 3-4 paragraf pendek, sudut profesional, 1 CTA halus, 3 hashtag.",
  whatsapp:
    "Broadcast WhatsApp: sapaan singkat, 2-3 kalimat penawaran, 1 CTA (balas/klik), nada personal. Boleh 1-2 emoji.",
  tiktok:
    "Script TikTok 20-30 detik: HOOK (3 dtk), 3 beat isi dengan visual cue [dalam kurung], CTA. Bahasa lisan.",
  "blog-excerpt":
    "Ringkasan blog 2-3 kalimat + saran meta description (maks 155 karakter) + 3 saran anchor internal.",
  twitter:
    "Thread X/Twitter: 4-6 tweet, tweet 1 hook, tiap tweet <260 karakter, tweet terakhir CTA.",
};

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key)
    return json({ error: "ANTHROPIC_API_KEY belum di-set di environment Netlify." }, 500);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Body bukan JSON valid." }, 400);
  }

  const { brand, source, channels } = body || {};
  if (!source || !Array.isArray(channels) || channels.length === 0)
    return json({ error: "Butuh 'source' dan minimal 1 'channels'." }, 400);

  const briefs = channels
    .map((c) => `- ${c}: ${CHANNEL_BRIEF[c] || "adaptasi natural untuk channel ini."}`)
    .join("\n");

  const brandBlock = brand
    ? `PROFIL BRAND:
Nama: ${brand.name}
Bisnis: ${brand.business || "-"}
Tone: ${brand.tone || "-"}
Audiens: ${brand.audience || "-"}
Keyword utama: ${(brand.keywords || []).join(", ") || "-"}`
    : "PROFIL BRAND: (umum)";

  const system = `Kamu content strategist untuk bisnis lokal Indonesia. Repurpose SATU konten sumber menjadi versi khusus tiap channel yang diminta. Pertahankan fakta & angka dari sumber. Jangan menyalin identik antar channel — adaptasi format, panjang, dan gaya sesuai channel. Tulis dalam Bahasa Indonesia sesuai tone brand.

WAJIB balas HANYA JSON valid (tanpa markdown, tanpa penjelasan), berbentuk:
{"results":{"<channel>":"<teks konten>", ...}}
Gunakan persis nama channel yang diminta sebagai key.`;

  const user = `${brandBlock}

KONTEN SUMBER:
"""
${String(source).slice(0, 8000)}
"""

BUAT UNTUK CHANNEL BERIKUT:
${briefs}`;

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5",
        max_tokens: 4000,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });

    const data = await r.json();
    if (!r.ok)
      return json({ error: data?.error?.message || `Anthropic error (${r.status})` }, 502);

    const text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    const clean = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    let parsed;
    try {
      parsed = JSON.parse(clean);
    } catch {
      const m = clean.match(/\{[\s\S]*\}/);
      parsed = m ? JSON.parse(m[0]) : { results: {} };
    }
    return json({ results: parsed.results || {} });
  } catch (e) {
    return json({ error: String(e?.message || e) }, 500);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" },
  });
}
