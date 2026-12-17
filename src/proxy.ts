import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/config/routes";
import { SESSION_COOKIE, verifySessionToken } from "@/server/auth/session";

export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const authed = !!verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);

  if (!authed && pathname !== ROUTES.login)
    return NextResponse.redirect(new URL(ROUTES.login, req.url));
  if (authed && pathname === ROUTES.login && !searchParams.has("expired")) {
    return NextResponse.redirect(new URL(ROUTES.dashboard, req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/onboarding/:path*",
    "/(dashboard|bookings|call|messages|analytics|brands-work|dm-automation|scheduling-posts|wallet-earnings|learn-earn)/:path*",
  ],
};
