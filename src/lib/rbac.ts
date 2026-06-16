import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";

import { auth } from "./auth";

/**
 * Server-side authorization helpers. Use inside Server Components, layouts,
 * Server Actions, and route handlers. This is the AUTHORITATIVE layer —
 * middleware is only a coarse first gate, so never rely on it alone.
 */

export class ForbiddenError extends Error {
  constructor(message = "Forbidden") {
    super(message);
    this.name = "ForbiddenError";
  }
}

/** Current session user, or null when signed out. Does not redirect. */
export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

/**
 * requireAuth() — ensure a request is authenticated.
 * Redirects to /login when there is no session; otherwise returns the user.
 */
export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

/** isSuperUser() — true when the current user is a SUPER_USER. */
export async function isSuperUser(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === "SUPER_USER";
}

/**
 * isAdmin() — true when the current user can access the admin area.
 * SUPER_USER is a superset of ADMIN, so it returns true for both roles.
 */
export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === "ADMIN" || user?.role === "SUPER_USER";
}

// --- Guard variants that redirect (for use in pages/layouts) ---

/** Require one of `roles`, else redirect to /unauthorized. */
export async function requireRole(roles: Role[]) {
  const user = await requireAuth();
  if (!roles.includes(user.role)) redirect("/unauthorized");
  return user;
}

/** Require ADMIN or SUPER_USER (admin area). */
export async function requireAdmin() {
  return requireRole(["ADMIN", "SUPER_USER"]);
}

/** Require SUPER_USER (super-admin area). */
export async function requireSuperUser() {
  return requireRole(["SUPER_USER"]);
}

/**
 * assertRole() — non-redirecting guard for Server Actions, where throwing is
 * cleaner than navigating. Throws ForbiddenError on failure.
 */
export async function assertRole(roles: Role[]) {
  const user = await getCurrentUser();
  if (!user) throw new ForbiddenError("Not authenticated");
  if (!roles.includes(user.role)) {
    throw new ForbiddenError("Insufficient permissions");
  }
  return user;
}
