import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // 1. Obtener la cookie del token para verificar si hay sesión activa
  const token = request.cookies.get('access_token_emes')?.value;
  
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    // 2. Si no tiene token -> Redirigir a login
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
