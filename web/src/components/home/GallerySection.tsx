import { ArrowUpRight } from "lucide-react";

import { galleryItems } from "@/components/home/homeData";
import { InfiniteGallery } from "@/components/home/InfiniteGallery";
import { Reveal } from "@/components/home/Reveal";

type GallerySectionProps = {
  images: string[];
};

export function GallerySection({ images }: GallerySectionProps) {
  const resolvedItems = galleryItems.map((item, index) => ({
    ...item,
    image: images[index] ?? item.image,
  }));

  return (
    <section
      id="galeria"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#060606_48%,#030303_100%)]" />
      <div className="pointer-events-none absolute left-[-8rem] top-[18%] hidden h-52 w-52 rounded-full bg-[rgba(172,251,1,0.06)] blur-3xl sm:block" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal className="max-w-[46rem]">
          <span className="font-heading inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--pace-neon)]">
            07 — Galeria
          </span>

          <h2 className="font-heading mt-5 text-[clamp(2rem,6vw,4.1rem)] uppercase leading-[0.93] tracking-[0.03em] text-white">
            <span className="block">A estética da</span>
            <span className="mt-2 block text-[var(--pace-neon)]">comunidade também corre.</span>
          </h2>

          <p className="font-body mt-5 max-w-[34rem] text-[0.98rem] leading-7 text-white/70 sm:text-[1.02rem]">
            Registros dos treinos, encontros e experiências que constroem a The Pace.
          </p>
        </Reveal>

        <Reveal delay={0.05} direction="scale" className="mt-8 sm:mt-9">
          <InfiniteGallery items={resolvedItems} />
        </Reveal>

        <Reveal className="mt-8 flex sm:mt-9">
          <a
            href="https://thepacerunning.pixieset.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver todas as fotos da The Pace no Pixieset em nova aba"
            className="group inline-flex cursor-pointer items-center gap-2 border-b border-[var(--pace-neon)]/48 pb-1 font-heading text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white transition hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
          >
            Ver todas as fotos
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
