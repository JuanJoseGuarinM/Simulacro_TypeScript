import prisma from '@/lib/db';
import { getAuth } from '@/lib/jwt';
import type { SessionUser } from '@/types/auth';

export async function getActiveAuth(request: Request): Promise<SessionUser | null> {
  const sessionUser = await getAuth(request);

  if (!sessionUser) {
    return null;
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: {
      id: true,
      email: true,
      role: true,
      state: true,
    },
  });

  if (!dbUser || dbUser.state !== 'ACTIVE') {
    return null;
  }

  return dbUser;
}
