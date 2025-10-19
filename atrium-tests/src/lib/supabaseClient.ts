// src/lib/supabaseClient.ts
"use client";

import { createPagesBrowserClient } from "@supabase/auth-helpers-nextjs";

// Client do Supabase usado no navegador (para hooks, useEffect, etc.)
export const supaClient = createPagesBrowserClient({
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
  supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
});
