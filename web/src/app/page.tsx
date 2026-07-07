import { LogoLoading } from "@/components/LogoLoading";

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-start justify-center overflow-hidden px-5 pt-[9vh] pb-10 sm:px-6 sm:pt-[11vh] lg:items-center lg:px-8 lg:pt-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_48%)]" />
      <div className="absolute inset-x-0 top-[16%] h-56 bg-[radial-gradient(circle_at_center,rgba(233,111,47,0.12),transparent_68%)] blur-3xl" />
      <section className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-7 text-center sm:gap-8">
        <LogoLoading />
        <div className="space-y-3 sm:space-y-4">
          <p className="font-[var(--font-display)] text-[2.15rem] uppercase tracking-[0.22em] text-[var(--foreground)] sm:text-[3rem]">
            Em breve
          </p>
          <p className="mx-auto max-w-md text-[0.95rem] leading-6 text-[var(--muted)] sm:max-w-xl sm:text-[1.02rem] sm:leading-7">
            Uma nova experiência para corrida, comunidade e conteúdo esta sendo preparada.
          </p>
        </div>
      </section>

      <footer className="pointer-events-none absolute inset-x-0 bottom-5 z-10 px-5 text-center sm:bottom-6 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.24em] text-[var(--muted)] sm:text-xs">
          © 2026 - Todos os direitos reservados The Pace
        </p>
      </footer>
    </main>
  );
}
