import RegisterForm from '@/components/ui/RegisterForm';

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl items-center px-6 py-12">
      <div className="grid w-full gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="rounded-2xl bg-slate-900 p-8 text-white">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-200">
            ClockHub
          </p>
          <h1 className="mt-4 text-4xl font-black">Crea tu cuenta</h1>
          <p className="mt-4 text-sm leading-7 text-slate-200">
            Empieza a organizar horarios y usuarios desde una sola plataforma interna.
          </p>
        </div>

        <div className="flex items-center">
          <div className="w-full">
            <RegisterForm />
          </div>
        </div>
      </div>
    </main>
  );
}
