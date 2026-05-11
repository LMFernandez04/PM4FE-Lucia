'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
}

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/users/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          localStorage.removeItem('token');
          router.push('/login');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-center text-brand-text-light">Cargando...</p>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-center text-brand-text-light">Usuario no encontrado.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Mi Cuenta</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Perfil de {user.name}</h1>
        <p className="mt-4 text-base leading-7 text-brand-text-muted">
          Aquí puedes gestionar tu cuenta: ver tus pedidos, actualizar información, etc.
        </p>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-brand-primary/30 bg-brand-dark-bg p-4">
            <h2 className="text-lg font-semibold text-brand-text-light">Información Personal</h2>
            <p className="mt-2 text-sm text-brand-text-muted">Email: {user.email}</p>
            <p className="mt-1 text-sm text-brand-text-muted">Dirección: {user.address}</p>
            <p className="mt-1 text-sm text-brand-text-muted">Teléfono: {user.phone}</p>
          </div>
        </div>
      </main>
    </div>
  );
}