"use client";

import type { MouseEvent } from "react";
import { Loader2, MoreVertical, Share2 } from "lucide-react";

type ShareButtonProps = {
  busy?: boolean;
  compact?: boolean;
  label: string;
  minimal?: boolean;
  shareIcon?: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
};

export function ShareButton({
  busy = false,
  compact = false,
  label,
  minimal = false,
  shareIcon = false,
  onClick,
}: ShareButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      aria-label={label}
      title={label}
      className={[
        "inline-flex items-center justify-center text-[var(--foreground)] transition",
        minimal
          ? "h-9 w-9 shrink-0 rounded-md bg-transparent hover:bg-black/5 dark:hover:bg-white/8"
          : compact
            ? "h-11 w-11 shrink-0 rounded-full border border-[var(--line)] bg-[var(--card)] backdrop-blur-xl hover:bg-[var(--card-strong)] sm:h-12 sm:w-12"
            : "h-11 min-w-11 gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 text-sm font-medium backdrop-blur-xl hover:bg-[var(--card-strong)]",
        busy ? "cursor-wait opacity-70" : "cursor-pointer hover:scale-[1.02]",
      ].join(" ")}
    >
      {busy ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : shareIcon ? (
        <Share2 className="h-4 w-4" />
      ) : compact || minimal ? (
        <MoreVertical className="h-4 w-4" />
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          <span className="hidden sm:inline">Compartilhar</span>
        </>
      )}
    </button>
  );
}
