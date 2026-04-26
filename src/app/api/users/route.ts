import prisma from '@/lib/db';
import { hashPassword } from '@/lib/hash';
import {
  canManageUsers,
  canViewUsers,
  isRole,
  isUserState,
} from '@/lib/permissions';
import { getActiveAuth } from '@/lib/auth-guard';
import { createAudit } from '@/lib/audit';
import { errorResponse, successResponse } from '@/lib/responses';

type CreateUserBody = {
  email?: string;
  password?: string;
  role?: string;
  state?: string;
};

export async function GET(request: Request) {
  const user = await getActiveAuth(request);

  if (!user || !canViewUsers(user.role)) {
    return errorResponse('No autorizado', 403);
  }

  const users = await prisma.user.findMany({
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

  return successResponse({ users }, 'Usuarios cargados correctamente');
}

export async function POST(request: Request) {
  const actor = await getActiveAuth(request);

  if (!actor || !canManageUsers(actor.role)) {
    return errorResponse('No autorizado', 403);
  }

  try {
    const body = (await request.json()) as CreateUserBody;
    const email = body.email?.trim() ?? '';
    const password = body.password ?? '';
    const role = body.role ?? 'EMPLOYEE';
    const state = body.state ?? 'ACTIVE';

    if (!email || !password) {
      return errorResponse('Correo y contrasena son obligatorios', 400);
    }

    if (!isRole(role) || !isUserState(state)) {
      return errorResponse('Rol o estado invalido', 400);
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return errorResponse('Ya existe un usuario con ese correo', 409);
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
        state,
      },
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
      action: 'CREATE',
      entity: 'User',
      entityId: user.id,
      actorEmail: actor.email,
      details: { email: user.email, role: user.role, state: user.state },
    });

    return successResponse({ user }, 'Usuario creado correctamente', 201);
  } catch {
    return errorResponse('No se pudo crear el usuario', 500);
  }
}
