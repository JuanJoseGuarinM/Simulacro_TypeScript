import { createAudit } from '@/lib/audit';
import { errorResponse, successResponse } from '@/lib/responses';
import { loginUser } from '@/services/loginUser';

type LoginBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = body.email?.trim() ?? '';
    const password = body.password ?? '';

    if (!email || !password) {
      return errorResponse('Correo y contrasena son obligatorios', 400);
    }

    const session = await loginUser({ email, password });

    const response = successResponse(
      {
        accessToken: session.accessToken,
        user: session.user,
      },
      'Inicio de sesion correcto'
    );

    response.cookies.set('accessToken', session.accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 15,
    });

    response.cookies.set('refreshToken', session.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    await createAudit({
      action: 'LOGIN',
      entity: 'Auth',
      actorEmail: session.user.email,
      details: { email: session.user.email },
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'No se pudo iniciar sesion';
    return errorResponse(message, 401);
  }
}
