import prisma from '@/lib/db';
import { compareHashed } from '@/lib/hash';
import { generateAccessToken, generateRefreshToken } from '@/lib/jwt';
import type { LoginValues, SessionUser } from '@/types/auth';

export async function loginUser(values: LoginValues) {
  const foundUser = await prisma.user.findUnique({
    where: { email: values.email },
  });

  if (!foundUser) {
    throw new Error('Usuario no encontrado');
  }

  if (foundUser.state !== 'ACTIVE') {
    throw new Error('Usuario inactivo o suspendido');
  }

  const isPasswordValid = await compareHashed(values.password, foundUser.password);

  if (!isPasswordValid) {
    throw new Error('Contrasena incorrecta');
  }

  const sessionUser: SessionUser = {
    id: foundUser.id,
    email: foundUser.email,
    role: foundUser.role,
    state: foundUser.state,
  };

  return {
    accessToken: await generateAccessToken(sessionUser),
    refreshToken: await generateRefreshToken(sessionUser),
    user: sessionUser,
  };
}
