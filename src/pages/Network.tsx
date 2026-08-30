import { useEffect, useState } from "react";
import { Radio, Globe, Instagram, MapPin, Linkedin, MessageCircle, Link2, ArrowUpRight } from "lucide-react";
import { supabase, type Brand } from "../lib/supabase";

const ICONS: Record<string, any> = {
  blog: Globe,
  instagram: Instagram,
  gbp: MapPin,
  linkedin: Linkedin,
  whatsapp: MessageCircle,
  website: Globe,
};

function parseChannel(raw: string) {
  const [type, handle] = raw.split(":");
  return { type: type?.trim() || raw, handle: handle?.trim() || "" };
}

export default function Network() {
  const [brands, setBrands] = useState<Brand[]>([]);
  useEffect(() => {
    supabase.from("gos_brand_profiles").select("*").order("name").then(({ data }) => setBrands((data as Brand[]) || []));
  }, []);

  return (
    <div>
      <header className="mb-6">
        <div className="eyebrow">Network</div>
        <h1 className="font-display font-bold text-2xl md:text-[28px] tracking-tight mt-1">Channel milik sendiri</h1>
        <p className="text-muted text-sm mt-1 max-w-xl">
          Semua tujuan distribusi ada di sini — aset yang kamu kontrol. Bukan situs pihak ketiga, jadi aman dari link scheme.
        </p>
      </header>

      <div className="space-y-4">
        {brands.map((b) => (
          <div key={b.key} className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Radio className="h-4 w-4 text-accent" />
              <span className="font-semibold">{b.name}</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {(b.channels || []).map((raw) => {
                const { type, handle } = parseChannel(raw);
                const Icon = ICONS[type] || Globe;
                return (
                  <div key={raw} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
                    <Icon className="h-4 w-4 text-muted shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium capitalize">{type}</div>
                      {handle && <div className="text-xs text-muted truncate">{handle}</div>}
                    </div>
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-ch-whatsapp" title="aktif" />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Internal-link engine module */}
      <div className="card p-5 mt-4 border-accent/30">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-accent-soft flex items-center justify-center shrink-0">
            <Link2 className="h-5 w-5 text-accent" />
          </div>
          <div>
            <div className="font-semibold text-[15px]">Internal Link Engine · Techpora</div>
            <p className="text-sm text-muted mt-1">
              Aksi distribusi khusus web sendiri: hub-and-spoke internal linking ke 284 artikel Techpora (money page JakTim
              diprioritaskan). Sudah live di repo — jalankan ulang tiap ada artikel baru.
            </p>
            <a
              href="https://github.com/shintamullias/techpora"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent mt-2 hover:underline"
            >
              Lihat repo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
