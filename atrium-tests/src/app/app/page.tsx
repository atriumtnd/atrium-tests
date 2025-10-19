// src/app/app/page.tsx  (Server shell)
import { linkAuthUserToPublicProfile } from "@/lib/link-auth-user";
import ClientTestsHub from "./ClientTestsHub";

export default function AppHome() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Meus Testes</h1>
      <p className="mt-1 text-sm text-zinc-600">
        Aqui você encontra todos os testes disponíveis. Inicie um teste, continue de onde parou,
        veja seu resultado gratuito ou desbloqueie o relatório premium quando quiser.
      </p>
      <ClientTestsHub />
    </main>
  );
}




