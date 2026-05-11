'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setIsLoggedIn(true);

    // Cargar carrito desde localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, [router]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-6xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-center text-brand-text-light">Redirigiendo al login...</p>
        </main>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setLoading(true);
    setMessage('');

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const productsToSend = cart.flatMap(item => Array(item.quantity).fill(item.id));

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ products: productsToSend }),
      });

      if (res.ok) {
        localStorage.removeItem('cart');
        setCart([]);
        setMessage('Compra realizada exitosamente. Redirigiendo al dashboard...');
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        const errorData = await res.json();
        setMessage(errorData.message || 'Error al procesar la compra');
      }
    } catch (error) {
      setMessage('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-6xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Carrito de Compras</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Tu carrito</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-brand-text-muted">
          Aquí se mostrará la selección de productos antes de finalizar la compra.
        </p>

        <section className="mt-10 space-y-4">
          {cart.length === 0 ? (
            <p className="text-center text-brand-text-muted">Tu carrito está vacío.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="rounded-3xl border border-brand-primary/30 bg-brand-dark-bg p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-brand-text-light">{item.name}</p>
                    <p className="mt-1 text-sm text-brand-text-muted">Cantidad: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-brand-cta">${item.price * item.quantity}</span>
                </div>
              </div>
            ))
          )}
        </section>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-brand-text-muted">Total estimado</p>
            <p className="text-2xl font-semibold text-brand-cta">${total}</p>
          </div>
          <div className="flex gap-4">
            {cart.length > 0 && (
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="inline-flex items-center justify-center rounded-full bg-brand-secondary px-5 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-primary disabled:opacity-50"
              >
                {loading ? 'Procesando...' : 'Finalizar Compra'}
              </button>
            )}
            <Link href="/home" className="inline-flex items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-secondary">
              Volver al Home
            </Link>
          </div>
        </div>
        {message && (
          <p className={`mt-4 text-center text-sm ${message.includes('exitosamente') ? 'text-green-500' : 'text-red-500'}`}>
            {message}
          </p>
        )}
      </main>
    </div>
  );
}
