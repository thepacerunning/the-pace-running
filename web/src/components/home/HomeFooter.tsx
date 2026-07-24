import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { socialLinks } from "@/components/home/homeData";
import { Reveal } from "@/components/home/Reveal";

export function HomeFooter() {
  const navigationLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#manifesto", label: "Manifesto" },
    { href: "#sobre", label: "Sobre" },
    { href: "#beneficios", label: "Benefícios" },
    { href: "#experiencias", label: "Experiências" },
    { href: "#planos", label: "Planos" },
    { href: "#galeria", label: "Galeria" },
    { href: "#faq", label: "FAQ" },
    { href: "#contato", label: "Contato" },
    { href: "/nossos-links", label: "Nossos links" },
  ];

  const channelLinks = [
    ...socialLinks,
    {
      label: "Pixieset",
      href: "https://thepacerunning.pixieset.com/",
      icon: ArrowUpRight,
    },
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-8 px-4 pb-24 pt-14 sm:mt-10 sm:px-6 sm:pb-28 sm:pt-16 lg:mt-15 lg:px-8 lg:pb-20 lg:pt-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgba(172,251,1,0),rgba(172,251,1,0.42),rgba(172,251,1,0))]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(172,251,1,0.04),rgba(5,5,5,0))]" />

      <div className="mx-auto max-w-7xl">
        <Reveal className="relative overflow-hidden pb-8 pt-2 sm:pb-10">
          <div className="pointer-events-none absolute right-0 top-3 hidden w-[9rem] items-center justify-end lg:flex">
            <div className="relative h-4 w-full">
              <span className="absolute left-0 top-1/2 h-px w-[34%] -translate-y-1/2 bg-white/10" />
              <span className="absolute left-[38%] top-1/2 h-px w-[28%] -translate-y-1/2 bg-[var(--pace-neon)]/65" />
              <span className="absolute right-0 top-1/2 h-px w-[26%] -translate-y-1/2 bg-white/14" />
              <span className="absolute left-[34%] top-[0.2rem] h-2.5 w-px bg-white/12" />
              <span className="absolute left-[67%] top-[0.05rem] h-3 w-px bg-[var(--pace-neon)]/48" />
            </div>
          </div>
          <div className="pointer-events-none absolute left-1/2 top-[42%] h-20 w-[70%] -translate-x-1/2 bg-[linear-gradient(90deg,rgba(172,251,1,0),rgba(172,251,1,0.24),rgba(172,251,1,0))]" />

          <div className="relative mx-auto w-full max-w-[72rem]">
            <div className="relative aspect-square w-full max-w-[15rem] sm:max-w-[17.5rem] lg:max-w-[24rem]">
              <Image
                src="/the-pace-logo-footer.png"
                alt="The Pace Running Club"
                fill
                priority={false}
                sizes="(max-width: 640px) 15rem, (max-width: 1024px) 17.5rem, 24rem"
                className="object-contain object-left"
              />
            </div>
          </div>

          <p className="font-heading relative mt-4 text-[0.72rem] uppercase tracking-[0.24em] text-[var(--pace-neon)] sm:text-[0.76rem]">
            Running Club • Colatina — ES
          </p>
        </Reveal>

        <div className="border-t border-white/10 pt-7 sm:pt-8">
          <Reveal className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr_0.8fr] lg:gap-12">
            <div className="max-w-[22rem]">
              <p className="font-heading text-[0.72rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                The Pace Running Club
              </p>
              <p className="font-body mt-3 text-[0.96rem] leading-7 text-white/68">
                Corrida, encontros e experiências que conectam pessoas dentro e fora do pace.
              </p>
              <p className="font-heading mt-4 text-[0.72rem] uppercase tracking-[0.22em] text-white/48">
                Colatina — Espírito Santo
              </p>
            </div>

            <div>
              <p className="font-heading text-[0.72rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                Navegação
              </p>
              <div className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {navigationLinks.map((item, index) => (
                  <Link
                    key={`${item.href}-${item.label}`}
                    href={item.href}
                    className="group inline-flex min-h-10 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  >
                    <span className="font-heading text-[0.66rem] uppercase tracking-[0.2em] text-[var(--pace-neon)]/72 transition-colors group-hover:text-[var(--pace-neon)] group-focus-visible:text-[var(--pace-neon)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-[0.86rem] uppercase tracking-[0.12em] text-white/78 transition-colors group-hover:text-white group-focus-visible:text-white">
                      {item.label}
                    </span>
                    <span className="font-heading text-[0.86rem] text-[var(--pace-neon)] transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="font-heading text-[0.72rem] uppercase tracking-[0.22em] text-[var(--pace-neon)]">
                Acompanhe
              </p>
              <div className="mt-4 grid gap-2">
                {channelLinks.map((item) => {
                  const external = item.href.startsWith("http");

                  if (!external) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="group inline-flex min-h-10 items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                      >
                        <span className="font-heading text-[0.86rem] uppercase tracking-[0.12em] text-white/78 transition-colors group-hover:text-white group-focus-visible:text-white">
                          {item.label}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--pace-neon)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5" />
                      </Link>
                    );
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${item.label} em nova aba`}
                      className="group inline-flex min-h-10 items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                    >
                      <span className="font-heading text-[0.86rem] uppercase tracking-[0.12em] text-white/78 transition-colors group-hover:text-white group-focus-visible:text-white">
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--pace-neon)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 border-t border-white/10 pt-4 sm:mt-10 sm:pt-5">
          <div className="flex flex-col gap-3 text-left sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-heading text-[0.68rem] uppercase tracking-[0.2em] text-white/42">
              © {year} The Pace Running. Todos os direitos reservados.
            </p>
            <p className="font-heading text-[0.68rem] uppercase tracking-[0.2em] text-white/42">
              Colatina — ES
            </p>
            <Link
              href="#inicio"
              aria-label="Voltar ao topo da página"
              className="group inline-flex min-h-10 items-center gap-2 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              <span className="font-heading text-[0.72rem] uppercase tracking-[0.22em] text-white/72 transition-colors group-hover:text-white group-focus-visible:text-white">
                Voltar ao topo
              </span>
              <span className="font-heading text-[0.9rem] text-[var(--pace-neon)] transition-transform duration-200 group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5">
                ↑
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
