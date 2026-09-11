import { createClient } from "@supabase/supabase-js";

const meta = typeof import.meta !== "undefined" ? (import.meta as any) : {};
const env = typeof process !== "undefined" && process.env ? process.env : {};

const supabaseUrl: string =
  env.SUPABASE_URL ||
  meta.env?.VITE_SUPABASE_URL ||
  "https://wkckumdsdgmjczkypaqg.supabase.co";

const supabaseAnonKey: string =
  env.SUPABASE_ANON_KEY ||
  meta.env?.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrY2t1bWRzZGdtamN6a3lwYXFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxMTg3NDQsImV4cCI6MjEwMzY5NDc0NH0.uPFfZ5kk-LZLBl_JdOT7nn9bT1qFdkh6HxR2DPiV7H4";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

