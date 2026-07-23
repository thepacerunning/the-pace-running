"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MotionValue } from "framer-motion";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type HeroSectionProps = {
  image: string | null;
};

const editorialTags = ["Community", "Performance", "Culture", "Movement"];

export function HeroSection({ image }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const mediaScale = useTransform(scrollYProgress, [0, 0.22], reduceMotion ? [1, 1] : [1.04, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 0.22], reduceMotion ? [0, 0] : [0, 26]);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#050505] px-4 pt-[5.25rem] pb-16 sm:px-6 sm:pt-24 sm:pb-18 lg:px-8 lg:pt-[6.15rem] lg:pb-[3.2rem] xl:pt-[6.45rem] xl:pb-[3.5rem]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(172,251,1,0.16),transparent_20%),linear-gradient(180deg,#050505_0%,#050505_52%,#030303_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(5,5,5,0.8),transparent)]" />
      <div className="pointer-events-none absolute right-[-7rem] top-[7rem] h-56 w-56 rounded-full bg-[rgba(172,251,1,0.11)] blur-3xl" />
      <div className="pointer-events-none absolute left-[-5rem] bottom-[4rem] h-52 w-52 rounded-full bg-[rgba(172,251,1,0.08)] blur-3xl" />

      <MobileHero image={image} reduceMotion={reduceMotion} />
      <DesktopHero
        image={image}
        reduceMotion={reduceMotion}
        mediaScale={mediaScale}
        mediaY={mediaY}
      />
    </section>
  );
}

function MobileHero({
  image,
  reduceMotion,
}: {
  image: string | null;
  reduceMotion: boolean | null;
}) {
  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5.25rem)] w-full max-w-7xl flex-col justify-center lg:hidden">
      <div className="relative mx-auto w-full max-w-[29rem]">
        <div className="pointer-events-none absolute -left-5 top-14 h-28 w-28 rounded-full bg-[rgba(172,251,1,0.13)] blur-3xl" />
        <div className="pointer-events-none absolute right-[-1.5rem] bottom-20 h-24 w-24 rounded-full bg-[rgba(172,251,1,0.1)] blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative px-4"
        >
          <span className="font-heading inline-flex rounded-full border border-[var(--pace-neon)]/30 bg-[var(--pace-neon)]/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
            Running Club Editorial
          </span>

          <p className="font-heading mt-4 text-[0.62rem] uppercase tracking-[0.18em] text-white/36">
            The Pace Running Club
          </p>

          <div className="mt-5 flex items-start gap-4">
            <span className="mt-1 h-[7.4rem] w-[3px] rounded-full bg-[linear-gradient(180deg,var(--pace-neon),rgba(172,251,1,0.08))]" />
            <div className="min-w-0 flex-1">
              <h1 className="font-heading max-w-[8.6ch] text-[clamp(3.7rem,16vw,5rem)] leading-[0.84] font-semibold uppercase tracking-[0.01em] text-white">
                <span className="block text-white/9 0">Be your</span>
                <span className="block">best</span>
                <span className="block text-white/82">version</span>
              </h1>
            </div>
          </div>

          <div className="mt-5 ml-[1.2rem] max-w-[19rem]">
            <div className="mb-4 h-[2px] w-24 bg-[linear-gradient(90deg,var(--pace-neon),rgba(172,251,1,0.06))]" />
            <p className="font-body text-[1rem] leading-7 text-white/74">
              Corra no seu ritmo. Evolua com a comunidade.
            </p>
          </div>

          <div className="mt-6 ml-[1.2rem] flex max-w-[19rem] flex-col gap-3">
            <Link
              href="/nossos-links"
              className="font-heading inline-flex min-h-[3.35rem] items-center justify-center gap-2 rounded-full border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.04em] !text-black transition hover:shadow-[0_0_24px_rgba(172,251,1,0.28)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
            >
              Quero fazer parte
              <ArrowUpRight className="h-4 w-4 !text-black" />
            </Link>
            <Link
              href="/nossos-links"
              className="font-heading inline-flex min-h-[3.35rem] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.04em] text-white transition hover:border-[var(--pace-neon)]/55 hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
            >
              Ver nossos links
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 18, clipPath: "polygon(0 14%, 100% 0, 100% 88%, 0 100%)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)" }
          }
          transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-7 min-h-[18.75rem] overflow-hidden rounded-tl-[2.3rem] rounded-br-[2.3rem] bg-[#080808]"
          style={{
            clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)",
          }}
        >
          {image ? (
            <Image
              src={image}
              alt="Grupo da The Pace reunido antes do treino coletivo"
              fill
              sizes="100vw"
              className="object-cover object-[58%_center] grayscale contrast-[1.13] brightness-[0.77] saturate-0"
            />
          ) : (
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#111_0%,#050505_100%)]" />
          )}

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.06)_0%,rgba(5,5,5,0.18)_40%,rgba(5,5,5,0.62)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.48)_0%,rgba(5,5,5,0.05)_34%,rgba(5,5,5,0.32)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(172,251,1,0.12),transparent_24%)]" />
          <div className="pointer-events-none absolute left-0 top-0 h-full w-14 bg-[linear-gradient(90deg,rgba(5,5,5,0.8),transparent)]" />

          <div className="absolute left-5 top-5">
            <p className="font-heading text-[0.58rem] uppercase tracking-[0.2em] text-[var(--pace-neon)]">
              Campaign 2026
            </p>
          </div>

          <div className="pointer-events-none absolute right-4 bottom-4 text-right font-heading text-[2.65rem] leading-[0.84] font-semibold uppercase tracking-[-0.04em] text-white/[0.08]">
            <div>The Pace</div>
            <div>Move</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function DesktopHero({
  image,
  reduceMotion,
  mediaScale,
  mediaY,
}: {
  image: string | null;
  reduceMotion: boolean | null;
  mediaScale: MotionValue<number>;
  mediaY: MotionValue<number>;
}) {
  return (
    <div className="relative z-10 mx-auto hidden min-h-[calc(100svh-9.35rem)] max-w-7xl lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-[clamp(2rem,4vw,4rem)] xl:min-h-[calc(100svh-10rem)]">
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-[clamp(24rem,32vw,35rem)] flex-col pt-3"
      >
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex items-center gap-3"
        >
          <span className="font-heading inline-flex rounded-full border border-[var(--pace-neon)]/28 bg-[var(--pace-neon)]/8 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[var(--pace-neon)]">
            Running Club Editorial
          </span>
          <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(172,251,1,0.7),transparent)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-[0.62rem] uppercase tracking-[0.2em] text-white/34"
        >
          The Pace Running Club
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading mt-3 max-w-[9ch] text-[clamp(3.1rem,11vw,6rem)] leading-[0.84] font-semibold uppercase tracking-[0.01em] text-white"
        >
          <span className="block text-white/88">Be your</span>
          <span className="block">best</span>
          <span className="block text-white/84">version</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5"
        >
          <div className="mb-4 h-px w-24 bg-[linear-gradient(90deg,var(--pace-neon),rgba(172,251,1,0.08))]" />
          <p className="font-body max-w-[32rem] text-[0.98rem] leading-7 text-white/72 sm:text-[1.04rem]">
            Corra no seu ritmo. Evolua com a comunidade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid gap-3 lg:grid-cols-[max-content_max-content]"
        >
          <Link
            href="/nossos-links"
            className="font-heading inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.04em] !text-black transition hover:shadow-[0_0_24px_rgba(172,251,1,0.28)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
          >
            Quero fazer parte
            <ArrowUpRight className="h-4 w-4 !text-black" />
          </Link>
          <Link
            href="/nossos-links"
            className="font-heading inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.02] px-5 py-3 text-sm font-semibold uppercase tracking-[0.04em] text-white transition hover:border-[var(--pace-neon)]/55 hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
          >
            Ver nossos links
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.54, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {editorialTags.map((tag) => (
            <span
              key={tag}
              className="font-heading rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.64rem] uppercase tracking-[0.2em] text-white/68"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reduceMotion ? 0 : 22, y: reduceMotion ? 0 : 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="w-full lg:flex-1"
      >
        <div className="relative mx-auto w-full max-w-[clamp(33rem,50vw,54rem)] lg:ml-auto">
          <div className="pointer-events-none absolute inset-x-[12%] bottom-[-1.25rem] h-10 rounded-full bg-[rgba(172,251,1,0.16)] blur-3xl" />
          <div className="pointer-events-none absolute -left-4 top-[18%] hidden h-[48%] w-px bg-[linear-gradient(180deg,rgba(172,251,1,0),rgba(172,251,1,0.52),rgba(172,251,1,0))] lg:block" />

          <motion.div
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.03, clipPath: "inset(0 100% 0 0)" }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, clipPath: "inset(0 0% 0 0)" }
            }
            transition={{ duration: 0.82, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[clamp(30rem,64vh,40rem)] overflow-hidden rounded-[1.9rem] bg-[#080808]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 7% 100%)",
            }}
          >
            {image ? (
              <motion.div
                style={{ scale: mediaScale, y: mediaY }}
                className="absolute inset-0"
              >
                <Image
                  src={image}
                  alt="Grupo da The Pace reunido antes do treino coletivo"
                  fill
                  priority
                  sizes="(max-width: 1279px) 50vw, (max-width: 1536px) 46vw, 42vw"
                  className="object-cover object-[62%_center] grayscale contrast-[1.12] brightness-[0.76] saturate-0"
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#111_0%,#050505_100%)]" />
            )}

            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.74)_0%,rgba(5,5,5,0.14)_28%,rgba(5,5,5,0.2)_60%,rgba(5,5,5,0.7)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.08)_0%,rgba(5,5,5,0.16)_34%,rgba(5,5,5,0.58)_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(172,251,1,0.11),transparent_22%)]" />
            <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-[linear-gradient(90deg,rgba(5,5,5,0.92),transparent)] sm:w-24" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-14 bg-[linear-gradient(270deg,rgba(5,5,5,0.86),transparent)] sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-[2%] hidden w-[54%] items-start justify-end overflow-hidden xl:flex">
              <div className="mt-[9%] max-w-full text-right font-heading text-[clamp(4.2rem,9vw,7.6rem)] leading-[0.84] font-semibold uppercase tracking-[-0.04em] text-white/[0.09] mix-blend-screen">
                <div>The Pace</div>
                <div>Movement</div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-[34%] top-[9%] hidden h-24 bg-[linear-gradient(180deg,rgba(5,5,5,0),rgba(5,5,5,0.18),rgba(5,5,5,0))] blur-2xl md:block xl:hidden" />
            <div className="pointer-events-none absolute right-4 top-5 hidden max-w-[48%] text-right font-heading text-[clamp(2.5rem,10vw,4.25rem)] leading-[0.85] font-semibold uppercase tracking-[-0.04em] text-white/[0.07] md:max-w-[42%] xl:hidden">
              <div>The Pace</div>
              <div>Move</div>
            </div>

            <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
              <p className="font-heading text-[0.62rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                Campaign 2026
              </p>
            </div>

            <div className="absolute right-4 bottom-4 text-right sm:right-6 sm:bottom-6">
              <p className="font-heading text-[0.62rem] uppercase tracking-[0.22em] text-white/42">
                Movement / Community
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
