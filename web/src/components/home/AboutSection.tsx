import { SectionHeader } from "@/components/home/SectionHeader";
import { Reveal } from "@/components/home/Reveal";

export function AboutSection() {
  return (
    <section id="sobre" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
        <div className="space-y-8">
          <SectionHeader
            badge="Sobre a The Pace"
            title="Uma comunidade em movimento."
            description="A The Pace nasceu para transformar a corrida em ponto de encontro. Aqui, performance e presença caminham juntas para criar uma experiência mais humana, estética e coletiva."
          />

          <Reveal direction="left" className="max-w-xl">
            <p className="text-base leading-8 text-white/72 sm:text-lg">
              Cada treino é uma desculpa para encontrar gente nova, explorar a cidade e construir hábitos com mais leveza.
            </p>
          </Reveal>
        </div>

        <Reveal
          direction="scale"
          className="overflow-hidden rounded-[2.4rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-7 shadow-[0_24px_90px_rgba(0,0,0,0.24)] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-8">
            <div className="max-w-4xl">
              <p className="text-[0.7rem] uppercase tracking-[0.32em] text-[var(--pace-neon)]">Movimento</p>
              <p className="mt-4 max-w-5xl font-[var(--font-display)] text-[2.2rem] uppercase leading-[0.94] tracking-[0.05em] text-white sm:text-[2.8rem] lg:text-[3.8rem]">
                A cidade vira pista quando a comunidade se encontra.
              </p>
            </div>

            <div className="grid gap-6 border-t border-white/10 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              <div className="space-y-4">
                <p className="font-[var(--font-display)] text-[1.15rem] uppercase leading-[1.25] tracking-[0.08em] text-white sm:text-[1.4rem]">
                  Cada pessoa tem seu ritmo, mas ninguém corre sozinho.
                </p>
                <p className="max-w-2xl text-sm leading-7 text-white/62 sm:text-base">
                  Corrida, presença e repertório visual com mais intenção e menos ruído. A proposta da The Pace é criar uma comunidade que acolhe ritmos diferentes e transforma constância em experiência.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <div className="border-l border-[var(--pace-neon)]/55 pl-4">
                  <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)]">Conexão</p>
                  <p className="mt-2 text-sm leading-6 text-white/66">Pessoas, histórias e energia real.</p>
                </div>
                <div className="border-l border-[var(--pace-neon)]/55 pl-4">
                  <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)]">Presença</p>
                  <p className="mt-2 text-sm leading-6 text-white/66">Cidade, pista e encontro no mesmo fluxo.</p>
                </div>
                <div className="border-l border-[var(--pace-neon)]/55 pl-4">
                  <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)]">Constância</p>
                  <p className="mt-2 text-sm leading-6 text-white/66">Voltar a correr deixa de ser esforço isolado.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
