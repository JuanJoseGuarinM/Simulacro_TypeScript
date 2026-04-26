import { SignJWT, jwtVerify } from 'jose';
import type { SessionUser } from '@/types/auth';

const accessSecret = process.env.JWT_ACCESS_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if (!accessSecret) {
  throw new Error('JWT_ACCESS_SECRET no esta configurado en .env');
}

if (!refreshSecret) {
  throw new Error('JWT_REFRESH_SECRET no esta configurado en .env');
}

const accessKey = new TextEncoder().encode(accessSecret);
const refreshKey = new TextEncoder().encode(refreshSecret);

function isActiveUserPayload(payload: SessionUser | null) {
  return Boolean(payload && payload.state === 'ACTIVE');
}

function getCookieValue(cookieHeader: string | null, name: string) {
  if (!cookieHeader) {
    return null;
  }

  const items = cookieHeader.split(';');

  for (const item of items) {
    const [key, value] = item.trim().split('=');

    if (key === name && value) {
      return value;
    }
  }

  return null;
}

export async function generateAccessToken(user: SessionUser) {
  return new SignJWT(user)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(accessKey);
}

export async function generateRefreshToken(user: SessionUser) {
  return new SignJWT(user)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(refreshKey);
}

export async function validateAccessToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, accessKey);

    return payload as unknown as SessionUser;
  } catch {
    return null;
  }
}

export async function validateRefreshToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, refreshKey);

    return payload as unknown as SessionUser;
  } catch {
    return null;
  }
}

export async function getAuth(request: Request) {
  const authorization = request.headers.get('authorization');

  if (authorization?.startsWith('Bearer ')) {
    const token = authorization.replace('Bearer ', '');
    const user = await validateAccessToken(token);

    if (isActiveUserPayload(user)) {
      return user;
    }
  }

  const accessToken = getCookieValue(request.headers.get('cookie'), 'accessToken');

  if (accessToken) {
    const user = await validateAccessToken(accessToken);

    if (isActiveUserPayload(user)) {
      return user;
    }
  }

  const refreshToken = getCookieValue(request.headers.get('cookie'), 'refreshToken');

  if (!refreshToken) {
    return null;
  }

  const user = await validateRefreshToken(refreshToken);

  if (!isActiveUserPayload(user)) {
    return null;
  }

  return user;
}
