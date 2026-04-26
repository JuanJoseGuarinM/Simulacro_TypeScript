import prisma from '@/lib/db';
import { hashPassword } from '@/lib/hash';
import type { RegisterValues } from '@/types/auth';

export async function registerUser(values: RegisterValues) {
  const existingUser = await prisma.user.findUnique({
    where: { email: values.email },
  });

  if (existingUser) {
    throw new Error('Ya existe un usuario con ese correo');
  }

  const hashedPassword = await hashPassword(values.password);

  return prisma.user.create({
    data: {
      email: values.email,
      password: hashedPassword,
    },
  });
}
