import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-16 text-brand-text-light">
      <main className="mx-auto max-w-5xl rounded-3xl border border-brand-primary/30 bg-brand-card p-10 shadow-2xl shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Landing</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-brand-text-light">
          Bienvenido a la tienda de práctica
        </h1>
        <p className="mt-6 text-lg leading-8 text-brand-text-muted">
          En este proyecto aprenderás a trabajar con rutas en Next.js y una estructura de layout
          que incluye navegación y pie de página.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/home"
            className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-secondary"
          >
            Ir a Home
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full border border-brand-secondary/50 bg-brand-dark-bg px-6 py-3 text-sm font-semibold text-brand-secondary transition hover:border-brand-secondary hover:bg-brand-secondary/10"
          >
            Ver Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
