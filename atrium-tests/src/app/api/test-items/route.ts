// src/app/api/test-items/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug") || "";
  if (!slug) return NextResponse.json({ items: [] });

  const { data: test, error: eTest } = await supabaseAdmin
    .from("tests")
    .select("id")
    .eq("slug", slug)
    .single();
  if (eTest || !test) return NextResponse.json({ items: [] });

  const { data: items } = await supabaseAdmin
    .from("test_items")
    .select("id, order_idx, item_text, attribute, options")
    .eq("test_id", test.id)
    .order("order_idx");

  return NextResponse.json({ items: items ?? [] });
}
