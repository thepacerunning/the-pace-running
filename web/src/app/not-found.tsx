import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <section className="w-full max-w-xl rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-10 text-center backdrop-blur">
        <p className="mb-3 font-[var(--font-display)] text-xs uppercase tracking-[0.32em] text-[var(--muted)]">
          404
        </p>
        <h1 className="mb-4 font-[var(--font-display)] text-3xl uppercase tracking-[0.12em]">
          Pagina nao encontrada
        </h1>
        <p className="mb-8 text-sm leading-6 text-[var(--muted)]">
          O slug informado nao existe, esta inativo ou ainda nao foi publicado.
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-[var(--line)] px-6 py-3 text-xs uppercase tracking-[0.24em] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
        >
          Voltar para inicio
        </Link>
      </section>
    </main>
  );
}
