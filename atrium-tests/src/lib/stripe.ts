// src/lib/stripe.ts
import Stripe from "stripe";

const raw = process.env.STRIPE_SECRET_KEY || "";
const STRIPE_KEY = raw.trim(); // remove espaços acidentais

if (!STRIPE_KEY || !/^sk_(test|live)_/.test(STRIPE_KEY)) {
  throw new Error("STRIPE_SECRET_KEY ausente ou inválida (esperado prefixo sk_test_ ou sk_live_)");
}

export const stripe = new Stripe(STRIPE_KEY); // sem apiVersion explícita para evitar conflitos de tipagem
