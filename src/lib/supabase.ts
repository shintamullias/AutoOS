import { createClient } from "@supabase/supabase-js";

// Publik & aman untuk frontend. Bisa dioverride via env (VITE_SUPABASE_*).
const url = import.meta.env.VITE_SUPABASE_URL || "https://pgorrawzcgvagqhcvjej.supabase.co";
const key =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBnb3JyYXd6Y2d2YWdxaGN2amVqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ4MDkyNzUsImV4cCI6MjEwMDM4NTI3NX0.mToU_77zriox_d4gtSH5maT-ZMokipS2GQXSZZzwqk8";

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
