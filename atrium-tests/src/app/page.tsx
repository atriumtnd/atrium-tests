// src/app/page.tsx
import { Brain, Heart, Users, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white text-zinc-800">
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl font-extrabold text-blue-800 sm:text-5xl">
          Inteligência Emocional 360º
        </h1>
        <p className="mt-4 text-lg text-zinc-700 leading-relaxed">
          Descubra o quanto você domina as principais competências emocionais que impulsionam seu
          sucesso pessoal e profissional.
        </p>
        <p className="mt-2 text-zinc-600">
          Avalie <strong>autoconsciência</strong>, <strong>autocontrole</strong>,
          <strong> empatia</strong> e <strong>habilidades sociais</strong> — e receba um diagnóstico
          gratuito com seu perfil emocional completo.
        </p>

        <a
          href="/signup"
          className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all"
        >
          Fazer o teste gratuito
        </a>
      </section>

      {/* Divider */}
      <div className="mx-auto mb-10 h-px w-32 bg-gradient-to-r from-blue-300 to-blue-600" />

      {/* Instruções */}
      <section className="mx-auto max-w-4xl px-6 pb-20 text-left">
        <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">
          Como o teste funciona
        </h2>

        <div className="grid gap-8 sm:grid-cols-2">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <Brain size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-zinc-800">
                1. Responda com sinceridade
              </h3>
              <p className="text-sm text-zinc-600 leading-snug">
                O teste possui cerca de 28 afirmações. Avalie o quanto você concorda com cada uma
                usando uma escala de 1 (discordo totalmente) a 5 (concordo totalmente).
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <Heart size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-zinc-800">
                2. Avalie suas emoções e comportamentos
              </h3>
              <p className="text-sm text-zinc-600 leading-snug">
                Cada afirmação reflete aspectos emocionais do seu cotidiano — não há respostas
                certas ou erradas, apenas o retrato do seu momento atual.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <Users size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-zinc-800">
                3. Receba seu diagnóstico gratuito
              </h3>
              <p className="text-sm text-zinc-600 leading-snug">
                Ao finalizar, você verá sua pontuação percentual em cada competência e uma breve
                análise do seu perfil emocional.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-zinc-800">
                4. Aprofunde com o Relatório Premium
              </h3>
              <p className="text-sm text-zinc-600 leading-snug">
                Obtenha análises detalhadas, gráficos comparativos e um plano de 30 dias para
                fortalecer sua inteligência emocional na prática.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="/signup"
            className="inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
          >
            Iniciar meu teste agora
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8 text-center text-sm text-zinc-500">
        <a href="/privacidade" className="underline hover:text-blue-700">
          Política de Privacidade
        </a>{" "}
        ·{" "}
        <a href="/termos" className="underline hover:text-blue-700">
          Termos de Uso
        </a>
        <div className="mt-2 text-zinc-400">
          © {new Date().getFullYear()} IE360 · Todos os direitos reservados.
        </div>
      </footer>
    </main>
  );
}

