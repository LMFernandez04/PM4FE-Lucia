'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { CardProps } from "../interfaces/product";

export default function Card({ product }: CardProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const addToCart = () => {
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

  return (
    <article className="rounded-xl border border-brand-primary/40 bg-brand-card p-5 shadow-lg shadow-brand-primary/10 transition hover:-translate-y-1 hover:border-brand-secondary/60 hover:shadow-brand-secondary/20">
      <div className="mb-4 h-48 overflow-hidden rounded-xl bg-brand-dark-bg">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition hover:scale-105"
        />
      </div>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-brand-text-muted">
          <span className="rounded-full bg-brand-primary/20 px-3 py-1 font-medium text-brand-secondary">
            {product.category.name}
          </span>
          <span className="font-semibold text-brand-cta">${product.price}</span>
        </div>
        <h2 className="text-xl font-semibold text-brand-text-light">{product.name}</h2>
        <p className="text-sm leading-6 text-brand-text-muted">{product.description}</p>
        <div className="flex items-center justify-between text-sm text-brand-text-muted">
          <span>Stock: {product.stock}</span>
          <div className="flex gap-2">
            <Link href={`/product/${product.id}`} className="rounded-full bg-brand-primary px-4 py-2 font-medium text-brand-text-light transition hover:bg-brand-secondary">
              Ver detalle
            </Link>
            {isLoggedIn && (
              <button
                onClick={addToCart}
                className="rounded-full bg-brand-secondary px-4 py-2 font-medium text-brand-text-light transition hover:bg-brand-primary"
              >
                Agregar al carrito
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
