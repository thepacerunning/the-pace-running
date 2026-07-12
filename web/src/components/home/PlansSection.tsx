import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { plans } from "@/components/home/homeData";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Reveal } from "@/components/home/Reveal";

export function PlansSection() {
  return (
    <section id="planos" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="Como participar"
          title="Escolha seu jeito de entrar."
          description="A comunidade pode começar com um treino, um grupo, uma resenha ou uma indicação certa. O importante é ter um ponto de partida."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {plans.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)]"
            >
              <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)]">
                Opção {index + 1}
              </p>
              <h3 className="mt-4 font-[var(--font-display)] text-[1.55rem] uppercase tracking-[0.06em] text-white">
                {item.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-white/62">{item.description}</p>
              <Link
                href={item.href}
                className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-black/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-[var(--pace-neon)]/35 hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
              >
                {item.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
