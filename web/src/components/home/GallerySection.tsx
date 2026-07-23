import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { galleryItems } from "@/components/home/homeData";
import { InfiniteGallery } from "@/components/home/InfiniteGallery";
import { SectionHeader } from "@/components/home/SectionHeader";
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
    <section id="galeria" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          badge="Galeria"
          title="A estética da comunidade também corre."
          description="Registros dos treinos, encontros e experiências que constroem a The Pace."
        />

        <Reveal delay={0.05} direction="scale" className="mt-8">
          <InfiniteGallery items={resolvedItems} />
        </Reveal>

        <Reveal className="mt-8 flex">
          <Link
            href="https://thepacerunning.pixieset.com/"
            target="_blank"
            rel="noreferrer"
            className="font-heading inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold uppercase tracking-[0.04em] text-white transition hover:border-[var(--pace-neon)]/35 hover:text-[var(--pace-neon)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)]"
          >
            Ver fotos dos eventos
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
