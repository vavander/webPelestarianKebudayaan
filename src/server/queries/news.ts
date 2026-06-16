import { prisma } from "@/lib/prisma";

export function listAllNews() {
  return prisma.news.findMany({
    orderBy: { date: "desc" },
    include: { creator: { select: { fullName: true } } },
  });
}

export function getNewsById(id: string) {
  return prisma.news.findUnique({ where: { id } });
}

export function listPublishedNews(take = 8) {
  return prisma.news.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { date: "desc" },
    take,
  });
}

export function getPublishedNewsBySlug(slug: string) {
  return prisma.news.findFirst({ where: { slug, status: "PUBLISHED" } });
}
