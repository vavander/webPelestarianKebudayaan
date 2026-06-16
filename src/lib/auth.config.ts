import type { NextAuthConfig } from "next-auth";

// Edge-safe configuration shared by the full auth instance (lib/auth.ts) and
// the middleware (middleware.ts). It MUST NOT import Prisma or bcrypt — those
// are Node-only and would break the Edge runtime. Providers are added in
// lib/auth.ts; here we only declare pages, the session strategy, and the
// callbacks that shape the JWT/session.
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [], // real providers are attached in lib/auth.ts
  callbacks: {
    // Runs on sign-in (when `user` is present) and on every token refresh.
    // Persist our custom fields into the JWT.
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role;
        token.fullName = user.fullName;
      }
      return token;
    },
    // Expose the custom fields on the session object read by the app.
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.fullName = token.fullName;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
