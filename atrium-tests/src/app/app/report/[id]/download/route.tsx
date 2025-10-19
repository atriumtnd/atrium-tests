import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { pdf } from "@react-pdf/renderer";

import { normalizeScore, labelFromPercent, type ScoreJson } from "@/lib/report-shape";
import { introPremium } from "@/content-premium/intro";
import { getLevelContent, profileKeyFromDims, getProfileBundle } from "@/content-premium";
import type { AttributeKey } from "@/content-premium/levels";
import { ReportPdf } from "@/pdf/ReportPdf";

export const runtime = "nodejs";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const licenseId = params.id;
  const supabase = createRouteHandlerClient({ cookies });

  // precisa estar logado
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return new Response("Unauthorized", { status: 401 });

  // licenca
  const { data: lic, error: eLic } = await supabase
    .from("licenses")
    .select("id, user_id, session_id, test_id, expires_at, status")
    .eq("id", licenseId)
    .single();
  if (eLic || !lic) return new Response("License not found", { status: 404 });

  // score
  const { data: s, error: eScore } = await supabase
    .from("scores")
    .select("score_json")
    .eq("session_id", lic.session_id)
    .single();
  if (eScore || !s?.score_json) return new Response("Score not found", { status: 404 });

  // título do teste
  const { data: t } = await supabase
    .from("tests")
    .select("title")
    .eq("id", lic.test_id)
    .single();
  const testTitle = t?.title || "Relatório IE360";

  // perfil do usuário
  const { data: profile } = await supabase
    .from("users_public")
    .select("name, email")
    .eq("id", lic.user_id)
    .single();

  // ----------------- pipeline de conteúdo (mesmo da página premium) -----------------
  const { dims, global } = normalizeScore(s.score_json as ScoreJson);

  // Conteúdo por atributo (A1..A4) a partir do percent
  const a1 = getLevelContent("A1", dims.A1);
  const a2 = getLevelContent("A2", dims.A2);
  const a3 = getLevelContent("A3", dims.A3);
  const a4 = getLevelContent("A4", dims.A4);

  // Perfil global + plano + recursos (16 combinações)
  const profileKey = profileKeyFromDims({
    A1: dims.A1, A2: dims.A2, A3: dims.A3, A4: dims.A4
  } as Record<AttributeKey, number>);
  const { profile: globalProfile, plan, resources } = getProfileBundle(profileKey);

  // rótulos (para chips/barras)
  const labels = {
    global: labelFromPercent(global),
    A1: labelFromPercent(dims.A1),
    A2: labelFromPercent(dims.A2),
    A3: labelFromPercent(dims.A3),
    A4: labelFromPercent(dims.A4),
  };

  // ----------------- Monta o elemento React-PDF -----------------
  const element = (
    <ReportPdf
      testTitle={testTitle}
      userName={profile?.name || undefined}
      validUntil={lic.expires_at}

      // scores numéricos
      scores={{
        global,
        dims: { A1: dims.A1, A2: dims.A2, A3: dims.A3, A4: dims.A4 },
        labels
      }}

      // conteúdo de texto (mesmas fontes do Premium web)
      intro={introPremium}
      attributes={{
        A1: a1,
        A2: a2,
        A3: a3,
        A4: a4
      }}
      globalBundle={{
        profile: globalProfile,
        plan,
        resources
      }}
    />
  );

  // Gera Blob e responde
  const instance = pdf(element);
  const blob = await instance.toBlob();
  const filename = `IE360-${licenseId}.pdf`;

  return new Response(blob, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, max-age=0, must-revalidate",
    },
  });
}

