import type { Role } from "@prisma/client";
import type { DefaultSession } from "next-auth";

// Augment NextAuth types so the session and JWT carry our custom fields:
// id, role, and fullName (email/name come from DefaultSession).
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: Role;
      fullName: string;
    } & DefaultSession["user"];
  }

  // Shape returned by the Credentials `authorize` callback.
  interface User {
    role: Role;
    fullName: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: Role;
    fullName: string;
  }
}
