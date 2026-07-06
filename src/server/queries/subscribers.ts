import { prisma } from "@/lib/prisma";

export function listSubscribers() {
  return prisma.subscriber.findMany({ orderBy: { createdAt: "desc" } });
}

export function countSubscribers() {
  return prisma.subscriber.count();
}
