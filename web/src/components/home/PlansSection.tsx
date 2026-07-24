import { ArrowUpRight } from "lucide-react";

import { plans } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

function EditorialLink({
  href,
  label,
  ariaLabel,
  emphasized = false,
}: {
  href: string;
  label: string;
  ariaLabel?: string;
  emphasized?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex w-fit items-center gap-2 border-b pb-1 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
        emphasized
          ? "border-[var(--pace-neon)]/55 text-[var(--pace-neon)] hover:text-white"
          : "border-white/16 text-white/78 hover:border-[var(--pace-neon)]/38 hover:text-white"
      }`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
    </a>
  );
}

export function PlansSection() {
  return (
    <section
      id="planos"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_48%,#030303_100%)]" />
      <div className="pointer-events-none absolute left-[-8rem] top-[16%] hidden h-56 w-56 rounded-full bg-[rgba(172,251,1,0.06)] blur-3xl sm:block" />
      <div className="pointer-events-none absolute right-[-10rem] bottom-[10%] hidden h-60 w-60 rounded-full bg-[rgba(172,251,1,0.05)] blur-3xl sm:block" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:gap-12 xl:gap-16">
          <Reveal className="max-w-[28rem] lg:pt-1">
            <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
              05 — Como participar
            </span>

            <h2 className="font-heading mt-5 text-[clamp(2rem,6vw,4.35rem)] uppercase leading-[0.94] tracking-[0.03em] text-white">
              <span className="block">Três caminhos.</span>
              <span className="mt-2 block text-[var(--pace-neon)]">O mesmo movimento.</span>
            </h2>

            <p className="font-body mt-5 max-w-[24rem] text-[0.98rem] leading-7 text-white/70 sm:text-[1.02rem]">
              Escolha como você quer se aproximar da The Pace: correndo com a comunidade, acompanhando os próximos movimentos ou treinando com orientação profissional.
            </p>
          </Reveal>

          <div className="relative flex flex-col lg:pl-8">
            <div className="pointer-events-none absolute inset-y-1 left-0 hidden w-px bg-[linear-gradient(180deg,rgba(172,251,1,0),rgba(172,251,1,0.3),rgba(172,251,1,0))] lg:block" />

            {plans.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.06}
                direction={index === 0 ? "up" : "left"}
                className={`group relative border-white/10 py-4 transition-all duration-300 hover:bg-[linear-gradient(90deg,rgba(172,251,1,0.05),rgba(255,255,255,0.01))] hover:translate-x-1 sm:py-5 ${
                  index === 0 ? "border-y border-white/14" : "border-b"
                }`}
              >
                <div className="grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_max-content] lg:items-end">
                  <div className="min-w-0">
                    <div className="flex items-end gap-3">
                      <span className={`font-heading text-[0.72rem] font-semibold uppercase tracking-[0.28em] ${
                        index === 0 ? "text-[var(--pace-neon)]" : "text-[var(--pace-neon)]/88"
                      }`}>
                        0{index + 1}
                      </span>
                      <h3 className={`font-heading text-[1.12rem] uppercase tracking-[0.05em] text-white transition-colors duration-300 group-hover:text-[var(--pace-neon)] sm:text-[1.28rem] ${
                        index === 0 ? "text-white" : ""
                      }`}>
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-body mt-2 max-w-[34rem] text-sm leading-6 text-white/64 sm:text-[0.96rem]">
                      {item.description}
                    </p>
                    <div className="mt-4">
                      <EditorialLink
                        href={item.href}
                        label={item.ctaLabel}
                        ariaLabel={`${item.ctaLabel} em nova aba`}
                      />
                    </div>
                  </div>

                  <div className="hidden items-center lg:flex">
                    <span className={`h-px transition-all duration-300 group-hover:w-20 group-hover:bg-[linear-gradient(90deg,rgba(172,251,1,0.58),transparent)] ${
                      index === 0
                        ? "w-18 bg-[linear-gradient(90deg,rgba(172,251,1,0.48),transparent)]"
                        : "w-14 bg-[linear-gradient(90deg,rgba(172,251,1,0.36),transparent)]"
                    }`} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
