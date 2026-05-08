'use client';

import { useState, useEffect } from "react";
import Card from "../components/Card";
import { IProduct } from "../interfaces/product";

export default function HomePage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:3001/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
        <main className="mx-auto max-w-6xl">
          <header className="mb-10 rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Home</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-text-light">
              Cargando productos...
            </h1>
          </header>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark-bg px-6 py-10 text-brand-text-light">
      <main className="mx-auto max-w-6xl">
        <header className="mb-10 rounded-3xl border border-brand-primary/30 bg-brand-card p-8 shadow-lg shadow-brand-primary/10">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-secondary">Home</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-text-light">
            Productos
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-brand-text-muted">
            Listado de productos disponibles.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}
