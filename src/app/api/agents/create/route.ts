import type { Prisma } from '@prisma/client';
import prisma from '@/lib/db';
import { getActiveAuth } from '@/lib/auth-guard';
import { errorResponse, successResponse } from '@/lib/responses';

type AgentBody = {
  name?: string;
  description?: string;
  type?: string;
  config?: Prisma.InputJsonValue;
};

export async function POST(request: Request) {
  const user = await getActiveAuth(request);

  if (!user) {
    return errorResponse('No autenticado', 401);
  }

  try {
    const body = (await request.json()) as AgentBody;
    const name = body.name?.trim() ?? '';
    const description = body.description?.trim() ?? '';
    const type = body.type?.trim() ?? '';
    const config: Prisma.InputJsonValue = body.config ?? {};

    if (!name || !description || !type) {
      return errorResponse('Faltan campos obligatorios', 400);
    }

    const agent = await prisma.agent.create({
      data: {
        name,
        description,
        type,
        config,
        isPublic: true,
        userId: user.id,
      },
    });

    return successResponse({ agent }, 'Agente creado correctamente', 201);
  } catch {
    return errorResponse('No se pudo crear el agente', 500);
  }
}
