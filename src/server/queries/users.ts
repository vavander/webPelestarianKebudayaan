import { prisma } from "@/lib/prisma";

/** All staff accounts (admins + super users), newest first. */
export function listAccounts() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}
