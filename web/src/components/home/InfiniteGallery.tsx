"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type GalleryFrame = {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  image?: string;
  alt?: string;
  href?: string;
};

type InfiniteGalleryProps = {
  items: GalleryFrame[];
};

export function InfiniteGallery({ items }: InfiniteGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const resumeTimeoutRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    const cards = Array.from(scroller.querySelectorAll<HTMLElement>("[data-gallery-card]"));

    if (!cards.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!mostVisible) {
          return;
        }

        const index = Number((mostVisible.target as HTMLElement).dataset.index ?? "0");
        setActiveIndex(index);
      },
      {
        root: scroller,
        threshold: [0.45, 0.6, 0.75],
        rootMargin: "0px -16% 0px -16%",
      },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const pauseTemporarily = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
    }

    resumeTimeoutRef.current = window.setTimeout(() => {
      resumeTimeoutRef.current = null;
    }, 1800);
  };

  return (
    <div className="relative">
      <div className="hidden overflow-hidden lg:block">
        <div
          className={`gallery-marquee-track flex w-max [--gallery-gap:1rem] gap-4 xl:[--gallery-gap:18px] xl:gap-[18px] ${
            prefersReducedMotion ? "" : "gallery-marquee-single"
          }`}
        >
          <div className="flex shrink-0 gap-4 xl:gap-[18px]">
            {items.map((item) => (
              <GalleryCard key={item.eyebrow} item={item} active={false} desktop />
            ))}
          </div>

          <div className="flex shrink-0 gap-4 xl:gap-[18px]" aria-hidden="true">
            {items.map((item) => (
              <GalleryCard
                key={`${item.eyebrow}-duplicate`}
                item={item}
                active={false}
                duplicate
                desktop
              />
            ))}
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onTouchStart={pauseTemporarily}
        onTouchMove={pauseTemporarily}
        onScroll={pauseTemporarily}
        className="scroll-snap-x flex gap-3 overflow-x-auto pb-2 lg:hidden"
      >
        {items.map((item, index) => (
          <GalleryCard
            key={item.eyebrow}
            item={item}
            active={activeIndex === index}
            mobile
            index={index}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0)_100%)] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-[linear-gradient(270deg,#050505_0%,rgba(5,5,5,0)_100%)] lg:block"
      />
    </div>
  );
}

function GalleryCard({
  item,
  active,
  duplicate = false,
  desktop = false,
  mobile = false,
  index,
}: {
  item: GalleryFrame;
  active: boolean;
  duplicate?: boolean;
  desktop?: boolean;
  mobile?: boolean;
  index?: number;
}) {
  const interactive = Boolean(item.href);
  const Wrapper = interactive ? "a" : "div";

  return (
    <Wrapper
      {...(interactive
        ? {
            href: item.href,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": `Abrir galeria ${item.title}${item.highlight ? ` ${item.highlight}` : ""} em nova aba`,
          }
        : {})}
      {...(mobile ? { "data-gallery-card": true, "data-index": index } : {})}
      {...(duplicate ? { "aria-hidden": true, tabIndex: -1 } : {})}
      className={`group relative shrink-0 overflow-hidden border border-white/8 bg-white/[0.03] shadow-[0_18px_50px_rgba(0,0,0,0.24)] ${
        mobile
          ? "scroll-snap-item w-[78vw] max-w-[18rem] min-w-[16rem]"
          : "w-[16.25rem] xl:w-[17.8rem]"
      } ${desktop ? "h-[20rem] xl:h-[22.5rem]" : "h-[22rem] sm:h-[23rem]"} ${
        interactive ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]" : ""
      } rounded-[1rem]`}
    >
      {item.image ? (
        <Image
          src={item.image}
          alt={item.alt ?? `${item.title} ${item.highlight ?? ""}`.trim()}
          fill
          sizes={
            mobile
              ? "(max-width: 640px) 78vw, 18rem"
              : "(max-width: 1536px) 18rem, 17.8rem"
          }
          className={`object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobile
              ? active
                ? "grayscale-0 scale-[1.02]"
                : "grayscale brightness-[0.9]"
              : "grayscale brightness-[0.9] group-hover:grayscale-0 group-hover:scale-[1.03] group-focus-visible:grayscale-0 group-focus-visible:scale-[1.03]"
          }`}
        />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)),radial-gradient(circle_at_top,rgba(172,251,1,0.14),transparent_30%),linear-gradient(180deg,rgba(10,10,10,0.56),rgba(10,10,10,0.92))]" />
      )}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.18)_34%,rgba(0,0,0,0.58)_72%,rgba(0,0,0,0.88)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.24)_0%,rgba(0,0,0,0.02)_28%,rgba(0,0,0,0.3)_100%)]" />

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-7 bg-[linear-gradient(90deg,var(--pace-neon),rgba(172,251,1,0))]" />
          <p className="font-heading text-[0.64rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
            {item.eyebrow}
          </p>
        </div>

        <div className="max-w-[14rem]">
          <p className="font-heading text-[1.02rem] uppercase leading-[0.98] tracking-[0.05em] text-white sm:text-[1.08rem]">
            <span className="block">{item.title}</span>
            {item.highlight ? (
              <span className="mt-1 block text-[var(--pace-neon)]">{item.highlight}</span>
            ) : null}
          </p>
          <p className="font-body mt-3 line-clamp-3 text-[0.88rem] leading-6 text-white/78">
            {item.subtitle}
          </p>
        </div>

        {interactive ? (
          <div className="mt-4 flex justify-end">
            <ArrowUpRight className="h-4 w-4 text-[var(--pace-neon)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transform-none" />
          </div>
        ) : null}
      </div>
    </Wrapper>
  );
}
