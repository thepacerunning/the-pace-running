import Image from "next/image";

import { Reveal } from "@/components/home/Reveal";

const VIDEO_SRC = "/videos/the-pace-running-ritual.mp4";
const VIDEO_POSTER = "/images/the_pace_eventos/paisagem/IMG_9337.jpg";

export function VideoRitualSection() {
  return (
    <section
      aria-label="O asfalto é nosso ritual"
      className="relative isolate overflow-hidden bg-[#050505]"
    >
      <div className="relative min-h-[60svh] overflow-hidden sm:min-h-[32rem] lg:min-h-[76vh] xl:min-h-[82vh]">
        <div className="absolute inset-0 sm:hidden">
          <Image
            src={VIDEO_POSTER}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center grayscale contrast-[1.04] brightness-[0.76]"
          />
        </div>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={VIDEO_POSTER}
          className="absolute inset-0 hidden h-full w-full object-cover motion-reduce:hidden sm:block"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(172,251,1,0.14),transparent_26%),linear-gradient(180deg,rgba(5,5,5,0.54)_0%,rgba(5,5,5,0.34)_28%,rgba(5,5,5,0.52)_58%,rgba(5,5,5,0.92)_100%),linear-gradient(90deg,rgba(5,5,5,0.8)_0%,rgba(5,5,5,0.22)_42%,rgba(5,5,5,0.72)_100%)]" />
        <div className="absolute inset-0 hidden bg-[radial-gradient(circle_at_24%_32%,rgba(172,251,1,0.08),transparent_28%),linear-gradient(180deg,#050505_0%,#071000_28%,#081104_58%,#050505_100%)] motion-reduce:block" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,#050505_0%,rgba(5,5,5,0)_100%)] sm:h-28 lg:h-32" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(5,5,5,0)_0%,#050505_100%)] sm:h-32 lg:h-36" />
        <div className="pointer-events-none absolute inset-y-[12%] left-[5%] hidden w-px bg-[linear-gradient(180deg,rgba(172,251,1,0),rgba(172,251,1,0.46),rgba(172,251,1,0))] lg:block" />

        <div className="relative z-10 mx-auto flex min-h-[60svh] max-w-7xl items-end px-4 py-14 sm:min-h-[32rem] sm:px-6 sm:py-16 lg:min-h-[76vh] lg:px-8 lg:py-18 xl:min-h-[82vh]">
          <div className="max-w-[46rem]">
            <Reveal className="flex flex-col items-start">
              <span className="font-heading inline-flex rounded-full border border-white/12 bg-black/24 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--pace-neon)] backdrop-blur-sm">
                Toda semana
              </span>
            </Reveal>

            <Reveal delay={0.06} duration={0.5} className="mt-5">
              <h2 className="font-heading text-[clamp(2.55rem,10vw,4rem)] uppercase leading-[0.88] tracking-[0.02em] text-white">
                <span className="block">A CIDADE CHAMA.</span>
                <span className="mt-2 block text-[var(--pace-neon)]">A THE PACE RESPONDE.</span>
              </h2>
            </Reveal>

            <Reveal
              delay={0.1}
              duration={0.46}
              className="mt-6 max-w-[28rem] border-l border-white/14 pl-4 sm:pl-5"
            >
              <p className="font-body text-sm leading-7 text-white/74 sm:text-[0.98rem]">
                Cidade, encontro e movimento repetidos toda semana, no ritmo da comunidade.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
