// src/app/checkout/cancel/page.tsx
export default function CancelPage({ searchParams }: any) {
  const s = searchParams?.s;
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-bold">Pagamento cancelado</h1>
      <p className="mt-2 text-zinc-700">
        Você pode tentar novamente quando quiser. Nenhuma cobrança foi realizada.
      </p>
      {s && (
        <a
          href={`/checkout?s=${encodeURIComponent(s)}`}
          className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Tentar novamente
        </a>
      )}
    </main>
  );
}
