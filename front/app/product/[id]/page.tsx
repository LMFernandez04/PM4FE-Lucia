'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { IProduct } from "../../interfaces/product";

interface ProductDetailPageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:3000/products/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [params.id]);

  const addToCart = () => {
    if (!product) return;
    const storedCart = localStorage.getItem('cart');
    const cart = storedCart ? JSON.parse(storedCart) : [];

    const existingItem = cart.find((item: any) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Producto agregado al carrito');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Detalle de Producto</p>
          <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Cargando...</h1>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Detalle de Producto</p>
          <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">Producto no encontrado</h1>
          <Link href="/home" className="mt-4 inline-block text-brand-secondary">Volver al Home</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
        <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Detalle de Producto</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-text-light">{product.name}</h1>
        <p className="mt-4 text-base leading-7 text-brand-text-muted">
          {product.description}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-brand-primary/30 bg-brand-dark-bg p-6">
            <img src={product.image} alt={product.name} className="mb-6 h-72 w-full rounded-3xl object-cover" />
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-brand-text-light">{product.name}</h2>
              <p className="text-sm text-brand-secondary">Categoría: {product.category.name}</p>
              <p className="text-base leading-7 text-brand-text-muted">{product.description}</p>
            </div>
          </div>
          <aside className="space-y-6 rounded-3xl border border-brand-primary/30 bg-brand-dark-bg p-6">
            <div className="space-y-3 rounded-3xl border border-brand-secondary/30 bg-brand-card p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Precio</p>
              <p className="text-3xl font-semibold text-brand-cta">$ {product.price.toLocaleString()}</p>
            </div>
            <div className="space-y-3 rounded-3xl border border-brand-primary/30 bg-brand-card p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-brand-primary">Estado</p>
              <p className="text-base text-brand-text-light">{product.stock > 0 ? 'En stock' : 'Sin stock'}</p>
            </div>
            {isLoggedIn && (
              <button
                onClick={addToCart}
                className="w-full rounded-full bg-brand-secondary px-5 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-primary"
              >
                Agregar al carrito
              </button>
            )}
            <Link href="/home" className="inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-text-light transition hover:bg-brand-secondary">
              Volver al Home
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
