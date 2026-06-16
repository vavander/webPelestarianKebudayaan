"use server";

import { AuthError } from "next-auth";

import { auth, signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/schemas/user.schema";
import { logActivity } from "@/server/services/activity-log";

export type LoginState = { error: string } | undefined;

/**
 * Credentials login. On success, NextAuth throws a redirect (which we must
 * re-throw) to the role-appropriate dashboard; on failure we return an error
 * for the form to display.
 *   SUPER_USER -> /super-admin/dashboard
 *   ADMIN      -> /admin/dashboard
 * A safe `callbackUrl` (same-origin path) takes precedence when present, so
 * users sent to /login by middleware return to where they were headed.
 */
export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Email atau password tidak valid." };
  }

  const { email, password } = parsed.data;

  // Only same-origin absolute paths are accepted (prevents open redirect).
  const rawCallback = formData.get("callbackUrl");
  const callbackUrl =
    typeof rawCallback === "string" &&
    rawCallback.startsWith("/") &&
    !rawCallback.startsWith("//")
      ? rawCallback
      : null;

  // Role-based default destination (only used once login succeeds).
  const user = await prisma.user.findUnique({
    where: { email },
    select: { role: true },
  });
  const roleDefault =
    user?.role === "SUPER_USER" ? "/super-admin/dashboard" : "/admin/dashboard";

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl ?? roleDefault,
    });
  } catch (error) {
    // Invalid credentials / inactive account.
    if (error instanceof AuthError) {
      return { error: "Email atau password salah." };
    }
    // Re-throw the NEXT_REDIRECT thrown by a successful signIn.
    throw error;
  }

  return undefined;
}

/** Secure logout — clears the session and returns to the home page. */
export async function logoutAction() {
  const session = await auth();
  if (session?.user) {
    await logActivity({
      userId: session.user.id,
      actionType: "LOGOUT",
      description: "Keluar dari sistem",
    });
  }
  await signOut({ redirectTo: "/" });
}
