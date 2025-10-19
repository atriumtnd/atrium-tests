//src/app/api/checkout/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const APP_URL        = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const SUPABASE_URL   = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_ROLE   = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const STRIPE_SK      = process.env.STRIPE_SECRET_KEY!;
const STRIPE_PRICE_ID= process.env.STRIPE_PRICE_ID!;
const PREMIUM_PRICE_CENTS = Number(process.env.PREMIUM_PRICE_CENTS || "3900");

const stripe = new Stripe(STRIPE_SK);
const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_ROLE);

export async function POST(req: Request) {
  try {
    const { sessionId, email, authUid, orderId } = await req.json();

    if (!sessionId || !email) {
      return NextResponse.json({ error: "missing params" }, { status: 400 });
    }

    // 1) Valida sessão do teste (evita order órfã)
    const { data: sess, error: sErr } = await supabaseAdmin
      .from("test_sessions")
      .select("id, user_id, test_id")
      .eq("id", sessionId)
      .single();

    if (sErr || !sess) {
      return NextResponse.json({ error: "session_not_found" }, { status: 404 });
    }

    // 2) Cria order pending (ou usa a existente)
    let finalOrderId = orderId as string | undefined;

    if (!finalOrderId) {
      const { data: orderRow, error: oErr } = await supabaseAdmin
        .from("orders")
        .insert({
          // ✅ prioriza o auth.uid (garante alinhamento com RLS)
          user_id: authUid || sess.user_id,
          test_id: sess.test_id,
          session_id: sess.id,
          amount_cents: PREMIUM_PRICE_CENTS,
          status: "pending",
          provider: "stripe",
        })
        .select("id")
        .single();

      if (oErr || !orderRow) {
        console.error("[checkout] could not create order", oErr);
        return NextResponse.json({ error: "order_create_failed" }, { status: 500 });
      }
      finalOrderId = orderRow.id;
      console.log("[checkout] order created", finalOrderId);
    } else {
      console.log("[checkout] using existing order", finalOrderId);
    }

    // 3) Cria sessão no Stripe com metadata ESSENCIAL
    // ...
const successUrl = `${APP_URL}/auth/checkout-success?s=${encodeURIComponent(sessionId)}&cs={CHECKOUT_SESSION_ID}`;
const cancelUrl  = `${APP_URL}/checkout/cancel?s=${encodeURIComponent(sessionId)}`;

const checkout = await stripe.checkout.sessions.create({
  mode: "payment",
  line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
  success_url: successUrl,          // ✅ volta já com a sessão do teste
  cancel_url: cancelUrl,
  customer_email: email,
  client_reference_id: sessionId,
  metadata: {
    session_id: sessionId,
    order_id: finalOrderId!,
    auth_uid: authUid || "",
    email,
  },
});
// ...


    if (!checkout?.url) {
      console.error("[checkout] stripe session has no url", checkout?.id);
      return NextResponse.json({ error: "stripe_session_failed" }, { status: 500 });
    }

    console.log("[checkout] stripe session created", checkout.id);
    return NextResponse.json({ url: checkout.url }, { status: 200 });
  } catch (error: any) {
    console.error("[checkout] error:", error?.message || error);
    return NextResponse.json(
      { error: "checkout_failed", detail: error?.message || String(error) },
      { status: 500 }
    );
  }
}
