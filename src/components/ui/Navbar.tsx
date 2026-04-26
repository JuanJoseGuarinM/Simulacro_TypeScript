'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const router = useRouter();
  const { user, logout, loading } = useAuth();

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
          ClockHub
        </Link>

        <div className="flex items-center gap-4 text-sm text-slate-700">
          <Link href="/" className="hover:text-sky-600">
            Inicio
          </Link>

          {loading ? null : user ? (
            <>
              <Link href="/dashboard" className="hover:text-sky-600">
                Dashboard
              </Link>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {user.role}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-sky-600">
                Login
              </Link>
              <Link href="/register" className="hover:text-sky-600">
                Registro
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
