import { cookies } from 'next/headers';
import { validateRefreshToken } from './jwt';

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refreshToken')?.value;

  if (!refreshToken) {
    return null;
  }

  return validateRefreshToken(refreshToken);
}
