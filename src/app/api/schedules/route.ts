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

export async function GET(request: Request) {
  const user = await getActiveAuth(request);

  if (!user) {
    return errorResponse('No autenticado', 401);
  }

  const where: Prisma.ScheduleWhereInput =
    user.role === 'EMPLOYEE'
      ? { userId: user.id, isDeleted: false }
      : { isDeleted: false };

  const schedules = await prisma.schedule.findMany({
    where,
    orderBy: { start: 'asc' },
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

  return successResponse({ schedules }, 'Horarios cargados correctamente');
}

export async function POST(request: Request) {
  const actor = await getActiveAuth(request);

  if (!actor) {
    return errorResponse('No autenticado', 401);
  }

  if (!canManageSchedules(actor.role)) {
    return errorResponse('No autorizado para crear horarios', 403);
  }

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

    const foundUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!foundUser) {
      return errorResponse('El usuario seleccionado no existe', 404);
    }

    const conflict = await hasConflict(userId, startDate, endDate);

    if (conflict) {
      return errorResponse('Ese usuario ya tiene un horario en ese rango', 409);
    }

    const schedule = await prisma.schedule.create({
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
      action: 'CREATE',
      entity: 'Schedule',
      entityId: schedule.id,
      actorEmail: actor.email,
      details: { userId, start, end },
    });

    return successResponse({ schedule }, 'Horario creado correctamente', 201);
  } catch {
    return errorResponse('No se pudo crear el horario', 500);
  }
}
