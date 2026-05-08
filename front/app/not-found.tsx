import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-10 text-center shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">404</p>
        <h1 className="mt-6 text-4xl font-semibold text-brand-text-light">Página no encontrada</h1>
        <p className="mt-4 text-base leading-7 text-brand-text-muted">
          La página que buscas no existe. Verifica la URL o vuelve al inicio.
        </p>
        <Link href="/" className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-secondary">
          Volver a Landing
        </Link>
      </main>
    </div>
  );
}
