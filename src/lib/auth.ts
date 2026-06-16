import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import { authConfig } from "./auth.config";
import { prisma } from "./prisma";
import { loginSchema } from "@/schemas/user.schema";
import { logActivity } from "@/server/services/activity-log";

// Full auth instance (Node runtime). Imported by server code and the
// /api/auth route handler — NOT by middleware (which uses authConfig only).
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw, request) {
        // 1) Validate shape with Zod — never trust raw input.
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        // 2) Look up the user.
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !user.isActive) return null;

        // 3) Verify the password against the bcrypt hash.
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        // 4) Record the successful login in the audit trail.
        const ip =
          request?.headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          request?.headers?.get("x-real-ip") ??
          null;
        await logActivity({
          userId: user.id,
          actionType: "LOGIN",
          description: "Login ke sistem",
          ipAddress: ip,
        });

        // 5) Return the identity that flows into the JWT/session.
        return {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          name: user.fullName,
          role: user.role,
        };
      },
    }),
  ],
});
