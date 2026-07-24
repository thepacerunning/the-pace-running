import Image from "next/image";

import { Reveal } from "@/components/home/Reveal";

const primaryBenefits = [
  {
    number: "01",
    title: "Correr junto muda tudo",
    description: "Treinos e encontros para diferentes ritmos, sempre com gente ao seu lado.",
  },
  {
    number: "02",
    title: "Experiências além do percurso",
    description: "Eventos, ativações, café, música e momentos que continuam depois da corrida.",
  },
  {
    number: "03",
    title: "Uma comunidade que impulsiona",
    description: "Conexões que ajudam você a participar, evoluir e manter a constância.",
  },
] as const;

const editorialBenefits = [
  "Fotos e registros",
  "Parceiros e vantagens",
  "Eventos exclusivos",
] as const;

const benefitsImage = {
  src: "/images/the_pace_eventos/paisagem/DSC_0866.jpg",
  alt: "Corredoras da The Pace reunidas em um encontro ao ar livre.",
};

function BenefitPanel({
  number,
  title,
  description,
  className = "",
}: {
  number: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      className={`border border-white/10 bg-black/72 p-5 shadow-[0_18px_55px_rgba(0,0,0,0.25)] backdrop-blur-sm ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[var(--pace-neon)]">
          {number}
        </span>
        <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(172,251,1,0.55),transparent)]" />
      </div>
      <h3 className="font-heading mt-5 text-[1.12rem] uppercase tracking-[0.05em] text-white sm:text-[1.18rem]">
        {title}
      </h3>
      <p className="font-body mt-3 text-sm leading-6 text-white/68">{description}</p>
    </div>
  );
}

export function BenefitsSection() {
  const [leadBenefit, secondBenefit, thirdBenefit] = primaryBenefits;

  return (
    <section
      id="beneficios"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#040404_0%,#050505_38%,#030303_100%)]" />
      <div className="pointer-events-none absolute left-[-6rem] top-20 hidden h-44 w-44 rounded-full bg-[rgba(172,251,1,0.08)] blur-3xl sm:block" />
      <div className="pointer-events-none absolute right-[-8rem] bottom-16 hidden h-56 w-56 rounded-full bg-[rgba(172,251,1,0.06)] blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl">
        <div className="pointer-events-none absolute inset-y-0 right-[2%] hidden w-[35%] items-start justify-end overflow-hidden xl:flex">
          <div className="mt-[5.5rem] max-w-full text-right font-heading text-[clamp(4.1rem,8vw,6rem)] leading-[0.84] font-semibold uppercase tracking-[-0.04em] text-white/[0.08] mix-blend-screen">
            <div>Running</div>
            <div>Together</div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-[46%] top-[5.5rem] hidden h-24 bg-[linear-gradient(180deg,rgba(5,5,5,0),rgba(5,5,5,0.18),rgba(5,5,5,0))] blur-2xl md:block xl:hidden" />
        <div className="pointer-events-none absolute right-4 top-[5.25rem] hidden max-w-[32%] text-right font-heading text-[clamp(2.35rem,5vw,3.8rem)] leading-[0.85] font-semibold uppercase tracking-[-0.04em] text-white/[0.07] md:block xl:hidden">
          <div>Running</div>
          <div>Together</div>
        </div>

        <Reveal className="max-w-[52rem]">
          <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
            03 — Por que correr com a The Pace
          </span>
          <h2 className="font-heading mt-5 text-[clamp(2.4rem,7vw,5rem)] uppercase leading-[0.9] tracking-[0.03em] text-white">
            <span className="block">Você corre pelo treino.</span>
            <span className="mt-2 block text-[var(--pace-neon)]">Fica pela comunidade.</span>
          </h2>
          <p className="font-body mt-5 max-w-[40rem] text-[1rem] leading-7 text-white/68 sm:text-[1.05rem]">
            Encontros que transformam corrida em conexão, evolução e histórias para compartilhar.
          </p>
        </Reveal>

        <div className="relative mt-10 lg:hidden">
          <Reveal className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0a0a0a]">
            <div className="relative aspect-[4/5]">
              <Image
                src={benefitsImage.src}
                alt={benefitsImage.alt}
                fill
                sizes="(max-width: 640px) 92vw, 80vw"
                className="object-cover object-[54%_center] grayscale contrast-[1.08] brightness-[0.82]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.1)_0%,rgba(5,5,5,0.18)_40%,rgba(5,5,5,0.8)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.42)_0%,rgba(5,5,5,0.04)_36%,rgba(5,5,5,0.42)_100%)]" />
            </div>

            <div className="absolute inset-x-4 bottom-4">
              <BenefitPanel
                number={leadBenefit.number}
                title={leadBenefit.title}
                description={leadBenefit.description}
                className="rounded-[1.35rem]"
              />
            </div>
          </Reveal>

          <div className="mt-5 space-y-3">
            <Reveal delay={0.06}>
              <BenefitPanel
                number={secondBenefit.number}
                title={secondBenefit.title}
                description={secondBenefit.description}
                className="rounded-[1.35rem]"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <BenefitPanel
                number={thirdBenefit.number}
                title={thirdBenefit.title}
                description={thirdBenefit.description}
                className="rounded-[1.35rem]"
              />
            </Reveal>
          </div>

          <Reveal delay={0.14} className="scroll-snap-x mt-5 overflow-x-auto pb-2">
            <div className="flex min-w-max gap-3">
              {editorialBenefits.map((item, index) => (
                <div
                  key={item}
                  className="flex min-w-[11.75rem] items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <span className="font-heading text-[0.68rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                    0{index + 1}
                  </span>
                  <span className="h-4 w-px bg-white/10" />
                  <span className="font-heading text-[0.7rem] uppercase tracking-[0.18em] text-white/78">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative mt-12 hidden lg:block">
          <div className="grid grid-cols-12 items-start gap-6 xl:gap-8">
            <Reveal className="col-span-4">
              <div className="max-w-[24rem] pt-8">
                <span className="font-heading text-[0.72rem] uppercase tracking-[0.3em] text-white/34">
                  Running club culture
                </span>
                <BenefitPanel
                  number={leadBenefit.number}
                  title={leadBenefit.title}
                  description={leadBenefit.description}
                  className="mt-6 rounded-[1.8rem] p-6"
                />
              </div>
            </Reveal>

            <div className="col-span-8">
              <div className="relative min-h-[34rem]">
                <Reveal delay={0.06} className="absolute inset-y-0 left-0 right-[9rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[#090909]">
                  <div className="relative h-full min-h-[34rem]">
                    <Image
                      src={benefitsImage.src}
                      alt={benefitsImage.alt}
                      fill
                      sizes="(max-width: 1024px) 60vw, 46vw"
                      className="object-cover object-[54%_center] grayscale contrast-[1.08] brightness-[0.8]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.12)_0%,rgba(5,5,5,0.16)_38%,rgba(5,5,5,0.74)_100%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.76)_0%,rgba(5,5,5,0.18)_28%,rgba(5,5,5,0.28)_65%,rgba(5,5,5,0.82)_100%)]" />
                    <div className="pointer-events-none absolute left-6 top-6">
                      <p className="font-heading text-[0.62rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">
                        Movement / Community
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12} className="absolute right-0 top-8 z-10 w-[19rem] xl:w-[21rem]">
                  <BenefitPanel
                    number={secondBenefit.number}
                    title={secondBenefit.title}
                    description={secondBenefit.description}
                    className="rounded-[1.7rem]"
                  />
                </Reveal>

                <Reveal delay={0.16} className="absolute bottom-6 right-10 z-10 w-[18rem] xl:w-[20rem]">
                  <BenefitPanel
                    number={thirdBenefit.number}
                    title={thirdBenefit.title}
                    description={thirdBenefit.description}
                    className="rounded-[1.7rem]"
                  />
                </Reveal>
              </div>
            </div>
          </div>

          <Reveal delay={0.18} className="mt-8">
            <div className="grid grid-cols-3 border-y border-white/10">
              {editorialBenefits.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 px-2 py-5 first:pl-0 last:pr-0 [&:not(:last-child)]:border-r [&:not(:last-child)]:border-white/10"
                >
                  <span className="font-heading text-[0.72rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">
                    0{index + 1}
                  </span>
                  <span className="font-heading text-[0.85rem] uppercase tracking-[0.18em] text-white/80">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
