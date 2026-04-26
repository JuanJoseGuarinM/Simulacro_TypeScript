import { createAudit } from '@/lib/audit';
import { getAuth } from '@/lib/jwt';
import { successResponse } from '@/lib/responses';

export async function POST(request: Request) {
  const user = await getAuth(request);
  const response = successResponse({}, 'Sesion cerrada correctamente');

  response.cookies.set('accessToken', '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: new Date(0),
  });

  response.cookies.set('refreshToken', '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: new Date(0),
  });

  if (user) {
    await createAudit({
      action: 'LOGOUT',
      entity: 'Auth',
      actorEmail: user.email,
      details: { email: user.email },
    });
  }

  return response;
}
