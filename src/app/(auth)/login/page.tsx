import LoginForm from '@/components/ui/LoginForm';

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl items-center px-6 py-12">
      <div className="grid w-full gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="rounded-2xl bg-sky-600 p-8 text-white">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-100">
            ClockHub
          </p>
          <h1 className="mt-4 text-4xl font-black">Bienvenida de nuevo</h1>
          <p className="mt-4 text-sm leading-7 text-sky-50">
            Inicia sesion para administrar horarios, usuarios y auditoria desde un panel
            simple.
          </p>
        </div>

        <div className="flex items-center">
          <div className="w-full">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
