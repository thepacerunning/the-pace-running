import { ArrowUpRight } from "lucide-react";

import { finalCtas } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";
import { ThePaceCircularMark } from "@/components/home/ThePaceCircularMark";

export function FinalCtaSection() {
  return (
    <section id="contato" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:pb-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02)),linear-gradient(180deg,#070707_0%,#030303_100%)] px-6 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_48%,rgba(172,251,1,0.08),transparent_24%)]" />
          <div className="pointer-events-none absolute inset-y-[18%] right-[33%] hidden w-px bg-[linear-gradient(180deg,rgba(172,251,1,0),rgba(172,251,1,0.34),rgba(172,251,1,0))] lg:block" />

          <div className="relative grid gap-10 lg:grid-cols-[0.65fr_0.35fr] lg:items-center lg:gap-8">
            <div className="max-w-[40rem]">
              <Reveal>
                <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                  09 - Entre para a comunidade
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="font-heading mt-5 max-w-[34rem] text-[clamp(2rem,5vw,4.1rem)] uppercase leading-[0.94] tracking-[0.03em] text-white">
                  <span className="block">Seu próximo pace</span>
                  <span className="mt-2 block text-[var(--pace-neon)]">pode começar aqui.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="font-body mt-5 max-w-[38rem] text-[0.98rem] leading-7 text-white/68 sm:text-[1.03rem]">
                  Acompanhe nossos encontros e venha viver a corrida com mais conexão, presença e gente por perto.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-8 flex flex-col gap-3 sm:max-w-[28rem] sm:gap-3 lg:max-w-none lg:flex-row lg:flex-wrap">
                  {finalCtas.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className={`group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                        item.variant === "primary"
                          ? "font-heading rounded-[0.9rem] border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] text-black hover:-translate-y-0.5 hover:brightness-105"
                          : "font-heading rounded-[0.9rem] border border-white/12 bg-transparent text-white/82 hover:border-[var(--pace-neon)]/35 hover:bg-[rgba(172,251,1,0.04)] hover:text-white"
                      }`}
                    >
                      <span className={item.variant === "primary" ? "text-black" : undefined}>
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none ${
                          item.variant === "primary" ? "text-black" : "text-[var(--pace-neon)]"
                        }`}
                      />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="flex justify-center lg:justify-end">
              <div className="relative flex w-full justify-center lg:justify-end">
                <ThePaceCircularMark />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
