import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-dark-bg">
      <div className="w-full max-w-md rounded-lg bg-brand-card p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-brand-text-light">
          Registrarse
        </h1>
        <RegisterForm />
      </div>
    </div>
  );
}