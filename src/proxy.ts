import { NextRequest, NextResponse } from 'next/server';
import { validateAccessToken, validateRefreshToken } from './lib/jwt';

async function getUserFromRequest(request: NextRequest) {
  const accessToken = request.cookies.get('accessToken')?.value;

  if (accessToken) {
    const accessUser = await validateAccessToken(accessToken);

    if (accessUser?.state === 'ACTIVE') {
      return accessUser;
    }
  }

  const refreshToken = request.cookies.get('refreshToken')?.value;

  if (!refreshToken) {
    return null;
  }

  const refreshUser = await validateRefreshToken(refreshToken);
  return refreshUser?.state === 'ACTIVE' ? refreshUser : null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const user = await getUserFromRequest(request);

  const isProtectedPage =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/manager') ||
    pathname.startsWith('/employee');

  if (isProtectedPage && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (pathname.startsWith('/admin') && user?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (pathname.startsWith('/manager') && user?.role !== 'MANAGER') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (pathname.startsWith('/employee') && user?.role !== 'EMPLOYEE') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/manager/:path*', '/employee/:path*'],
};