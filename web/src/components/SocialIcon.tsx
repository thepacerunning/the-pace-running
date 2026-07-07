"use client";

import { Instagram, Youtube } from "lucide-react";

export type SocialPlatform = "instagram" | "tiktok" | "youtube";

type SocialIconProps = {
  platform: SocialPlatform;
  className?: string;
};

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M16.74 3C17.08 5.02 18.29 6.42 20.19 6.92V10.1C18.84 10.06 17.56 9.77 16.37 9.13V15.48C16.37 18.9 13.96 21.24 10.7 21.24C7.55 21.24 5 18.71 5 15.57C5 12.17 7.79 9.66 11.15 9.92V13.03C10.71 12.89 10.32 12.82 9.85 12.82C8.2 12.82 7.01 14.05 7.01 15.58C7.01 17.22 8.3 18.33 9.83 18.33C11.64 18.33 13.36 17.01 13.36 14.88V3H16.74Z" />
    </svg>
  );
}

export function SocialIcon({ platform, className = "h-5 w-5" }: SocialIconProps) {
  if (platform === "instagram") {
    return <Instagram className={className} aria-hidden="true" />;
  }

  if (platform === "youtube") {
    return <Youtube className={className} aria-hidden="true" />;
  }

  return <TikTokIcon className={className} />;
}
