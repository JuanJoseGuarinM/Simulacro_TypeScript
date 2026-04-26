import { redirect } from 'next/navigation';
import AdminAudit from '@/components/admin/AdminAudit';
import AdminSchedules from '@/components/admin/AdminSchedules';
import AdminUsers from '@/components/admin/AdminUsers';
import prisma from '@/lib/db';
import { getCurrentUser } from '@/lib/session';
import type { User } from '@/types/user';

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.role !== 'ADMIN') {
    redirect('/dashboard');
  }

  let users: User[] = [];

  try {
    const foundUsers = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        role: true,
        state: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    users = foundUsers.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }));
  } catch {
    users = [];
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Panel de administrador</h1>
        <p className="mt-2 text-sm text-slate-600">
          Desde aqui puedes gestionar horarios, usuarios y auditoria.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <AdminSchedules />
          </div>
          <AdminUsers initialUsers={users} />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Auditoria</h2>
          <AdminAudit />
        </div>
      </div>
    </section>
  );
}
