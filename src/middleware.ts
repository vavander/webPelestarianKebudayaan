import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

// Edge middleware = first line of route protection. It only uses the Edge-safe
// authConfig (no Prisma/bcrypt). Authoritative checks still happen server-side
// via lib/rbac.ts inside pages/actions.
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const session = req.auth;
  const isLoggedIn = !!session?.user;
  const role = session?.user?.role;

  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isSuperAdminRoute = nextUrl.pathname.startsWith("/super-admin");

  // Anything outside the protected trees is public — let it through.
  if (!isAdminRoute && !isSuperAdminRoute) {
    return NextResponse.next();
  }

  // Not authenticated -> send to login, remembering where they were going.
  if (!isLoggedIn) {
    const loginUrl = new URL("/login", nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // /super-admin/* -> SUPER_USER only.
  if (isSuperAdminRoute && role !== "SUPER_USER") {
    return NextResponse.redirect(new URL("/unauthorized", nextUrl.origin));
  }

  // /admin/* -> ADMIN or SUPER_USER.
  if (isAdminRoute && role !== "ADMIN" && role !== "SUPER_USER") {
    return NextResponse.redirect(new URL("/unauthorized", nextUrl.origin));
  }

  return NextResponse.next();
});

// Only run middleware on the protected trees. Public routes never pay the cost.
export const config = {
  matcher: ["/admin/:path*", "/super-admin/:path*"],
};
