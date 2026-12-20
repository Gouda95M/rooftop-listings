import { NextResponse, type NextRequest } from 'next/server';
import { LANGUAGE_COOKIE, isLanguage } from '@/lib/locale';

export function middleware(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get('lang');
  if (!isLanguage(requested)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.searchParams.delete('lang');

  const response = NextResponse.redirect(url);
  response.cookies.set(LANGUAGE_COOKIE, requested, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|images|favicon.ico).*)'],
};
