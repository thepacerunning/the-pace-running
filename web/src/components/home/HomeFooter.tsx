import Image from "next/image";
import Link from "next/link";

import { footerLinks, socialLinks } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function HomeFooter() {
  return (
    <footer className="px-4 py-8 sm:px-6 lg:px-8 lg:pb-12">
      <Reveal className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/10 bg-black/32 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr_0.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10 bg-black/70">
              <Image
                src="/the-pace-mark.png"
                alt="The Pace"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-heading text-sm uppercase tracking-[0.2em] text-white">
                The Pace Running
              </p>
              <p className="font-body text-xs text-white/48">Running club, comunidade e experiências.</p>
            </div>
          </div>
        </div>

        <div>
          <p className="font-heading text-[0.7rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">Links rápidos</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {footerLinks.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className="font-heading rounded-full border border-white/10 px-3 py-2 text-sm uppercase tracking-[0.04em] text-white/66 transition hover:border-[var(--pace-neon)]/25 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="font-heading text-[0.7rem] uppercase tracking-[0.24em] text-[var(--pace-neon)]">Canais</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              const external = item.href.startsWith("http");

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="font-heading inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm uppercase tracking-[0.04em] text-white/66 transition hover:border-[var(--pace-neon)]/25 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="font-heading mx-auto mt-4 max-w-7xl px-1 text-center text-[11px] uppercase tracking-[0.18em] text-white/36 sm:text-left">
        © 2026 The Pace Running. Todos os direitos reservados.
      </div>
    </footer>
  );
}
