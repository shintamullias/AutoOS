import { createClient } from "@supabase/supabase-js";

// Publik & aman untuk frontend. Bisa dioverride via env (VITE_SUPABASE_*).
const url = import.meta.env.VITE_SUPABASE_URL || "https://pgorrawzcgvagqhcvjej.supabase.co";
const key =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_JWrC3FKZi-6K0NQn8uhMQw_eoRi6FDt";

export const supabase = createClient(url, key);

export type Brand = {
  key: string;
  name: string;
  business: string | null;
  tone: string | null;
  audience: string | null;
  keywords: string[] | null;
  channels: string[] | null;
  notes: string | null;
};

export type ContentPiece = {
  id: string;
  brand_key: string | null;
  title: string;
  source_content: string | null;
  status: string;
  created_at: string;
};
