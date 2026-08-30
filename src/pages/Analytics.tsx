import { LineChart, Plug } from "lucide-react";

export default function Analytics() {
  const sources = [
    { name: "Google Search Console", note: "impresi, klik, posisi kata kunci", color: "#2563EB" },
    { name: "Google Business Profile", note: "views, calls, direction requests", color: "#16A34A" },
    { name: "Instagram Insights", note: "reach, saves, profile visits", color: "#DB2777" },
  ];
  return (
    <div>
      <header className="mb-6">
        <div className="eyebrow">Analytics</div>
        <h1 className="font-display font-bold text-2xl md:text-[28px] tracking-tight mt-1">Performa distribusi</h1>
        <p className="text-muted text-sm mt-1 max-w-xl">
          Satu tempat untuk melihat dampak tiap konten di semua channel. Integrasi live menyusul di v2.
        </p>
      </header>

      <div className="card p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-accent-soft flex items-center justify-center">
          <LineChart className="h-6 w-6 text-accent" />
        </div>
        <h2 className="font-display font-semibold text-lg mt-3">Hubungkan sumber data</h2>
        <p className="text-sm text-muted mt-1 max-w-sm mx-auto">
          Tarik metrik dari channel-mu ke satu dashboard. Pilih yang mau disambungkan lebih dulu.
        </p>
        <div className="grid sm:grid-cols-3 gap-2.5 mt-5 text-left">
          {sources.map((s) => (
            <div key={s.name} className="rounded-xl border border-line p-3">
              <span className="h-2.5 w-2.5 rounded-full inline-block" style={{ background: s.color }} />
              <div className="font-medium text-[13px] mt-2">{s.name}</div>
              <div className="text-[11px] text-muted mt-0.5">{s.note}</div>
              <button className="mt-2.5 w-full flex items-center justify-center gap-1.5 text-xs font-medium text-muted border border-line rounded-lg py-1.5 hover:text-accent hover:border-accent transition">
                <Plug className="h-3.5 w-3.5" /> Hubungkan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
