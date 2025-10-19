// src/lib/supabaseAdmin.ts
import { createClient } from "@supabase/supabase-js";

/**
 * Cliente Supabase com chave Service Role.
 * ⚠️ Só deve ser usado em código server-side (API routes / server components).
 */
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
