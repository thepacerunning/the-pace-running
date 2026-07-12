import { benefits } from "@/components/home/homeData";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Reveal } from "@/components/home/Reveal";

export function BenefitsSection() {
  return (
    <section id="beneficios" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="Benefícios"
          title="Razões para correr em comunidade."
          description="A experiência The Pace mistura treino, pertencimento e repertório cultural para fazer a corrida ocupar um lugar mais interessante na rotina."
        />

        <div className="scroll-snap-x mt-8 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal
                key={item.title}
                delay={index * 0.025}
                direction={index % 3 === 0 ? "left" : index % 3 === 1 ? "up" : "right"}
                duration={0.46}
                className="scroll-snap-item min-w-[17.5rem] rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[var(--pace-neon)]/25 hover:bg-white/[0.06] lg:min-w-0"
              >
                <div className="inline-flex rounded-2xl border border-white/10 bg-black/25 p-3 text-[var(--pace-neon)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-[1.28rem] uppercase tracking-[0.05em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
