// src/app/api/answer/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  try {
    const { sessionId, itemId, value } = await req.json();

    if (!sessionId || !itemId || typeof value !== "number") {
      return NextResponse.json({ ok: false, error: "Parâmetros inválidos." }, { status: 400 });
    }

    // Upsert da resposta (usa Service Role, ignora RLS)
    const { error } = await supabaseAdmin
      .from("responses")
      .upsert(
        { session_id: sessionId, item_id: itemId, response: { value } },
        { onConflict: "session_id,item_id" }
      );

    if (error)
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("[api/answer] error:", err?.message || err);
    return NextResponse.json(
      { ok: false, error: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}

