'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string; confirmPassword?: string } = {};
    if (!email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'El email no es válido';
    }
    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirmar contraseña es requerido';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('http://localhost:3001/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        setMessage('Registro exitoso. Redirigiendo al login...');
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } else {
        const errorData = await res.json();
        setMessage(errorData.message || 'Error en el registro');
      }
    } catch (error) {
      setMessage('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-brand-text-light">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full rounded-md border border-brand-primary/30 bg-brand-dark-bg px-3 py-2 text-brand-text-light placeholder-brand-text-muted focus:border-brand-secondary focus:outline-none focus:ring-1 focus:ring-brand-secondary"
          placeholder="tu@email.com"
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-brand-text-light">
          Contraseña
        </label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 block w-full rounded-md border border-brand-primary/30 bg-brand-dark-bg px-3 py-2 text-brand-text-light placeholder-brand-text-muted focus:border-brand-secondary focus:outline-none focus:ring-1 focus:ring-brand-secondary"
          placeholder="Tu contraseña"
        />
        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
      </div>
      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-brand-text-light">
          Confirmar Contraseña
        </label>
        <input
          type="password"
          id="confirmPassword"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="mt-1 block w-full rounded-md border border-brand-primary/30 bg-brand-dark-bg px-3 py-2 text-brand-text-light placeholder-brand-text-muted focus:border-brand-secondary focus:outline-none focus:ring-1 focus:ring-brand-secondary"
          placeholder="Confirma tu contraseña"
        />
        {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-brand-primary px-4 py-2 text-brand-text-light hover:bg-brand-cta focus:outline-none focus:ring-2 focus:ring-brand-secondary disabled:opacity-50"
      >
        {loading ? 'Registrando...' : 'Registrarse'}
      </button>
      {message && (
        <p className={`text-center text-sm ${message.includes('exitoso') ? 'text-green-500' : 'text-red-500'}`}>
          {message}
        </p>
      )}
    </form>
  );
}