import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // service role para ignorar RLS aqui (é só leitura simples)
);

export async function GET(req: NextRequest) {
  try {
    const s = new URL(req.url).searchParams.get("s");
    if (!s) return NextResponse.json({ active: false }, { status: 400 });

    const { data: lic } = await supabase
      .from("licenses")
      .select("id, status")
      .eq("session_id", s)
      .maybeSingle();

    if (lic && lic.status === "active") {
      return NextResponse.json({ active: true, licenseId: lic.id });
    }
    return NextResponse.json({ active: false });
  } catch (e: any) {
    return NextResponse.json({ active: false, error: e?.message || "error" }, { status: 200 });
  }
}
