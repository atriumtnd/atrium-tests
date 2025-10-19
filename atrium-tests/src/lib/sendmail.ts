// src/lib/sendmail.ts
import { resend } from "@/lib/resend";

type SendArgs = {
  to: string;
  subject: string;
  html: string;
  from?: string; // opcional; use um domínio autenticado no Resend
};

export async function sendMail({ to, subject, html, from }: SendArgs) {
  if (!resend) {
    console.warn("[sendmail] RESEND_API_KEY ausente. Email não enviado.");
    return { id: null };
  }
  const sender = from || "Relatórios IE360 <noreply@seu-dominio.com>";
  const { data, error } = await resend.emails.send({ from: sender, to, subject, html });
  if (error) throw error;
  return data;
}
