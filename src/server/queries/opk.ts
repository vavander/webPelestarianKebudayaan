import { prisma } from "@/lib/prisma";

// --- Dashboard (all statuses) ---
export function listAllOpk() {
  return prisma.oPK.findMany({
    orderBy: { updatedAt: "desc" },
    include: { creator: { select: { fullName: true } } },
  });
}

export function getOpkById(id: string) {
  return prisma.oPK.findUnique({
    where: { id },
    include: { galleries: { orderBy: { order: "asc" } } },
  });
}

// --- Public (published only) ---
export function listPublishedOpk(take?: number) {
  return prisma.oPK.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
    take,
  });
}

export function getPublishedOpkBySlug(slug: string) {
  return prisma.oPK.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { galleries: { orderBy: { order: "asc" } } },
  });
}
