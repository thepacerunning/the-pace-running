"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { LinkButton } from "@/components/LinkButton";
import { SocialIcon, type SocialPlatform } from "@/components/SocialIcon";
import { ShareButton } from "@/components/ShareButton";
import { ThemeToggle, type ThemeMode } from "@/components/ThemeToggle";
import { Toast } from "@/components/Toast";
import type { LinkItem } from "@/types/linkPage";
import type { LinkPage } from "@/types/linkPage";

type LinkPageViewProps = {
  page: LinkPage;
};

export function LinkPageView({ page }: LinkPageViewProps) {
  const accentColor = page.themeColor || "#E96F2F";
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [busyShareTarget, setBusyShareTarget] = useState<string | null>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("the-pace-theme");
    const initialTheme: ThemeMode =
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : "dark";

    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }

    const timeout = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem("the-pace-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  };

  const share = async (payload: { title: string; text?: string; url: string }, successMessage: string) => {
    try {
      if (navigator.share) {
        await navigator.share(payload);
      } else {
        await navigator.clipboard.writeText(payload.url);
      }

      setToastMessage(successMessage);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      try {
        await navigator.clipboard.writeText(payload.url);
        setToastMessage(successMessage);
      } catch {
        setToastMessage("Não foi possível compartilhar agora.");
      }
    }
  };

  const handlePageShare = async () => {
    setBusyShareTarget("page");
    try {
      await share(
        {
          title: page.title,
          text: page.description || page.subtitle || page.title,
          url: window.location.href,
        },
        "Link da página copiado",
      );
    } finally {
      setBusyShareTarget(null);
    }
  };

  const handleLinkShare = async (link: LinkItem) => {
    setBusyShareTarget(link.url);
    const url =
      link.url.startsWith("mailto:") || link.url.startsWith("tel:")
        ? link.url
        : new URL(link.url, window.location.origin).toString();

    try {
      await share(
        {
          title: link.label,
          text: link.description || page.title,
          url,
        },
        "Link copiado",
      );
    } finally {
      setBusyShareTarget(null);
    }
  };

  const isDarkTheme = mounted ? theme === "dark" : false;
  const background = page.backgroundImage
    ? isDarkTheme
      ? `linear-gradient(180deg, rgba(8,8,8,0.38), rgba(8,8,8,0.92)), url(${page.backgroundImage}) center/cover`
      : `linear-gradient(180deg, rgba(255,255,255,0.4), rgba(237,240,242,0.94)), url(${page.backgroundImage}) center/cover`
    : isDarkTheme
      ? `radial-gradient(circle at top, ${accentColor}2e, transparent 28%), linear-gradient(180deg, #111111 0%, #080808 100%)`
      : `radial-gradient(circle at top, ${accentColor}14, transparent 24%), radial-gradient(circle at bottom right, rgba(15,17,19,0.05), transparent 28%), linear-gradient(180deg, #f8fafb 0%, #edf0f2 54%, #e3e7ea 100%)`;
  const socialEntries = ([
    ["instagram", page.socialLinks?.instagram],
    ["tiktok", page.socialLinks?.tiktok],
    ["youtube", page.socialLinks?.youtube],
  ] as const).filter(([, url]) => Boolean(url)) as Array<[SocialPlatform, string]>;

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 transition-[background] duration-500"
        style={{
          background,
        }}
      />
      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_72%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[34rem] flex-col px-3 py-4 sm:px-5 sm:py-6 lg:max-w-[38rem]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[1.85rem] border border-[var(--line)] bg-[var(--card)] px-4 pt-4 pb-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:rounded-[2.35rem] sm:px-7 sm:pt-6 sm:pb-4"
        >
          <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
            <ShareButton
              busy={busyShareTarget === "page"}
              compact
              shareIcon
              label="Compartilhar página"
              onClick={() => void handlePageShare()}
            />
            <ThemeToggle mounted={mounted} theme={theme} onToggle={toggleTheme} />
          </div>

          <div className="mb-5 flex flex-col items-center text-center sm:mb-6">
            <div
              className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full sm:mb-5 sm:h-32 sm:w-32"
              style={{
                background: isDarkTheme
                  ? `radial-gradient(circle at 30% 30%, ${accentColor}22, transparent 62%), linear-gradient(180deg, color-mix(in srgb, var(--card-strong) 94%, white 6%) 0%, var(--card) 100%)`
                  : `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.82) 58%, rgba(15,17,19,0.02) 100%)`,
                boxShadow: isDarkTheme
                  ? `0 0 0 1px ${accentColor}22 inset, 0 0 0 10px ${accentColor}0f, 0 20px 38px rgba(0,0,0,0.12)`
                  : `0 0 0 1px rgba(15,17,19,0.08) inset, 0 0 0 9px rgba(255,255,255,0.88), 0 18px 34px rgba(15,17,19,0.08)`,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[7px] rounded-full border border-[var(--line)] opacity-90"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12px] rounded-full"
                style={{ boxShadow: `0 0 0 1px ${accentColor}18 inset` }}
              />
              {page.logo ? (
                <div className="relative z-[1] h-[68px] w-[68px] overflow-hidden rounded-full bg-[var(--card-strong)] shadow-[0_10px_22px_rgba(0,0,0,0.12)] sm:h-[92px] sm:w-[92px]">
                  <Image
                    src={page.logo}
                    alt={page.title}
                    width={112}
                    height={112}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <span className="relative z-[1] font-[var(--font-display)] text-xl uppercase tracking-[0.22em] text-[var(--foreground)] sm:text-2xl">
                  TP
                </span>
              )}
            </div>

            <p className="mb-2.5 text-[11px] uppercase tracking-[0.34em] text-[var(--muted)] sm:text-xs">
              {page.subtitle || "Running Club"}
            </p>
            <h1 className="font-[var(--font-display)] text-[1.3rem] uppercase tracking-[0.08em] text-[var(--foreground)] sm:text-[1.9rem]">
              {page.title}
            </h1>
            {page.description ? (
              <p className="mt-2.5 max-w-xl text-sm leading-6 text-[var(--muted)] sm:mt-3 sm:text-base sm:leading-7">
                {page.description}
              </p>
            ) : null}

            {socialEntries.length ? (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${platform}`}
                    title={`Abrir ${platform}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card-strong)] text-[var(--foreground)] shadow-[0_8px_18px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:border-[color:var(--foreground)]/22 hover:bg-[var(--card)]"
                    style={{ boxShadow: `0 0 0 1px ${accentColor}18 inset` }}
                  >
                    <SocialIcon platform={platform} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="space-y-2.5 rounded-[1.45rem] bg-[var(--card-strong)]/30 p-1.5 sm:space-y-3 sm:rounded-[1.65rem] sm:p-2">
            {page.links.map((link) => (
              <LinkButton
                key={`${page.slug}-${link.label}`}
                link={link}
                accentColor={accentColor}
                onShare={handleLinkShare}
                shareBusy={busyShareTarget === link.url}
              />
            ))}
          </div>

          <p className="mt-5 text-center text-[9px] tracking-[0.24em] text-[var(--muted)] sm:mt-5 sm:text-[10px]">
            © 2026 - Todos os direitos reservados The Pace
          </p>
        </motion.section>
      </div>

      <Toast message={toastMessage} />
    </main>
  );
}
