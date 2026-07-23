import Link from "next/link";

import { finalCtas } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function FinalCtaSection() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:pb-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="overflow-hidden rounded-[2.4rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.28)] sm:p-10 lg:p-12">
          <span className="font-heading inline-flex rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">
            Comunidade
          </span>
          <h2 className="font-heading mt-5 max-w-3xl text-3xl uppercase tracking-[0.06em] text-white sm:text-4xl lg:text-[3.4rem]">
            Pronto para correr com a gente?
          </h2>
          <p className="font-body mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
            Entre para a comunidade The Pace e viva a corrida de um jeito mais leve, conectado e humano.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {finalCtas.map((item) => {
              const Icon = item.icon;
              const external = item.href.startsWith("http");

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className={`font-heading inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.04em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] ${
                    external
                      ? "border border-white/12 bg-black/28 text-white hover:border-[var(--pace-neon)]/35 hover:text-[var(--pace-neon)]"
                      : "border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] text-black hover:shadow-[0_0_24px_rgba(155,224,0,0.3)] hover:brightness-105"
                  }`}
                >
                  {item.label}
                  <Icon className={`h-4 w-4 ${external ? "" : "text-black"}`} />
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
