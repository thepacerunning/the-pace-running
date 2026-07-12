"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type GalleryFrame = {
  title: string;
  subtitle: string;
  image?: string;
};

type InfiniteGalleryProps = {
  items: GalleryFrame[];
};

function GalleryTrack({
  items,
  reverse = false,
}: {
  items: GalleryFrame[];
  reverse?: boolean;
}) {
  const looped = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-4 ${reverse ? "gallery-marquee-reverse" : "gallery-marquee"}`}>
        {looped.map((item, index) => (
          <motion.div
            key={`${item.title}-${index}`}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="group relative h-[14rem] w-[16.5rem] shrink-0 cursor-pointer overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.04] shadow-[0_18px_60px_rgba(0,0,0,0.22)] sm:h-[16rem] sm:w-[19rem] lg:h-[18rem] lg:w-[22rem]"
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 70vw, 24vw"
                className="object-cover transition duration-500 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(155,224,0,0.18),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)),linear-gradient(180deg,rgba(10,10,10,0.64),rgba(10,10,10,0.92))]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/18 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <p className="font-[var(--font-display)] text-[1.05rem] uppercase tracking-[0.06em] text-white">
                {item.title}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/62">{item.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function InfiniteGallery({ items }: InfiniteGalleryProps) {
  const midpoint = Math.ceil(items.length / 2);
  const firstRow = items.slice(0, midpoint);
  const secondRow = items.slice(midpoint);

  return (
    <div className="space-y-4">
      <GalleryTrack items={firstRow.length > 0 ? firstRow : items} />
      <GalleryTrack items={secondRow.length > 0 ? secondRow : items} reverse />
    </div>
  );
}
