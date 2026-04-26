'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const result = await register({ email, password });

    setLoading(false);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setMessage(result.message);
    setTimeout(() => {
      router.push('/login');
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Crea tu cuenta</h2>
        <p className="mt-1 text-sm text-slate-600">
          Registrate para acceder a ClockHub.
        </p>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">Correo</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="ejemplo@correo.com"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500"
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-medium text-slate-700">Contrasena</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Minimo 6 caracteres"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500"
        />
      </label>

      {error ? (
        <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      ) : null}

      {message ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-sky-600 px-4 py-3 font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
      >
        {loading ? 'Registrando...' : 'Crear cuenta'}
      </button>

      <p className="text-sm text-slate-600">
        Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-sky-600 hover:text-sky-500">
          Inicia sesion aqui
        </Link>
      </p>
    </form>
  );
}
