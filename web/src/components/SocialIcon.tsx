"use client";

import {
  Bike,
  Calendar,
  Dumbbell,
  Footprints,
  Instagram,
  Link2,
  MapPin,
  Play,
  Shirt,
  Timer,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  bike: Bike,
  calendar: Calendar,
  dumbbell: Dumbbell,
  footprints: Footprints,
  instagram: Instagram,
  link: Link2,
  map: MapPin,
  play: Play,
  shirt: Shirt,
  timer: Timer,
};

type SocialIconProps = {
  accentColor: string;
  icon?: string;
};

export function SocialIcon({ accentColor, icon }: SocialIconProps) {
  const Icon = icon ? iconMap[icon] ?? Link2 : Link2;

  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line)]"
      style={{ backgroundColor: `${accentColor}18` }}
    >
      <Icon className="h-5 w-5" style={{ color: accentColor }} />
    </span>
  );
}
