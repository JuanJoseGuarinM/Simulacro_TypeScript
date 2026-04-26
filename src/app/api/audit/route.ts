import prisma from '@/lib/db';
import { canViewAudit } from '@/lib/permissions';
import { getActiveAuth } from '@/lib/auth-guard';
import { errorResponse, successResponse } from '@/lib/responses';

export async function GET(request: Request) {
  const user = await getActiveAuth(request);

  if (!user || !canViewAudit(user.role)) {
    return errorResponse('No autorizado', 403);
  }

  try {
    const logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    return successResponse({ logs }, 'Auditoria cargada correctamente');
  } catch {
    return errorResponse('No se pudo cargar la auditoria', 500);
  }
}
