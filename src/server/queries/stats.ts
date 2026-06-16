import { prisma } from "@/lib/prisma";

// --- Admin CMS dashboard ---
export async function getCmsStats() {
  const [cagarBudaya, opk, galeri, vtourCb, vtourOpk] = await Promise.all([
    prisma.cagarBudaya.count(),
    prisma.oPK.count(),
    prisma.galleryImage.count(),
    prisma.cagarBudaya.count({ where: { sketchfabUrl: { not: null } } }),
    prisma.oPK.count({ where: { sketchfabUrl: { not: null } } }),
  ]);
  return { cagarBudaya, opk, galeri, virtualTour: vtourCb + vtourOpk };
}

// Distribution of public clicks/views across content types.
export async function getClickDistribution() {
  const [cb, opk, news] = await Promise.all([
    prisma.cagarBudaya.aggregate({ _sum: { views: true } }),
    prisma.oPK.aggregate({ _sum: { views: true } }),
    prisma.news.aggregate({ _sum: { views: true } }),
  ]);
  const cbV = cb._sum.views ?? 0;
  const opkV = opk._sum.views ?? 0;
  const newsV = news._sum.views ?? 0;
  const total = cbV + opkV + newsV || 1;
  return [
    { label: "Cagar Budaya", value: cbV, pct: Math.round((cbV / total) * 100), bar: "bg-heritage-gold-deep" },
    { label: "OPK", value: opkV, pct: Math.round((opkV / total) * 100), bar: "bg-primary" },
    { label: "Berita", value: newsV, pct: Math.round((newsV / total) * 100), bar: "bg-secondary" },
  ];
}

// --- Super User dashboard ---
export async function getSuperAdminStats() {
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [totalAdmin, akunBaru, loginCount, totalLog] = await Promise.all([
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.user.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.activityLog.count({ where: { actionType: "LOGIN" } }),
    prisma.activityLog.count(),
  ]);
  return { totalAdmin, akunBaru, loginCount, totalLog };
}
