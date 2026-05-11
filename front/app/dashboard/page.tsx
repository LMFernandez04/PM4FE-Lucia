'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
  orders: any[];
}

export default function DashboardPage() {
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
        const res = await fetch('http://localhost:3000/users/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          // Token inválido, redirigir a login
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
        <main className="mx-auto max-w-6xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-center text-brand-text-light">Cargando...</p>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-6xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-center text-brand-text-light">Usuario no encontrado.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-6xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Dashboard de Usuario</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Panel de {user.name}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-brand-text-muted">
          Bienvenido a tu dashboard. Aquí puedes ver tu información y gestionar tus pedidos.
        </p>

        <section className="mt-10 space-y-6">
          <div className="rounded-3xl border border-brand-primary/30 bg-brand-dark-bg p-6">
            <h2 className="text-xl font-semibold text-brand-text-light">Mis pedidos</h2>
            {user.orders.length === 0 ? (
              <p className="mt-3 text-sm leading-6 text-brand-text-muted">
                Aún no has realizado ninguna compra. ¡Empieza explorando nuestros productos!
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {user.orders.map((order: any) => (
                  <div key={order.id} className="rounded-xl border border-brand-secondary/30 bg-brand-card p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-brand-text-light">Pedido #{order.id}</h3>
                      <span className="text-sm text-brand-secondary">Estado: {order.status}</span>
                    </div>
                    <p className="text-sm text-brand-text-muted mb-3">Fecha: {new Date(order.date).toLocaleDateString()}</p>
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-brand-text-light">Productos:</h4>
                      {order.products.map((product: any) => (
                        <div key={product.id} className="flex justify-between text-sm">
                          <span>{product.name}</span>
                          <span>${product.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-brand-primary/20">
                      <p className="text-sm font-medium text-brand-cta">Total: ${order.products.reduce((sum: number, p: any) => sum + p.price, 0)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="rounded-3xl border border-brand-secondary/30 bg-brand-dark-bg p-6">
            <h2 className="text-xl font-semibold text-brand-text-light">Mi perfil</h2>
            <div className="mt-3 space-y-2 text-sm">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Dirección:</strong> {user.address}</p>
              <p><strong>Teléfono:</strong> {user.phone}</p>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-secondary">
            Volver al Home
          </Link>
        </div>
      </main>
    </div>
  );
}
