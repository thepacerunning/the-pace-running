import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/home/Reveal";
import { meetingPoint, stravaClub } from "@/components/home/homeData";

function EditorialCta({
  href,
  label,
  ariaLabel,
}: {
  href: string;
  label: string;
  ariaLabel: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="group inline-flex w-fit items-center gap-2 border-b border-current pb-1 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pace-neon)]"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
    </a>
  );
}

export function MeetingPointSection() {
  return (
    <section
      id="encontro"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_48%,#030303_100%)]" />
      <div className="pointer-events-none absolute right-[-8rem] top-[16%] hidden h-52 w-52 rounded-full bg-[rgba(172,251,1,0.05)] blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.6fr_0.4fr] lg:gap-10 xl:gap-14">
          <div>
            <Reveal className="max-w-[44rem]">
              <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                06 — Ponto de encontro
              </span>

              <h2 className="font-heading mt-5 text-[clamp(2.2rem,7vw,4.4rem)] uppercase leading-[0.92] tracking-[0.03em] text-white">
                <span className="block">Todo domingo,</span>
                <span className="mt-2 block text-[var(--pace-neon)]">a cidade corre com a gente.</span>
              </h2>

              <p className="font-body mt-5 max-w-[38rem] text-[0.98rem] leading-7 text-white/70 sm:text-[1.03rem]">
                Nosso encontro semanal acontece às margens da Avenida Beira Rio. É só chegar, encontrar seu ritmo e correr com a comunidade.
              </p>
            </Reveal>

            <Reveal
              delay={0.06}
              className="relative mt-8 overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.03] px-4 py-5 sm:px-5 lg:px-6"
            >
              <div className="grid gap-4 sm:grid-cols-[0.92fr_0.7fr_1.5fr] sm:gap-0">
                <div className="border-white/10 sm:pr-5 sm:[&:not(:last-child)]:border-r">
                  <p className="font-heading text-[0.68rem] uppercase tracking-[0.24em] text-white/42">
                    Dia
                  </p>
                  <p className="font-heading mt-2 text-[1.35rem] uppercase tracking-[0.04em] text-white sm:text-[1.55rem]">
                    {meetingPoint.day}
                  </p>
                </div>
                <div className="border-white/10 sm:px-5 sm:[&:not(:last-child)]:border-r">
                  <p className="font-heading text-[0.68rem] uppercase tracking-[0.24em] text-white/42">
                    Horário
                  </p>
                  <p className="font-heading mt-2 text-[1.35rem] uppercase tracking-[0.04em] text-white sm:text-[1.55rem]">
                    {meetingPoint.time}
                  </p>
                </div>
                <div className="sm:pl-5">
                  <p className="font-heading text-[0.68rem] uppercase tracking-[0.24em] text-white/42">
                    Local
                  </p>
                  <p className="font-heading mt-2 text-[1.05rem] uppercase leading-[1.05] tracking-[0.05em] text-white sm:text-[1.2rem]">
                    {meetingPoint.location}
                  </p>
                </div>
              </div>

              <svg
                viewBox="0 0 600 80"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-8 w-full translate-y-1/2 opacity-60"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 44 C90 22, 150 66, 250 42 S430 18, 600 40"
                  fill="none"
                  stroke="rgba(172,251,1,0.24)"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </Reveal>

            <Reveal delay={0.1} className="mt-5 border-t border-white/10 pt-5">
              <p className="font-heading text-[0.72rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">
                {meetingPoint.reference}
              </p>
              <p className="font-body mt-3 text-sm leading-7 text-white/66 sm:text-[0.98rem]">
                {meetingPoint.address}
              </p>
            </Reveal>
          </div>

          <Reveal
            direction="scale"
            delay={0.08}
            className="relative overflow-hidden rounded-[1.2rem] bg-[linear-gradient(180deg,#acfb01_0%,#96e100_100%)] px-5 py-6 text-black shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:px-6 sm:py-7 lg:self-end"
          >
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),transparent_36%),repeating-linear-gradient(90deg,rgba(0,0,0,0.04)_0,rgba(0,0,0,0.04)_1px,transparent_1px,transparent_56px)] opacity-50" />
            <div className="relative">
              <span className="font-heading inline-flex border-b border-black/20 pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-black/72">
                {stravaClub.eyebrow}
              </span>

              <h3 className="font-heading mt-5 text-[clamp(1.9rem,5vw,3rem)] uppercase leading-[0.9] tracking-[0.04em] text-black">
                <span className="block">The Pace</span>
                <span className="mt-1 block">no Strava</span>
              </h3>

              <p className="font-body mt-5 max-w-[24rem] text-sm leading-7 text-black/72 sm:text-[0.98rem]">
                {stravaClub.description}
              </p>

              <div className="mt-8">
                <EditorialCta
                  href={stravaClub.href}
                  label={stravaClub.ctaLabel}
                  ariaLabel="Entrar no clube oficial da The Pace no Strava em nova aba"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
