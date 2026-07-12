import Image from "next/image";

import { experiences } from "@/components/home/homeData";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Reveal } from "@/components/home/Reveal";

export function ExperiencesSection() {
  const featured = experiences[0];
  const secondary = experiences.slice(1);
  const supportItems = [
    {
      eyebrow: "Pós-run",
      title: "Café, conversa e respiro",
      description: "Momentos leves que prolongam a experiência além do treino.",
    },
    {
      eyebrow: "Parcerias",
      title: "Marcas que somam presença",
      description: "Ativações e collabs pensadas para fortalecer a comunidade.",
    },
  ];

  return (
    <section id="experiencias" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="Experiências"
          title="Treino, resenha, café, música e conexão."
          description="A corrida é só o começo. A The Pace organiza experiências que conectam movimento, cidade e comunidade de um jeito leve e memorável."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          <Reveal direction="scale" className="relative h-full overflow-hidden rounded-[2.35rem] border border-white/10 bg-black/30 shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <div className="relative min-h-[24rem] sm:min-h-[31rem]">
              {featured?.image ? (
                <Image
                  src={featured.image}
                  alt={featured.alt ?? featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              ) : null}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.1),rgba(8,8,8,0.16)_32%,rgba(8,8,8,0.62)_100%)]" />
            </div>
            <div className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 sm:p-8">
              <span className="inline-flex rounded-full border border-white/12 bg-black/28 px-3 py-1 text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)] backdrop-blur">
                {featured?.eyebrow}
              </span>
              <h3 className="mt-4 max-w-2xl font-[var(--font-display)] text-[1.8rem] uppercase tracking-[0.06em] text-white sm:text-[2.35rem]">
                {featured?.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/68 sm:text-base">
                {featured?.description}
              </p>
            </div>
          </Reveal>

          <div className="grid h-full gap-4 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {secondary.map((item, index) => (
              <Reveal
                key={item.title}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={index * 0.06}
                className="h-full rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.2)]"
              >
                <span className="inline-flex rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[0.68rem] uppercase tracking-[0.26em] text-[var(--pace-neon)]">
                  {item.eyebrow}
                </span>
                <h3 className="mt-5 font-[var(--font-display)] text-[1.24rem] uppercase tracking-[0.05em] text-white sm:text-[1.35rem]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{item.description}</p>
              </Reveal>
            ))}

            <Reveal
              direction="up"
              delay={0.1}
              duration={0.46}
              className="h-full overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5 shadow-[0_16px_48px_rgba(0,0,0,0.16)]"
            >
              <div className="grid h-full gap-5 sm:grid-cols-[0.95fr_1.05fr]">
                {supportItems.map((item) => (
                  <div key={item.title} className="border-l border-[var(--pace-neon)]/40 pl-4">
                    <span className="inline-flex rounded-full border border-white/10 bg-black/28 px-3 py-1 text-[0.64rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">
                      {item.eyebrow}
                    </span>
                    <h4 className="mt-4 font-[var(--font-display)] text-[1rem] uppercase tracking-[0.05em] text-white sm:text-[1.08rem]">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm leading-6 text-white/60">{item.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
