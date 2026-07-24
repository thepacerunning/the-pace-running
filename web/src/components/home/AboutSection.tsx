import { Reveal } from "@/components/home/Reveal";

const highlights = [
  {
    title: "Treinos Coletivos",
    description: "Ritmo, constância e presença.",
  },
  {
    title: "Conexão Real",
    description: "Pessoas, histórias e energia compartilhada.",
  },
  {
    title: "A Cidade Como Pista",
    description: "Percurso, encontro e comunidade no mesmo fluxo.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#071000_14%,#0b1603_42%,#0a1403_62%,#050505_100%)]" />
      <div className="pointer-events-none absolute left-[-16%] top-[18%] hidden h-[24rem] w-[52rem] bg-[radial-gradient(circle_at_left,rgba(172,251,1,0.1),transparent_58%)] opacity-70 blur-3xl sm:top-[20%] sm:block sm:opacity-80 lg:h-[26rem] lg:w-[58rem]" />
      <div className="pointer-events-none absolute inset-x-[8%] top-[34%] hidden h-[10rem] bg-[radial-gradient(circle_at_center,rgba(172,251,1,0.06),transparent_70%)] blur-3xl sm:top-[36%] sm:block lg:top-[38%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(5,5,5,0),#050505_88%)] sm:h-32" />

      <div className="relative mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2.25rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(172,251,1,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.018)),linear-gradient(90deg,rgba(13,22,6,0.9)_0%,rgba(11,20,5,0.82)_46%,rgba(7,10,7,0.88)_100%)] px-5 py-7 shadow-[0_24px_80px_rgba(0,0,0,0.22)] sm:px-7 sm:py-8 lg:px-9 lg:py-10">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <Reveal className="flex max-w-[34rem] flex-col items-start">
              <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--pace-neon)]">
                02 - Sobre a The Pace
              </span>
              <h2 className="font-heading mt-6 max-w-full text-[clamp(2rem,9.5vw,2.65rem)] leading-[1] font-semibold uppercase tracking-[0.02em] text-white sm:mt-5 sm:max-w-[11ch] sm:text-[3.35rem] sm:leading-[0.92] lg:max-w-[9ch] lg:text-[4.2rem]">
                <span className="block sm:hidden">Uma comunidade</span>
                <span className="block sm:hidden">em movimento.</span>
                <span className="hidden sm:block">Uma comunidade em movimento.</span>
              </h2>
              <p className="font-body mt-6 max-w-[34rem] text-sm leading-7 text-white/72 sm:mt-5 sm:text-base">
                Muito mais que corrida: encontros, treinos e experiências que conectam pessoas pela cidade.
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {highlights.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 0.04}
                  direction={index === 0 ? "up" : index === 1 ? "scale" : "left"}
                  className="rounded-[1.55rem] border border-white/10 bg-black/18 px-4 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.14)] transition duration-300 hover:border-[var(--pace-neon)]/24 hover:bg-white/[0.04] sm:px-4.5 sm:py-5 lg:px-5"
                >
                  <div className="mb-3 h-[2px] w-14 bg-[linear-gradient(90deg,var(--pace-neon),rgba(172,251,1,0.06))]" />
                  <h3 className="font-heading text-[1rem] uppercase leading-[1.05] tracking-[0.05em] text-white sm:text-[1.06rem]">
                    {item.title}
                  </h3>
                  <p className="font-body mt-3 max-w-[22rem] text-sm leading-6 text-white/62">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
