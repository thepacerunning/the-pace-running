"use client";

import { Moon, Sun } from "lucide-react";

export type ThemeMode = "light" | "dark";

type ThemeToggleProps = {
  mounted: boolean;
  theme: ThemeMode;
  onToggle: () => void;
};

export function ThemeToggle({ mounted, theme, onToggle }: ThemeToggleProps) {
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card-strong)] text-[var(--foreground)] shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] motion-reduce:transform-none [@media(hover:hover)]:hover:scale-[1.02] [@media(hover:hover)]:hover:border-[var(--pace-neon)]/45 [@media(hover:hover)]:hover:bg-[color:color-mix(in_srgb,var(--card)_92%,var(--pace-neon)_8%)] [@media(hover:hover)]:hover:text-[var(--pace-neon)]"
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      title={isDark ? "Tema claro" : "Tema escuro"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
