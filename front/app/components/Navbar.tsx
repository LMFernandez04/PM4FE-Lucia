'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    router.push('/');
  };

  return (
    <nav className="border-b border-brand-primary/30 bg-brand-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-xl font-semibold text-brand-cta">
          Mi Tienda
        </Link>
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-brand-text-muted">
          <Link href="/" className="transition hover:text-brand-secondary">
            Landing
          </Link>
          <Link href="/home" className="transition hover:text-brand-secondary">
            Home
          </Link>
          <Link href="/dashboard" className="transition hover:text-brand-secondary">
            Dashboard
          </Link>
          <Link href="/cart" className="transition hover:text-brand-secondary">
            Carrito
          </Link>
          {isLoggedIn ? (
            <>
              <Link href="/account" className="transition hover:text-brand-secondary">
                Mi Account
              </Link>
              <button
                onClick={handleLogout}
                className="transition hover:text-brand-secondary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="transition hover:text-brand-secondary">
                Login
              </Link>
              <Link href="/register" className="transition hover:text-brand-secondary">
                Registro
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
