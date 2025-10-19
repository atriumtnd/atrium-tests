import { NextRequest } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  // 1) Validar assinatura do Stripe (usa body cru!)
  const sig = req.headers.get("stripe-signature");
  if (!sig) return new Response("Missing signature", { status: 400 });

  const whsec = process.env.STRIPE_WEBHOOK_SECRET;
  if (!whsec) return new Response("Missing STRIPE_WEBHOOK_SECRET", { status: 500 });

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, whsec);
  } catch (err: any) {
    console.error("[wh] invalid signature:", err?.message || err);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // 2) Tratar apenas os eventos relevantes (checkout.session.completed é o principal)
  try {
    if (event.type === "checkout.session.completed") {
      const s = event.data.object as Stripe.Checkout.Session;

      // --- metadata ESSENCIAL vinda do /api/checkout ---
      const orderId   = s.metadata?.order_id || null;
      const sessionId = s.metadata?.session_id || null;
      const authUid   = s.metadata?.auth_uid || null; // <- FONTE DA VERDADE
      const email     = (s.customer_details?.email || s.metadata?.email || "").toLowerCase();

      if (!orderId || !sessionId) {
        console.warn("[wh] missing orderId/sessionId in metadata:", { cs: s.id, orderId, sessionId });
        return new Response("OK", { status: 200 }); // não re-tenta
      }

      // 2.1) Marcar a order como 'paid' e guardar a ref do checkout
      const { error: upErr } = await supabaseAdmin
        .from("orders")
        .update({ status: "paid", provider_ref: s.id })
        .eq("id", orderId);

      if (upErr) {
        console.error("[wh] update order error:", upErr.message);
        // Retorna 200 para evitar re-entregas infinitas; logue e trate depois se preferir
      }

      // 2.2) Buscar dados da order (para test_id e session_id)
      const { data: ord, error: ordErr } = await supabaseAdmin
        .from("orders")
        .select("user_id, test_id, session_id")
        .eq("id", orderId)
        .single();

      if (ordErr || !ord) {
        console.error("[wh] order fetch error:", ordErr?.message);
        return new Response("OK", { status: 200 });
      }

      // 2.3) Resolver o user_id final
      //     1) Preferir authUid vindo do checkout (alinhado com RLS)
      //     2) Fallback por e-mail na users_public (se necessário)
      let finalUserId: string | null = authUid;

      if (!finalUserId && email) {
        const { data: up } = await supabaseAdmin
          .from("users_public")
          .select("id")
          .eq("email", email)
          .single();
        finalUserId = up?.id || null;
      }

      // (Opcional) Fallback final: usar o user_id que estava na order (fluxos antigos)
      if (!finalUserId) finalUserId = ord.user_id;

      // 2.4) Criar/atualizar a licença (idempotente por session_id)
      //     Garanta o índice único a seguir (item #3 deste passo-a-passo)
      const expiresAt = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString();

      const { error: licErr } = await supabaseAdmin
        .from("licenses")
        .upsert(
          {
            user_id: finalUserId,
            test_id: ord.test_id,
            session_id: ord.session_id, // UNIQUE
            status: "active",
            expires_at: expiresAt,
          },
          { onConflict: "session_id" }
        );

      if (licErr) {
        console.error("[wh] upsert license error:", licErr.message);
        // você pode logar e monitorar; normalmente não reenvia
      }

      // (Opcional) Enviar e-mail de boas-vindas com link /auth/login

      return new Response("OK", { status: 200 });
    }

    // Outros eventos que você não usa no momento
    return new Response("OK", { status: 200 });
  } catch (err: any) {
    console.error("[wh] handler error:", err?.message || err);
    return new Response("Webhook handler failure", { status: 500 });
  }
}
