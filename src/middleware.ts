import { NextRequest, NextResponse } from "next/server";

export const locales = ["ja", "en"] as const;
export const defaultLocale = "ja";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect to default locale
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Match all paths except Next.js internals and static files
    "/((?!_next|api|favicon.ico|.*\\..*).*)",
  ],
};
