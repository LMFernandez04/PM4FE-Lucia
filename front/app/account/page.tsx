export default function AccountPage() {
  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Mi Cuenta</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Perfil de Usuario</h1>
        <p className="mt-4 text-base leading-7 text-brand-text-muted">
          Aquí puedes gestionar tu cuenta: ver tus pedidos, actualizar información, etc.
        </p>
        {/* Aquí se pueden agregar más funcionalidades en el futuro */}
      </main>
    </div>
  );
}