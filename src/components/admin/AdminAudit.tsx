import prisma from '@/lib/db';

export default async function AdminAudit() {
  let logs:
    | Array<{
        id: number;
        action: string;
        entity: string;
        entityId: string | null;
        actorId: string | null;
        createdAt: Date;
      }>
    | null = null;

  try {
    logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        id: true,
        action: true,
        entity: true,
        entityId: true,
        actorId: true,
        createdAt: true,
      },
    });
  } catch {
    logs = null;
  }

  if (!logs) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        No se pudo cargar la auditoria.
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
        No hay registros de auditoria.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <div key={log.id} className="rounded border bg-white p-3 text-sm text-slate-800">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <strong>{log.action}</strong> en <span>{log.entity}</span>
            </div>
            <div>{new Date(log.createdAt).toLocaleString()}</div>
          </div>

          <div className="mt-1">Actor: {log.actorId ?? 'Sin correo'}</div>
          <div className="mt-1">Registro: {log.entityId ?? 'Sin id'}</div>
        </div>
      ))}
    </div>
  );
}
