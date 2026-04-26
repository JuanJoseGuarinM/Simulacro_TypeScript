import { createAudit } from '@/lib/audit';
import { errorResponse, successResponse } from '@/lib/responses';
import { registerUser } from '@/services/registerUser';

type RegisterBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterBody;
    const email = body.email?.trim() ?? '';
    const password = body.password ?? '';

    if (!email || !password) {
      return errorResponse('Correo y contrasena son obligatorios', 400);
    }

    if (password.length < 6) {
      return errorResponse('La contrasena debe tener al menos 6 caracteres', 400);
    }

    const user = await registerUser({ email, password });

    await createAudit({
      action: 'REGISTER',
      entity: 'User',
      entityId: user.id,
      actorEmail: user.email,
      details: { email: user.email, role: user.role },
    });

    return successResponse(
      {
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          state: user.state,
        },
      },
      'Usuario registrado correctamente',
      201
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'No se pudo registrar el usuario';
    const status = message.includes('existe') ? 409 : 500;
    return errorResponse(message, status);
  }
}
