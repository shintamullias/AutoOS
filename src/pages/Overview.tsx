import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, FileText, Radio } from "lucide-react";
import { supabase, type Brand, type ContentPiece } from "../lib/supabase";

export default function Overview() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [pieces, setPieces] = useState<ContentPiece[]>([]);
  const [repurposeCount, setRepurposeCount] = useState<number>(0);

  useEffect(() => {
    supabase.from("gos_brand_profiles").select("*").order("name").then(({ data }) => setBrands((data as Brand[]) || []));
    supabase
      .from("gos_content_pieces")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6)
      .then(({ data }) => setPieces((data as ContentPiece[]) || []));
    supabase
      .from("gos_repurposes")
      .select("id", { count: "exact", head: true })
      .then(({ count }) => setRepurposeCount(count || 0));
  }, []);

  return (
    <div>
      <header className="mb-6">
        <div className="eyebrow">Overview</div>
        <h1 className="font-display font-bold text-2xl md:text-[28px] tracking-tight mt-1">
          Mesin distribusi konten internal
        </h1>
        <p className="text-muted text-sm mt-1 max-w-xl">
          Tulis sekali, sebar ke channel milik sendiri. Aman untuk SEO — semua ke asetmu, bukan blast ke situs orang.
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <Stat label="Brand" value={brands.length} icon={Radio} />
        <Stat label="Konten tersimpan" value={pieces.length} icon={FileText} />
        <Stat label="Output ter-repurpose" value={repurposeCount} icon={Sparkles} />
        <Stat label="Channel didukung" value={8} icon={ArrowRight} />
      </div>

      <Link
        to="/studio"
        className="card p-5 flex items-center gap-4 mb-7 hover:border-accent transition group"
      >
        <div className="h-11 w-11 rounded-xl bg-accent-soft flex items-center justify-center shrink-0">
          <Sparkles className="h-5 w-5 text-accent" />
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-[15px]">Buka Content Studio</div>
          <div className="text-sm text-muted truncate">Repurpose 1 konten ke semua channel dalam sekali klik</div>
        </div>
        <ArrowRight className="h-5 w-5 text-muted ml-auto group-hover:text-accent group-hover:translate-x-0.5 transition" />
      </Link>

      <div className="grid md:grid-cols-2 gap-5">
        <section>
          <h2 className="eyebrow mb-3">Brand</h2>
          <div className="space-y-2.5">
            {brands.map((b) => (
              <div key={b.key} className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-[15px]">{b.name}</div>
                  <span className="text-[11px] text-muted">{(b.channels || []).length} channel</span>
                </div>
                <p className="text-sm text-muted mt-1 line-clamp-2">{b.business}</p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {(b.keywords || []).slice(0, 3).map((k) => (
                    <span key={k} className="text-[11px] px-2 py-0.5 rounded-full bg-canvas text-muted">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="eyebrow mb-3">Library terbaru</h2>
          {pieces.length === 0 ? (
            <div className="card p-6 text-sm text-muted text-center">
              Belum ada konten. Mulai dari Content Studio — hasil yang kamu simpan muncul di sini.
            </div>
          ) : (
            <div className="space-y-2.5">
              {pieces.map((p) => (
                <div key={p.id} className="card p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-sm truncate">{p.title}</div>
                    <span className="text-[11px] text-muted shrink-0">{p.brand_key}</span>
                  </div>
                  <p className="text-xs text-muted mt-1 line-clamp-2">{p.source_content}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon }: { label: string; value: number; icon: any }) {
  return (
    <div className="card p-4">
      <Icon className="h-4 w-4 text-accent" />
      <div className="font-display font-bold text-2xl mt-2 tabular-nums">{value}</div>
      <div className="text-[12px] text-muted">{label}</div>
    </div>
  );
}
