"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { faqs } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_46%,#040404_100%)]" />
      <div className="pointer-events-none absolute right-[7%] top-10 hidden h-7 w-[7rem] bg-[repeating-conic-gradient(from_0deg,rgba(172,251,1,0.72)_0deg_90deg,transparent_90deg_180deg)] bg-[length:11px_11px] opacity-60 lg:block" />
      <div className="pointer-events-none absolute left-[-9rem] top-[22%] h-48 w-48 rounded-full bg-[rgba(172,251,1,0.05)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12 xl:gap-16">
          <Reveal className="max-w-[28rem] lg:pt-1">
            <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
              08 — Perguntas frequentes
            </span>

            <h2 className="font-heading mt-5 text-[clamp(1.95rem,5vw,4rem)] uppercase leading-[0.95] tracking-[0.03em] text-white">
              <span className="block">Antes de correr,</span>
              <span className="mt-2 block text-[var(--pace-neon)]">tire suas dúvidas.</span>
            </h2>

            <p className="font-body mt-5 max-w-[25rem] text-[0.98rem] leading-7 text-white/68 sm:text-[1.03rem]">
              Informações rápidas para você chegar, encontrar seu ritmo e viver seu primeiro encontro com a The Pace.
            </p>
          </Reveal>

          <div className="relative lg:pl-8">
            <div className="pointer-events-none absolute inset-y-1 left-0 hidden w-px bg-[linear-gradient(180deg,rgba(172,251,1,0),rgba(172,251,1,0.26),rgba(172,251,1,0))] lg:block" />

            <div className="grid">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div
                  className={`group border-b border-white/10 transition-colors duration-200 first:border-t ${
                    open ? "bg-[linear-gradient(90deg,rgba(172,251,1,0.04),rgba(255,255,255,0.01))]" : "hover:bg-[linear-gradient(90deg,rgba(172,251,1,0.03),rgba(255,255,255,0.01))]"
                  }`}
                >
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full cursor-pointer items-start gap-4 px-0 py-4 text-left transition-all duration-200 hover:pl-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-0 sm:gap-5 sm:py-5"
                  >
                    <span className={`font-heading mt-0.5 shrink-0 text-[0.72rem] font-semibold uppercase tracking-[0.24em] transition-colors ${
                      open ? "text-[var(--pace-neon)]" : "text-[var(--pace-neon)]/88 group-hover:text-[var(--pace-neon)]"
                    }`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className={`font-heading block text-[1rem] uppercase leading-[1.08] tracking-[0.04em] transition-colors sm:text-[1.08rem] ${
                        open ? "text-white" : "text-white/88 group-hover:text-white"
                      }`}>
                        {item.question}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`font-heading mt-0.5 shrink-0 text-[1.05rem] leading-none transition-all duration-200 ${
                        open
                          ? "text-white rotate-90"
                          : "text-white/44 group-hover:text-[var(--pace-neon)]"
                      }`}
                    >
                      {open ? "×" : "+"}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pl-[3rem] pr-0 sm:pl-[3.4rem]">
                          <p className="font-body max-w-[42rem] text-sm leading-7 text-white/68 sm:text-[0.96rem]">
                            {item.answer}
                          </p>

                          {item.href && item.linkLabel ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link mt-4 inline-flex w-fit items-center gap-2 border-b border-white/16 pb-1 font-heading text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-white/82 transition hover:border-[var(--pace-neon)]/45 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                            >
                              <span>{item.linkLabel}</span>
                              <ArrowUpRight className="h-4 w-4 text-[var(--pace-neon)] transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none" />
                            </a>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
