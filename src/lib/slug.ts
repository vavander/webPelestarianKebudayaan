import { prisma } from "./prisma";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type Model = "cagarBudaya" | "opk" | "news";

/**
 * Generate a slug unique within the given model. Appends -2, -3, ... on
 * collision. `excludeId` lets an existing record keep its slug while editing.
 */
export async function generateUniqueSlug(
  model: Model,
  name: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(name) || "item";
  let candidate = base;
  let n = 1;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing =
      model === "cagarBudaya"
        ? await prisma.cagarBudaya.findUnique({ where: { slug: candidate } })
        : model === "opk"
          ? await prisma.oPK.findUnique({ where: { slug: candidate } })
          : await prisma.news.findUnique({ where: { slug: candidate } });

    if (!existing || existing.id === excludeId) return candidate;
    n += 1;
    candidate = `${base}-${n}`;
  }
}
