"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navItems } from "@/components/home/homeData";

const COMMUNITY_URL = "https://chat.whatsapp.com/JqKADGU0NFv1CvVqDh9IPA?mode=gi_t";

export function HomeNavbar() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#inicio");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    let observer: IntersectionObserver | null = null;
    let frame = 0;

    const updateActiveHash = (nextHash: string) => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        setActiveHash((current) => (current === nextHash ? current : nextHash));
      });
    };

    const destroyObserver = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    };

    const setupObserver = () => {
      destroyObserver();

      if (!mediaQuery.matches) {
        return;
      }

      const sections = navItems
        .map((item) => document.querySelector(item.href))
        .filter((section): section is HTMLElement => section instanceof HTMLElement);

      if (!sections.length) {
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => {
              const aTop = Math.abs(a.boundingClientRect.top);
              const bTop = Math.abs(b.boundingClientRect.top);

              if (aTop !== bTop) {
                return aTop - bTop;
              }

              return b.intersectionRatio - a.intersectionRatio;
            })[0];

          if (!visible?.target.id) {
            return;
          }

          updateActiveHash(`#${visible.target.id}`);
        },
        {
          threshold: [0.2, 0.35, 0.5, 0.7],
          rootMargin: "-18% 0px -56% 0px",
        },
      );

      sections.forEach((section) => observer?.observe(section));
    };

    const syncFromLocation = () => {
      if (window.location.hash) {
        updateActiveHash(window.location.hash);
        return;
      }

      const firstSection = document.querySelector<HTMLElement>("#inicio");
      if (firstSection) {
        updateActiveHash("#inicio");
      }
    };

    setupObserver();
    syncFromLocation();

    const handleMediaChange = () => {
      setupObserver();
      syncFromLocation();
    };

    const handleHashChange = () => syncFromLocation();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      destroyObserver();
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      setActiveHash(window.location.hash);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/82 px-4 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.26)] sm:bg-black/55 sm:px-5 sm:py-3 sm:backdrop-blur-xl">
        <Link
          href="#inicio"
          onClick={() => handleNavClick("#inicio")}
          className="flex items-center gap-3 rounded-full pr-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/10 bg-black/80 shadow-[0_0_35px_rgba(155,224,0,0.16)] sm:h-10 sm:w-10">
            <Image
              src="/the-pace-mark.png"
              alt="The Pace Running"
              fill
              sizes="(max-width: 639px) 36px, 40px"
              className="object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-heading text-sm uppercase tracking-[0.2em] text-white">
              The Pace
            </p>
            <p className="font-heading text-[0.68rem] uppercase tracking-[0.2em] text-white/45">
              Running club
            </p>
          </div>
          <p className="font-heading text-[0.66rem] uppercase tracking-[0.16em] text-white/48 sm:hidden">
            Running Club
          </p>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = activeHash === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`font-heading rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.04em] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] ${
                  active
                    ? "border border-[var(--pace-neon)]/18 bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(155,224,0,0.12)]"
                    : "text-white/68"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading hidden cursor-pointer rounded-full border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.04em] !text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(155,224,0,0.28)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] sm:inline-flex"
          >
            Quero fazer parte
          </Link>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 p-2.5 text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-white/10 bg-black/92 p-4 shadow-[0_18px_36px_rgba(0,0,0,0.28)] lg:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = activeHash === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`font-heading rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.04em] transition ${
                    active
                      ? "border border-[var(--pace-neon)]/18 bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(155,224,0,0.12)]"
                      : "text-white/72 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
              <Link
                href={COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="font-heading mt-2 cursor-pointer rounded-2xl border border-[var(--pace-neon)]/55 bg-[var(--pace-neon)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.04em] !text-black"
              >
              Quero fazer parte
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
