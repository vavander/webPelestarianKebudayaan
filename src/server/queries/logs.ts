import { prisma } from "@/lib/prisma";

/** Recent audit-trail entries with the actor's name + role. */
export function listActivityLogs(take = 50) {
  return prisma.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take,
    include: {
      user: { select: { fullName: true, role: true } },
    },
  });
}

export function countActivityLogs() {
  return prisma.activityLog.count();
}

/** Recent CMS content activity (Cagar Budaya / OPK / Media) for the admin dashboard. */
export function listContentActivityLogs(take = 6) {
  return prisma.activityLog.findMany({
    where: { entityType: { in: ["CagarBudaya", "OPK", "Media"] } },
    orderBy: { createdAt: "desc" },
    take,
    include: { user: { select: { fullName: true, role: true } } },
  });
}
