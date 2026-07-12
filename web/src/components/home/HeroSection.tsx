"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

type HeroSectionProps = {
  images: string[];
};

export function HeroSection({ images }: HeroSectionProps) {
  const [index, setIndex] = useState(0);
  const activeImage = images.length > 0 ? images[index] : null;
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.18], reduceMotion ? [1, 1] : [1.06, 1]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], reduceMotion ? [0, 0] : [0, 44]);

  useEffect(() => {
    if (images.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [images]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-end overflow-hidden px-4 pt-28 pb-10 sm:min-h-screen sm:px-6 sm:pt-32 sm:pb-12 lg:px-8 lg:pt-36"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.14),transparent_28%)]" />

      <AnimatePresence mode="wait">
        {activeImage ? (
          <motion.div
            key={activeImage}
            initial={{ opacity: 0.26, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ scale: heroScale, y: heroY }}
            className="absolute inset-0"
          >
            <Image
              src={activeImage}
              alt="Comunidade The Pace em treino coletivo"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        ) : (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.14),transparent_26%),linear-gradient(180deg,#121212_0%,#050505_100%)]"
          />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.92)_0%,rgba(5,5,5,0.72)_34%,rgba(5,5,5,0.48)_55%,rgba(5,5,5,0.82)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.1)_0%,rgba(5,5,5,0.18)_26%,rgba(5,5,5,0.42)_56%,rgba(5,5,5,0.94)_100%)]" />
      <div className="absolute left-[-8%] top-[14%] h-60 w-60 rounded-full bg-[rgba(155,224,0,0.1)] blur-3xl" />
      <div className="absolute right-[-6%] bottom-[18%] h-72 w-72 rounded-full bg-[rgba(155,224,0,0.08)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[-7rem] z-[1] h-40 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.7)_34%,rgba(5,5,5,0.24)_62%,transparent_82%)] blur-3xl sm:bottom-[-8rem] sm:h-48" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent_0%,rgba(5,5,5,0.78)_72%,rgba(5,5,5,1)_100%)] sm:h-32" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex items-center gap-4 sm:mb-8">
            <div className="relative h-14 w-14 overflow-hidden rounded-[1.35rem] border border-white/10 bg-black/42 backdrop-blur sm:h-16 sm:w-16">
              <Image
                src="/the-pace-mark.png"
                alt="Marca The Pace"
                fill
                sizes="64px"
                className="object-cover p-2.5"
              />
            </div>
            <div>
              <p className="font-[var(--font-display)] text-xs uppercase tracking-[0.34em] text-white sm:text-sm">
                The Pace
              </p>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.32em] text-white/58 sm:text-[0.72rem]">
                Running Club
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 sm:space-y-6"
          >
            <span className="inline-flex rounded-full border border-[var(--pace-neon)]/28 bg-black/26 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-[var(--pace-neon)] backdrop-blur">
              Running club editorial
            </span>
            <h1 className="max-w-3xl font-[var(--font-display)] text-[3rem] uppercase leading-[0.9] tracking-[0.05em] text-white sm:text-[4.4rem] lg:text-[6.6rem]">
              Muito mais que corrida.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/74 sm:text-lg sm:leading-8">
              Uma comunidade que conecta pessoas, treinos e experiências através do movimento.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.82, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row"
          >
            <Link
              href="/nossos-links"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-6 py-3.5 text-sm font-semibold text-black transition hover:shadow-[0_0_24px_rgba(155,224,0,0.3)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
            >
              Quero fazer parte
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/nossos-links"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/16 bg-black/26 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-[var(--pace-neon)]/48 hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
            >
              Ver nossos links
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-2 sm:mt-12"
          >
            {["Treinos coletivos", "Eventos", "Comunidade", "Conteúdo"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/12 bg-black/28 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.24em] text-white/80 backdrop-blur"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
