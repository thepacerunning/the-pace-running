"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { faqs } from "@/components/home/homeData";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Reveal } from "@/components/home/Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          badge="Perguntas frequentes"
          title="O que você precisa saber para chegar."
          description="Respostas diretas para facilitar sua entrada na comunidade e reduzir qualquer fricção antes do primeiro encontro."
          align="center"
        />

        <div className="mt-8 grid gap-3">
          {faqs.map((item, index) => {
            const open = openIndex === index;

            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.04]">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--pace-neon)] sm:px-6 sm:py-5"
                  >
                    <span className="font-heading text-sm font-semibold uppercase tracking-[0.03em] text-white sm:text-base">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--pace-neon)] transition ${open ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                      >
                        <p className="font-body px-5 pb-5 text-sm leading-7 text-white/62 sm:px-6">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
