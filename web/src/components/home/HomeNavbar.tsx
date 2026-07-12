"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { navItems } from "@/components/home/homeData";

export function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#inicio");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { threshold: [0.35, 0.6], rootMargin: "-20% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeMenu = () => setOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/55 px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-5">
        <Link href="#inicio" className="flex items-center gap-3 rounded-full pr-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10 bg-black/80 shadow-[0_0_35px_rgba(155,224,0,0.16)]">
            <Image
              src="/the-pace-mark.png"
              alt="The Pace Running"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-[var(--font-display)] text-sm uppercase tracking-[0.24em] text-white">
              The Pace
            </p>
            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-white/45">
              Running club
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = activeHash === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] ${
                  active ? "bg-white/10 text-white" : "text-white/68"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/nossos-links"
            className="hidden cursor-pointer rounded-full border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-4 py-2 text-sm font-semibold text-black transition hover:shadow-[0_0_22px_rgba(155,224,0,0.28)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] sm:inline-flex"
          >
            Quero fazer parte
          </Link>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-white/10 bg-black/82 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = activeHash === item.href;

                return (
                  <Link
                    key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm transition ${
                  active ? "bg-white/10 text-white" : "text-white/72 hover:bg-white/5 hover:text-white"
                }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/nossos-links"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-4 py-3 text-sm font-semibold text-black"
              >
                Quero fazer parte
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
