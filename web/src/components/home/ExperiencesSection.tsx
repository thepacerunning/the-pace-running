import Image from "next/image";

import { experiences } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

const moments = [
  {
    number: "01",
    title: "Treino",
    description: "Encontros coletivos para correr no seu ritmo.",
  },
  {
    number: "02",
    title: "Pós-run",
    description: "Café, música e conversa depois do esforço.",
  },
  {
    number: "03",
    title: "Experiência",
    description: "Ativações, parceiros e encontros que fortalecem a comunidade.",
  },
] as const;

export function ExperiencesSection() {
  const featured = experiences[0];

  return (
    <section
      id="experiencias"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_48%,#030303_100%)]" />
      <div className="pointer-events-none absolute right-[-10rem] top-[20%] hidden h-56 w-56 rounded-full bg-[rgba(172,251,1,0.08)] blur-3xl sm:block" />
      <div className="pointer-events-none absolute left-[-9rem] bottom-[12%] hidden h-52 w-52 rounded-full bg-[rgba(172,251,1,0.05)] blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-10 xl:gap-14">
          <Reveal className="relative z-10 flex max-w-[34rem] flex-col items-start">
            <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
              04 — Experiências
            </span>

            <h2 className="font-heading mt-5 text-[clamp(2.15rem,7vw,4.2rem)] uppercase leading-[0.92] tracking-[0.03em] text-white">
              <span className="block">Treino, resenha</span>
              <span className="mt-2 block text-[var(--pace-neon)]">e conexão.</span>
            </h2>

            <p className="font-body mt-5 max-w-[34rem] text-[0.98rem] leading-7 text-white/70 sm:text-[1.02rem]">
              A corrida é só o começo. A experiência continua no café, na música, nas conversas e nos encontros.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3.5">
              {moments.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 0.05}
                  direction={index === 1 ? "scale" : "up"}
                  duration={0.46}
                  className="rounded-[1.55rem] border border-white/10 bg-white/[0.03] px-4 py-4 shadow-[0_16px_48px_rgba(0,0,0,0.18)] sm:px-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-heading min-w-[2.75rem] text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--pace-neon)]">
                      {item.number}
                    </span>
                    <div className="min-w-0 border-l border-white/10 pl-4">
                      <h3 className="font-heading text-[1rem] uppercase tracking-[0.05em] text-white sm:text-[1.06rem]">
                        {item.title}
                      </h3>
                      <p className="font-body mt-2 text-sm leading-6 text-white/64">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal direction="scale" duration={0.5} className="relative">
            <div className="relative overflow-hidden rounded-tl-[2.4rem] rounded-br-[2.4rem] border border-white/10 bg-[#090909] shadow-[0_26px_90px_rgba(0,0,0,0.25)]">
              <div
                className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[0.96/1]"
                style={{
                  clipPath: "polygon(0 4%, 100% 0, 100% 94%, 0 100%)",
                }}
              >
                {featured?.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.alt ?? "Ativação da The Pace durante um encontro da comunidade"}
                    fill
                    sizes="(max-width: 768px) 92vw, (max-width: 1280px) 52vw, 46vw"
                    className="object-cover object-[52%_center] grayscale contrast-[1.12] brightness-[0.8] saturate-[0.2]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,#121212_0%,#050505_100%)]" />
                )}

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.06)_0%,rgba(5,5,5,0.14)_38%,rgba(5,5,5,0.72)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.42)_0%,rgba(5,5,5,0.08)_34%,rgba(5,5,5,0.52)_100%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(172,251,1,0.14),transparent_24%)]" />
                <div className="pointer-events-none absolute left-0 top-0 h-full w-14 bg-[linear-gradient(90deg,rgba(5,5,5,0.8),transparent)] sm:w-20" />

                <div className="absolute left-5 top-5 sm:left-6 sm:top-6">
                  <span className="font-heading inline-flex rounded-full border border-white/10 bg-black/28 px-3 py-1 text-[0.64rem] uppercase tracking-[0.22em] text-[var(--pace-neon)] backdrop-blur-sm">
                    Running club moments
                  </span>
                </div>

                <div className="absolute right-4 bottom-4 text-right sm:right-6 sm:bottom-6">
                  <p className="font-heading text-[0.62rem] uppercase tracking-[0.22em] text-white/42">
                    Treino / pós-run / comunidade
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
