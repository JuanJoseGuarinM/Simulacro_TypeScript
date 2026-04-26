import type { Prisma } from '@prisma/client';
import prisma from '@/lib/db';
import { getActiveAuth } from '@/lib/auth-guard';
import { createAudit } from '@/lib/audit';
import { canManageSchedules } from '@/lib/permissions';
import { errorResponse, successResponse } from '@/lib/responses';

type ScheduleBody = {
  userId?: string;
  start?: string;
  end?: string;
};

async function hasConflict(
  userId: string,
  start: Date,
  end: Date,
  scheduleIdToExclude?: string
) {
  const where: Prisma.ScheduleWhereInput = {
    userId,
    isDeleted: false,
    AND: [
      { start: { lt: end } },
      { end: { gt: start } },
    ],
  };

  if (scheduleIdToExclude) {
    where.id = { not: scheduleIdToExclude };
  }

  const conflict = await prisma.schedule.findFirst({ where });
  return Boolean(conflict);
}

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getActiveAuth(request);

  if (!user) {
    return errorResponse('No autenticado', 401);
  }

  const { id } = await context.params;

  const schedule = await prisma.schedule.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true,
          state: true,
          createdAt: true,
          updatedAt: true,
        },
      },
    },
  });

  if (!schedule || schedule.isDeleted) {
    return errorResponse('Horario no encontrado', 404);
  }

  if (user.role === 'EMPLOYEE' && schedule.userId !== user.id) {
    return errorResponse('No autorizado', 403);
  }

  return successResponse({ schedule }, 'Horario cargado correctamente');
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const actor = await getActiveAuth(request);

  if (!actor) {
    return errorResponse('No autenticado', 401);
  }

  if (!canManageSchedules(actor.role)) {
    return errorResponse('No autorizado para editar horarios', 403);
  }

  const { id } = await context.params;

  try {
    const body = (await request.json()) as ScheduleBody;
    const userId = body.userId ?? '';
    const start = body.start ?? '';
    const end = body.end ?? '';

    if (!userId || !start || !end) {
      return errorResponse('Todos los campos son obligatorios', 400);
    }

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      return errorResponse('Las fechas no son validas', 400);
    }

    if (startDate >= endDate) {
      return errorResponse('La fecha de inicio debe ser menor que la fecha de fin', 400);
    }

    const existingSchedule = await prisma.schedule.findUnique({
      where: { id },
    });

    if (!existingSchedule || existingSchedule.isDeleted) {
      return errorResponse('Horario no encontrado', 404);
    }

    const conflict = await hasConflict(userId, startDate, endDate, id);

    if (conflict) {
      return errorResponse('Ese usuario ya tiene un horario en ese rango', 409);
    }

    const schedule = await prisma.schedule.update({
      where: { id },
      data: {
        userId,
        start: startDate,
        end: endDate,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            state: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    await createAudit({
      action: 'UPDATE',
      entity: 'Schedule',
      entityId: schedule.id,
      actorEmail: actor.email,
      details: { userId, start, end },
    });

    return successResponse({ schedule }, 'Horario actualizado correctamente');
  } catch {
    return errorResponse('No se pudo actualizar el horario', 500);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const actor = await getActiveAuth(request);

  if (!actor) {
    return errorResponse('No autenticado', 401);
  }

  if (!canManageSchedules(actor.role)) {
    return errorResponse('No autorizado para eliminar horarios', 403);
  }

  const { id } = await context.params;

  try {
    const existingSchedule = await prisma.schedule.findUnique({
      where: { id },
    });

    if (!existingSchedule || existingSchedule.isDeleted) {
      return errorResponse('Horario no encontrado', 404);
    }

    await prisma.schedule.update({
      where: { id },
      data: { isDeleted: true },
    });

    await createAudit({
      action: 'DELETE',
      entity: 'Schedule',
      entityId: id,
      actorEmail: actor.email,
      details: { deleted: true },
    });

    return successResponse({}, 'Horario cancelado correctamente');
  } catch {
    return errorResponse('No se pudo eliminar el horario', 500);
  }
}
