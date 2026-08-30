export type ChannelId =
  | "instagram"
  | "instagram-carousel"
  | "gbp"
  | "linkedin"
  | "whatsapp"
  | "tiktok"
  | "twitter"
  | "blog-excerpt";

export type Channel = { id: ChannelId; label: string; hex: string; hint: string };

export const CHANNELS: Channel[] = [
  { id: "instagram", label: "Instagram Caption", hex: "#DB2777", hint: "Hook + CTA + hashtag" },
  { id: "instagram-carousel", label: "IG Carousel", hex: "#DB2777", hint: "6-8 slide" },
  { id: "gbp", label: "Google Business", hex: "#2563EB", hint: "Post lokal + CTA" },
  { id: "linkedin", label: "LinkedIn", hex: "#0A66C2", hint: "Sudut profesional" },
  { id: "whatsapp", label: "WhatsApp Broadcast", hex: "#16A34A", hint: "Penawaran personal" },
  { id: "tiktok", label: "TikTok Script", hex: "#14151A", hint: "20-30 detik" },
  { id: "twitter", label: "X / Twitter Thread", hex: "#3B3B3B", hint: "4-6 tweet" },
  { id: "blog-excerpt", label: "Blog + Meta", hex: "#0F766E", hint: "Ringkasan + meta desc" },
];

export const channelById = (id: string) => CHANNELS.find((c) => c.id === id);
