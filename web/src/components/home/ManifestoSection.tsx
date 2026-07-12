"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { manifestoQuotes } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function ManifestoSection() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0.2, 0.55], reduceMotion ? [0, 0] : [36, -20]);

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.12),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.28)] sm:p-8 lg:p-10">
        <Reveal className="max-w-3xl">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-[var(--pace-neon)]">Manifesto</p>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl uppercase tracking-[0.08em] text-white sm:text-4xl lg:text-[3.3rem]">
            A corrida como ponto de partida.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.92fr]">
          <div className="space-y-4">
            <Reveal className="rounded-[1.8rem] border border-white/8 bg-black/26 p-6">
              <p className="text-base leading-8 text-white/72 sm:text-lg">
                A The Pace acredita que correr junto muda a forma como a gente ocupa a cidade, fortalece vínculos e cria novas narrativas para o cotidiano. Não é só sobre pace, planilha ou performance. É sobre presença, constância e pertencimento.
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {manifestoQuotes.map((quote, index) => (
                <Reveal
                  key={quote}
                  delay={index * 0.03}
                  duration={0.48}
                  className="rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-5"
                >
                  <p className="font-[var(--font-display)] text-[1.15rem] uppercase tracking-[0.08em] text-white/90">
                    {quote}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal direction="scale" className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/20 shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
            <motion.div style={{ y: imageY }} className="relative min-h-[20rem] sm:min-h-[28rem]">
              <Image
                src="/images/the_pace_eventos/paisagem/DSC_0866.jpg"
                alt="Comunidade The Pace em encontro ao ar livre"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.18),rgba(8,8,8,0.34)_42%,rgba(8,8,8,0.82)_100%)]" />
              <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
              <div className="absolute left-6 top-6 h-24 w-24 rounded-full bg-[var(--pace-neon)]/12 blur-3xl" />
              <div className="absolute bottom-0 p-6 sm:p-7">
                <p className="max-w-sm font-[var(--font-display)] text-[1.2rem] uppercase tracking-[0.08em] text-white sm:text-[1.45rem]">
                  A corrida abre o caminho. As conexões fazem o resto.
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
