import { redirect } from 'next/navigation';
import EmployeeSchedules from '@/components/admin/EmployeeSchedules';
import { getCurrentUser } from '@/lib/session';

export default async function EmployeePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.role !== 'EMPLOYEE') {
    redirect('/dashboard');
  }

  return (
    <section className="mx-auto max-w-5xl space-y-6 px-6 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Panel de empleado</h1>
        <p className="mt-2 text-sm text-slate-600">
          Aqui puedes consultar tus horarios asignados.
        </p>
      </div>

      <EmployeeSchedules />
    </section>
  );
}
