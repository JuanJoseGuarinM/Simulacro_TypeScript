import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[radial-gradient(circle_at_top,_#e0f2fe,_#f8fafc_55%)]">
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-medium text-sky-700">
            Plataforma interna para equipos pequenos
          </p>
          <h1 className="text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
            Organiza horarios, usuarios y auditoria en un solo lugar.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            ClockHub centraliza la gestion de turnos con roles, autenticacion segura y
            un panel sencillo de usar.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-500"
            >
              Crear cuenta
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Iniciar sesion
            </Link>
          </div>
        </div>

        <div className="grid flex-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Horarios</h2>
            <p className="mt-2 text-sm text-slate-600">
              Crea y edita horarios con validacion de conflictos.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Roles</h2>
            <p className="mt-2 text-sm text-slate-600">
              Admin, manager y employee con permisos claros.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Auditoria</h2>
            <p className="mt-2 text-sm text-slate-600">
              Registra cambios importantes para llevar trazabilidad.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Seguridad</h2>
            <p className="mt-2 text-sm text-slate-600">
              JWT, refresh token y rutas protegidas en el servidor.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
