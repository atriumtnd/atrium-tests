// src/app/checkout/success/page.tsx
import { redirect } from "next/navigation";

export default async function LegacyCheckoutSuccess({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;

  // Constrói novamente a querystring mantendo qualquer param que vier
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp || {})) {
    if (Array.isArray(v)) v.forEach((x) => q.append(k, x));
    else if (typeof v === "string") q.set(k, v);
  }

  const qs = q.toString();
  redirect(`/auth/checkout-success${qs ? `?${qs}` : ""}`);
}
