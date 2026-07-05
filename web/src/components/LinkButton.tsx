"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ShareButton } from "@/components/ShareButton";
import type { LinkItem } from "@/types/linkPage";

type LinkButtonProps = {
  link: LinkItem;
  accentColor: string;
  onShare: (link: LinkItem) => void;
  shareBusy?: boolean;
};

export function LinkButton({ link, accentColor, onShare, shareBusy = false }: LinkButtonProps) {
  const isExternal = /^(https?:)?\/\//.test(link.url) || link.url.startsWith("mailto:") || link.url.startsWith("tel:");
  const openLink = () => {
    if (isExternal) {
      window.open(link.url, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.href = link.url;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div
        role="link"
        tabIndex={0}
        onClick={openLink}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLink();
          }
        }}
        className="flex min-h-[68px] min-w-0 cursor-pointer items-center rounded-[1.35rem] border border-[var(--line)] bg-[var(--card-strong)] px-3 py-2 text-[var(--foreground)] shadow-[0_8px_18px_rgba(0,0,0,0.05)] backdrop-blur-xl transition hover:border-[color:var(--foreground)]/24 hover:bg-[var(--card)] sm:min-h-[74px] sm:px-4 sm:py-2.5"
      >
        <span className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <span
            className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[0.9rem] border border-[var(--line)] bg-[var(--card)] sm:h-12 sm:w-12"
            style={{ boxShadow: `inset 0 0 0 1px ${accentColor}20` }}
          >
            {link.imageUrl ? (
              <Image
                src={link.imageUrl}
                alt={link.label}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <span
                className="h-5 w-5 rounded-full"
                style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor}55)` }}
              />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-left text-sm font-semibold sm:text-[0.95rem]">
              {link.label}
            </span>
            {link.description ? (
              <span className="mt-0.5 line-clamp-2 block text-left text-[12.5px] leading-[1.35rem] text-[var(--muted)] sm:text-sm">
                {link.description}
              </span>
            ) : null}
          </span>
        </span>
        <span className="ml-3 flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ArrowUpRight className="h-4.5 w-4.5 text-[var(--muted)] transition group-hover:text-[var(--foreground)]" />
          <ShareButton
            busy={shareBusy}
            label={`Compartilhar ${link.label}`}
            minimal
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onShare(link);
            }}
          />
        </span>
      </div>
    </motion.div>
  );
}
