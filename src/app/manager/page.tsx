import { redirect } from 'next/navigation';
import AdminAudit from '@/components/admin/AdminAudit';
import AdminSchedules from '@/components/admin/AdminSchedules';
import { getCurrentUser } from '@/lib/session';

export default async function ManagerPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.role !== 'MANAGER') {
    redirect('/dashboard');
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Panel de manager</h1>
        <p className="mt-2 text-sm text-slate-600">
          Aqui puedes gestionar horarios y revisar la auditoria.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <AdminSchedules />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Auditoria</h2>
          <AdminAudit />
        </div>
      </div>
    </section>
  );
}
