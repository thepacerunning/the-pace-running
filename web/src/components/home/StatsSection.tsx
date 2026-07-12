import { stats } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function StatsSection() {
  return (
    <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 shadow-[0_18px_55px_rgba(0,0,0,0.18)] sm:p-5">
        <div className="scroll-snap-x flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
        {stats.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 0.05}
            direction={index % 2 === 0 ? "up" : "scale"}
            className="scroll-snap-item min-w-[16rem] rounded-[1.55rem] border border-white/8 bg-black/18 p-5 transition duration-300 hover:bg-white/[0.04] md:min-w-0 md:border-r md:border-r-white/8 md:last:border-r-0 md:rounded-none md:border md:border-transparent md:bg-transparent md:p-4"
          >
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-[var(--pace-neon)]">
              {item.eyebrow}
            </p>
            <h3 className="mt-3 font-[var(--font-display)] text-[1.15rem] uppercase tracking-[0.06em] text-white sm:text-[1.3rem]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{item.description}</p>
          </Reveal>
        ))}
        </div>
      </div>
    </section>
  );
}
