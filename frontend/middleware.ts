import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_ROUTES = ["/login", "/register"];
const PROTECTED_PREFIXES = [
  "/profile",
  "/jobs",
  "/my-applications",
  "/employer",
];

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function isProtectedRoute(pathname: string): boolean {
  // Allow public access to the All jobs list page (/jobs),
  // but still protect deeper jobs routes like /jobs/[id].
  if (pathname === "/jobs" || pathname === "/jobs/") {
    return false;
  }
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;
  const isLoggedIn = Boolean(accessToken);

  if (isAuthRoute(pathname) && isLoggedIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isProtectedRoute(pathname) && !isLoggedIn) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/profile",
    "/profile/:path*",
    "/jobs",
    "/jobs/:path*",
    "/my-applications",
    "/my-applications/:path*",
    "/employer",
    "/employer/:path*",
  ],
};
