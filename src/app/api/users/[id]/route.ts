import prisma from '@/lib/db';
import { hashPassword } from '@/lib/hash';
import { canManageUsers, isRole, isUserState } from '@/lib/permissions';
import { getActiveAuth } from '@/lib/auth-guard';
import { createAudit } from '@/lib/audit';
import { errorResponse, successResponse } from '@/lib/responses';

type UpdateUserBody = {
  email?: string;
  password?: string;
  role?: string;
  state?: string;
};

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const actor = await getActiveAuth(request);

  if (!actor || !canManageUsers(actor.role)) {
    return errorResponse('No autorizado', 403);
  }

  const { id } = await context.params;

  try {
    const body = (await request.json()) as UpdateUserBody;
    const email = body.email?.trim() ?? '';
    const role = body.role ?? 'EMPLOYEE';
    const state = body.state ?? 'ACTIVE';

    if (!email) {
      return errorResponse('El correo es obligatorio', 400);
    }

    if (!isRole(role) || !isUserState(state)) {
      return errorResponse('Rol o estado invalido', 400);
    }

    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      return errorResponse('Usuario no encontrado', 404);
    }

    const data: {
      email: string;
      role: typeof role;
      state: typeof state;
      password?: string;
    } = {
      email,
      role,
      state,
    };

    if (body.password && body.password.trim()) {
      data.password = await hashPassword(body.password);
    }

    const user = await prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        email: true,
        role: true,
        state: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    await createAudit({
      action: 'UPDATE',
      entity: 'User',
      entityId: user.id,
      actorEmail: actor.email,
      details: {
        email: user.email,
        role: { before: existingUser.role, after: user.role },
        state: { before: existingUser.state, after: user.state },
      },
    });

    return successResponse({ user }, 'Usuario actualizado correctamente');
  } catch {
    return errorResponse('No se pudo actualizar el usuario', 500);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const actor = await getActiveAuth(request);

  if (!actor || !canManageUsers(actor.role)) {
    return errorResponse('No autorizado', 403);
  }

  const { id } = await context.params;

  try {
    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      return errorResponse('Usuario no encontrado', 404);
    }

    if (actor.id === id) {
      return errorResponse('No puedes desactivar tu propio usuario', 400);
    }

    await prisma.user.update({
      where: { id },
      data: { state: 'INACTIVE' },
    });

    await createAudit({
      action: 'DELETE',
      entity: 'User',
      entityId: id,
      actorEmail: actor.email,
      details: {
        email: existingUser.email,
        state: { before: existingUser.state, after: 'INACTIVE' },
      },
    });

    return successResponse({}, 'Usuario desactivado correctamente');
  } catch {
    return errorResponse('No se pudo desactivar el usuario', 500);
  }
}
