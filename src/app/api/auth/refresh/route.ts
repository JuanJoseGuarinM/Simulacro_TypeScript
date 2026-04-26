import { cookies } from 'next/headers';
import prisma from '@/lib/db';
import { generateAccessToken, generateRefreshToken, validateRefreshToken } from '@/lib/jwt';
import { errorResponse, successResponse } from '@/lib/responses';

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refreshToken')?.value;

  if (!refreshToken) {
    return errorResponse('No hay refresh token', 401);
  }

  const user = await validateRefreshToken(refreshToken);

  if (!user) {
    return errorResponse('Refresh token invalido o expirado', 403);
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true,
      email: true,
      role: true,
      state: true,
    },
  });

  if (!dbUser || dbUser.state !== 'ACTIVE') {
    const response = errorResponse('Sesion no valida para este usuario', 403);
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
    return response;
  }

  const accessToken = await generateAccessToken(dbUser);
  const nextRefreshToken = await generateRefreshToken(dbUser);

  const response = successResponse(
    {
      accessToken,
      user: dbUser,
    },
    'Token actualizado correctamente'
  );

  response.cookies.set('accessToken', accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 15,
  });

  response.cookies.set('refreshToken', nextRefreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
