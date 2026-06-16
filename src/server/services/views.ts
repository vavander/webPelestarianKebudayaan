import { prisma } from "@/lib/prisma";

// Fire-and-forget view counters (called when the public opens a detail page).
// Errors are swallowed so a counter hiccup never breaks the page.

export async function incrementCagarBudayaViews(id: string) {
  try {
    await prisma.cagarBudaya.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  } catch {
    /* ignore */
  }
}

export async function incrementOpkViews(id: string) {
  try {
    await prisma.oPK.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  } catch {
    /* ignore */
  }
}

export async function incrementNewsViews(id: string) {
  try {
    await prisma.news.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  } catch {
    /* ignore */
  }
}
