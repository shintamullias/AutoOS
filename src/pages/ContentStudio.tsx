import { useEffect, useMemo, useState } from "react";
import { Sparkles, Copy, Check, Save, AlertCircle, Loader2 } from "lucide-react";
import { supabase, type Brand } from "../lib/supabase";
import { CHANNELS, channelById, type ChannelId } from "../lib/channels";
import { repurpose } from "../lib/api";

export default function ContentStudio() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandKey, setBrandKey] = useState<string>("");
  const [title, setTitle] = useState("");
  const [source, setSource] = useState("");
  const [picked, setPicked] = useState<Set<ChannelId>>(
    new Set(["instagram", "gbp", "whatsapp"] as ChannelId[]),
  );
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase
      .from("gos_brand_profiles")
      .select("*")
      .order("name")
      .then(({ data }) => {
        if (data) {
          setBrands(data as Brand[]);
          if (data[0]) setBrandKey((data[0] as Brand).key);
        }
      });
  }, []);

  const brand = useMemo(() => brands.find((b) => b.key === brandKey) || null, [brands, brandKey]);
  const resultChannels = Object.keys(results);

  function toggle(id: ChannelId) {
    setPicked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function onDistribute() {
    setError("");
    setSaved(false);
    if (!source.trim()) return setError("Isi konten sumbernya dulu.");
    if (picked.size === 0) return setError("Pilih minimal 1 channel.");
    setLoading(true);
    setResults({});
    try {
      const out = await repurpose(brand, source, [...picked]);
      setResults(out);
    } catch (e: any) {
      setError(e.message || "Gagal generate.");
    } finally {
      setLoading(false);
    }
  }

  async function onSave() {
    if (!resultChannels.length) return;
    const { data, error: e1 } = await supabase
      .from("gos_content_pieces")
      .insert({ brand_key: brandKey || null, title: title || "Tanpa judul", source_content: source, status: "distributed" })
      .select("id")
      .single();
    if (e1 || !data) return setError("Gagal simpan: " + (e1?.message || ""));
    const rows = resultChannels.map((ch) => ({ content_id: (data as any).id, channel: ch, output: results[ch] }));
    await supabase.from("gos_repurposes").insert(rows);
    setSaved(true);
  }

  return (
    <div>
      <header className="mb-6">
        <div className="eyebrow">Content Studio</div>
        <h1 className="font-display font-bold text-2xl md:text-[28px] tracking-tight mt-1">
          Satu konten, semua channel
        </h1>
        <p className="text-muted text-sm mt-1 max-w-xl">
          Tulis sekali. AI adaptasi ke tiap channel milikmu — bukan salinan identik, tapi format yang pas per platform.
        </p>
      </header>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-5">
        {/* INPUT */}
        <section className="card p-5 space-y-4 self-start">
          <div>
            <label className="eyebrow">Brand</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {brands.map((b) => (
                <button
                  key={b.key}
                  onClick={() => setBrandKey(b.key)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                    brandKey === b.key
                      ? "bg-ink text-white border-ink"
                      : "border-line text-muted hover:text-ink"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="eyebrow">Judul (opsional)</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="mis. Promo sewa laptop harian JakTim"
              className="mt-2 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
            />
          </div>

          <div>
            <label className="eyebrow">Konten sumber</label>
            <textarea
              value={source}
              onChange={(e) => setSource(e.target.value)}
              rows={8}
              placeholder="Tempel artikel, catatan, atau ide kasar di sini…"
              className="mt-2 w-full rounded-xl border border-line px-3.5 py-3 text-sm leading-relaxed outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft resize-y"
            />
          </div>

          <div>
            <label className="eyebrow">Distribusi ke</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {CHANNELS.map((c) => {
                const on = picked.has(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => toggle(c.id)}
                    className={`group flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                      on ? "text-ink" : "text-muted border-line hover:text-ink"
                    }`}
                    style={on ? { borderColor: c.hex, background: c.hex + "12" } : undefined}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: c.hex }} />
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 rounded-xl px-3 py-2.5">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            onClick={onDistribute}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-white font-semibold text-sm py-3 shadow-pop disabled:opacity-60 hover:bg-accent/90 transition"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? "Menyebar…" : `Distribusikan ke ${picked.size} channel`}
          </button>
        </section>

        {/* OUTPUT */}
        <section className="space-y-4">
          {!loading && resultChannels.length === 0 && (
            <div className="card p-8 text-center">
              <div className="mx-auto h-11 w-11 rounded-full bg-accent-soft flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <p className="mt-3 text-sm text-muted max-w-xs mx-auto">
                Hasil per channel muncul di sini. Isi konten, pilih channel, lalu distribusikan.
              </p>
            </div>
          )}

          {loading &&
            [...picked].map((id, i) => {
              const c = channelById(id)!;
              return (
                <div key={id} className="card p-4 fan-in" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.hex }} />
                    <span className="text-sm font-semibold">{c.label}</span>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-muted ml-auto" />
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-3 rounded bg-canvas w-11/12" />
                    <div className="h-3 rounded bg-canvas w-4/5" />
                    <div className="h-3 rounded bg-canvas w-2/3" />
                  </div>
                </div>
              );
            })}

          {!loading &&
            resultChannels.map((id, i) => (
              <OutputCard key={id} id={id} text={results[id]} index={i} />
            ))}

          {!loading && resultChannels.length > 0 && (
            <button
              onClick={onSave}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-line bg-surface font-semibold text-sm py-2.5 hover:border-accent hover:text-accent transition"
            >
              {saved ? <Check className="h-4 w-4 text-ch-whatsapp" /> : <Save className="h-4 w-4" />}
              {saved ? "Tersimpan ke library" : "Simpan ke library"}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}

function OutputCard({ id, text, index }: { id: string; text: string; index: number }) {
  const c = channelById(id);
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }
  return (
    <div className="card p-4 fan-in" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c?.hex || "#888" }} />
        <span className="text-sm font-semibold">{c?.label || id}</span>
        <button
          onClick={copy}
          className="ml-auto flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink px-2 py-1 rounded-lg hover:bg-canvas transition"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-ch-whatsapp" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Tersalin" : "Salin"}
        </button>
      </div>
      <pre className="mt-3 text-[13px] leading-relaxed whitespace-pre-wrap font-sans text-ink/90">{text}</pre>
    </div>
  );
}
