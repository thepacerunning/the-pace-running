import { Reveal } from "@/components/home/Reveal";

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_48%,#040404_100%)]" />
      <div className="pointer-events-none absolute right-[6%] top-8 hidden h-8 w-[8.25rem] bg-[repeating-conic-gradient(from_0deg,rgba(172,251,1,0.78)_0deg_90deg,transparent_90deg_180deg)] bg-[length:12px_12px] opacity-70 lg:block" />
      <div className="pointer-events-none absolute left-[-8rem] bottom-4 hidden h-44 w-44 rounded-full bg-[rgba(172,251,1,0.05)] blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.26fr_0.74fr] lg:gap-12 xl:gap-16">
          <Reveal className="flex items-start lg:pt-2">
            <div className="flex items-start gap-4">
              <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                01 — Manifesto
              </span>
              <span className="mt-3 hidden h-px w-14 bg-[linear-gradient(90deg,rgba(172,251,1,0.55),transparent)] sm:block" />
            </div>
          </Reveal>

          <div className="max-w-[44rem]">
            <Reveal>
              <h2 className="font-heading text-[clamp(2rem,5.2vw,3.8rem)] uppercase leading-[0.94] tracking-[0.03em] text-white">
                <span className="block">A corrida é o começo.</span>
                <span className="mt-2 block text-[var(--pace-neon)]">
                  As conexões levam a gente além.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.06} className="mt-5 max-w-[42rem]">
              <p className="font-body text-[0.98rem] leading-7 text-white/68 sm:text-[1.03rem]">
                A The Pace nasceu para reunir pessoas que enxergam a corrida como algo maior que ritmo e distância. Cada encontro fortalece vínculos, compartilha histórias e transforma o caminho.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-7 border-t border-white/10 pt-5">
              <p className="font-heading max-w-[40rem] text-[1rem] uppercase leading-[1.25] tracking-[0.08em] text-white/84 sm:text-[1.1rem]">
                <span className="text-white/84">Cada pessoa tem seu ritmo.</span>{" "}
                <span className="text-[var(--pace-neon)]">Ninguém corre sozinho.</span>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
