// src/app/api/finish-test/route.ts
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { scoreIE360 } from "@/lib/scoring";

export const runtime = "nodejs"; // garante Node (bom para supabase-js)

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();
    if (!sessionId) {
      return NextResponse.json(
        { ok: false, stage: "payload", error: "sessionId ausente" },
        { status: 400 }
      );
    }

    // 1) Sessão do teste
    const { data: session, error: eS } = await supabaseAdmin
      .from("test_sessions")
      .select("*")
      .eq("id", sessionId)
      .single();
    if (eS || !session) {
      return NextResponse.json(
        { ok: false, stage: "select_session", error: eS?.message || "Sessão não encontrada" },
        { status: 404 }
      );
    }

    // 2) Itens do teste (atributos)
    const { data: items, error: eI } = await supabaseAdmin
      .from("test_items")
      .select("id, attribute")
      .eq("test_id", session.test_id);
    if (eI) {
      return NextResponse.json(
        { ok: false, stage: "select_items", error: eI.message },
        { status: 500 }
      );
    }

    // 3) Respostas da sessão
    const { data: resps, error: eR } = await supabaseAdmin
      .from("responses")
      .select("item_id, response")
      .eq("session_id", sessionId);
    if (eR) {
      return NextResponse.json(
        { ok: false, stage: "select_responses", error: eR.message },
        { status: 500 }
      );
    }

    if (!resps || resps.length === 0) {
      return NextResponse.json(
        { ok: false, stage: "no_responses", error: "Nenhuma resposta encontrada para esta sessão." },
        { status: 400 }
      );
    }

    // 4) Calcula o score (usa sua função atual)
    const result = scoreIE360((items || []) as any, (resps || []) as any);

    // 5) Salva score
    const { error: eIns } = await supabaseAdmin.from("scores").insert({
      session_id: sessionId,
      user_id: session.user_id, // pode ser null; a coluna aceita null no seu schema
      test_id: session.test_id,
      score_json: result, // jsonb
    });
    if (eIns) {
      return NextResponse.json(
        { ok: false, stage: "insert_scores", error: eIns.message },
        { status: 500 }
      );
    }

    // 6) Marca sessão como finalizada
    const { error: eUpd } = await supabaseAdmin
      .from("test_sessions")
      .update({ status: "finished", finished_at: new Date().toISOString() })
      .eq("id", sessionId);
    if (eUpd) {
      // não bloqueia o fluxo, apenas avisa
      return NextResponse.json({
        ok: true,
        warn: "session_not_marked_finished",
        detail: eUpd.message,
        resultId: sessionId,
      });
    }

    return NextResponse.json({ ok: true, resultId: sessionId });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, stage: "unexpected", error: err?.message || String(err) },
      { status: 500 }
    );
  }
}
