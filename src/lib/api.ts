import type { Brand } from "./supabase";
import type { ChannelId } from "./channels";

export async function repurpose(
  brand: Brand | null,
  source: string,
  channels: ChannelId[],
): Promise<Record<string, string>> {
  const res = await fetch("/api/repurpose", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      brand: brand
        ? { name: brand.name, business: brand.business, tone: brand.tone, audience: brand.audience, keywords: brand.keywords }
        : null,
      source,
      channels,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || `Request gagal (${res.status})`);
  return data.results || {};
}
