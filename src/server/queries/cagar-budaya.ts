import { prisma } from "@/lib/prisma";

// --- Dashboard (all statuses) ---
export function listAllCagarBudaya() {
  return prisma.cagarBudaya.findMany({
    orderBy: { updatedAt: "desc" },
    include: { creator: { select: { fullName: true } } },
  });
}

export function getCagarBudayaById(id: string) {
  return prisma.cagarBudaya.findUnique({
    where: { id },
    include: { galleries: { orderBy: { order: "asc" } } },
  });
}

// --- Public (published only) ---
export function listPublishedCagarBudaya(take?: number) {
  return prisma.cagarBudaya.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { updatedAt: "desc" },
    take,
  });
}

export function getPublishedCagarBudayaBySlug(slug: string) {
  return prisma.cagarBudaya.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { galleries: { orderBy: { order: "asc" } } },
  });
}
