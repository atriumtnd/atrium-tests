// src/app/auth/login/page.tsx
"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const sp = useSearchParams();
  const next = sp.get("next") || "/app";
  const [err, setErr] = useState("");

  // Exibe erro se a rota devolver query (?err=...)
  // (Opcional: você pode também ler do JSON, mas com form redirect é comum usar query)
  // Aqui deixo simples: se quiser, remova.
  // useEffect(() => { ... }, []);

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-xl font-bold">Entrar</h1>

      <form
        action="/auth/perform-login"
        method="post"
        className="mt-4 space-y-3"
        onSubmit={() => setErr("")}
      >
        <input name="next" type="hidden" value={next} />
        <input
          name="email"
          className="w-full rounded border p-2"
          placeholder="E-mail"
          type="email"
          required
        />
        <input
          name="password"
          className="w-full rounded border p-2"
          placeholder="Senha"
          type="password"
          required
        />
        {err && <p className="text-sm text-red-600">{err}</p>}

        <button
          type="submit"
          className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
        >
          Entrar
        </button>
      </form>

      <a href="/auth/forgot" className="mt-3 block text-center text-sm text-blue-600">
        Esqueci minha senha
      </a>
    </main>
  );
}
