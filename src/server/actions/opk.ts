"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { assertRole, ForbiddenError } from "@/lib/rbac";
import { generateUniqueSlug } from "@/lib/slug";
import { logActivity } from "@/server/services/activity-log";
import { clientIp } from "@/server/services/request";
import { notifySubscribers } from "@/server/services/email";
import { parseStringArray } from "@/schemas/shared";
import { opkFormSchema } from "@/schemas/opk.schema";
import type { ContentFormState } from "./cagar-budaya";

function parse(formData: FormData) {
  return opkFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    category: formData.get("category") || undefined,
    province: formData.get("province") || undefined,
    city: formData.get("city") || undefined,
    heroImage: formData.get("heroImage") || undefined,
    latitude: formData.get("latitude"),
    longitude: formData.get("longitude"),
    shortDescription: formData.get("shortDescription") || undefined,
    fullDescription: formData.get("fullDescription") || undefined,
    youtubeUrl: formData.get("youtubeUrl") || undefined,
    sketchfabUrl: formData.get("sketchfabUrl") || undefined,
    featured: formData.get("featured") ?? false,
    status: formData.get("status") || "DRAFT",
    gallery: parseStringArray(formData.get("gallery")),
  });
}

export async function createOpkAction(
  _prev: ContentFormState,
  formData: FormData,
): Promise<ContentFormState> {
  let actorId: string;
  try {
    const actor = await assertRole(["ADMIN", "SUPER_USER"]);
    actorId = actor.id;
  } catch (e) {
    if (e instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    throw e;
  }

  const parsed = parse(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Periksa kembali isian formulir.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const d = parsed.data;
  const slug = await generateUniqueSlug("opk", d.slug || d.title);
  const isPublished = d.status === "PUBLISHED";

  const created = await prisma.oPK.create({
    data: {
      title: d.title,
      slug,
      category: d.category ?? "",
      province: d.province ?? "",
      city: d.city ?? "",
      heroImage: d.heroImage ?? null,
      latitude: d.latitude ?? null,
      longitude: d.longitude ?? null,
      shortDescription: d.shortDescription ?? null,
      fullDescription: d.fullDescription ?? "",
      youtubeUrl: d.youtubeUrl ?? null,
      sketchfabUrl: d.sketchfabUrl ?? null,
      featured: d.featured,
      status: d.status,
      createdById: actorId,
      galleries: {
        create: d.gallery.map((url, i) => ({ imageUrl: url, order: i })),
      },
    },
  });

  await logActivity({
    userId: actorId,
    actionType: "CREATE_OPK",
    entityType: "OPK",
    entityId: created.id,
    description: `${isPublished ? "Mempublikasikan" : "Membuat draf"} OPK "${created.title}"`,
    ipAddress: await clientIp(),
  });

  if (isPublished) {
    await notifySubscribers({
      kind: "OPK",
      action: "baru",
      title: created.title,
      path: `/opk/${slug}`,
      excerpt: created.shortDescription,
    });
  }

  revalidatePath("/admin/opk");
  revalidatePath("/opk");
  revalidatePath("/");
  redirect("/admin/opk");
}

export async function updateOpkAction(
  _prev: ContentFormState,
  formData: FormData,
): Promise<ContentFormState> {
  let actorId: string;
  try {
    const actor = await assertRole(["ADMIN", "SUPER_USER"]);
    actorId = actor.id;
  } catch (e) {
    if (e instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    throw e;
  }

  const id = String(formData.get("id") ?? "");
  const existing = await prisma.oPK.findUnique({ where: { id } });
  if (!existing) return { ok: false, error: "Data tidak ditemukan." };

  const parsed = parse(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Periksa kembali isian formulir.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const d = parsed.data;
  const slug = await generateUniqueSlug("opk", d.slug || d.title, id);

  await prisma.oPK.update({
    where: { id },
    data: {
      title: d.title,
      slug,
      category: d.category ?? "",
      province: d.province ?? "",
      city: d.city ?? "",
      heroImage: d.heroImage ?? null,
      latitude: d.latitude ?? null,
      longitude: d.longitude ?? null,
      shortDescription: d.shortDescription ?? null,
      fullDescription: d.fullDescription ?? "",
      youtubeUrl: d.youtubeUrl ?? null,
      sketchfabUrl: d.sketchfabUrl ?? null,
      featured: d.featured,
      status: d.status,
      galleries: {
        deleteMany: {},
        create: d.gallery.map((url, i) => ({ imageUrl: url, order: i })),
      },
    },
  });

  await logActivity({
    userId: actorId,
    actionType: "UPDATE_OPK",
    entityType: "OPK",
    entityId: id,
    description: `Memperbarui OPK "${d.title}"`,
    ipAddress: await clientIp(),
  });

  if (d.status === "PUBLISHED") {
    await notifySubscribers({
      kind: "OPK",
      action: "diperbarui",
      title: d.title,
      path: `/opk/${slug}`,
      excerpt: d.shortDescription,
    });
  }

  revalidatePath("/admin/opk");
  revalidatePath(`/opk/${slug}`);
  revalidatePath("/");
  redirect("/admin/opk");
}

export async function deleteOpkAction(
  id: string,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const actor = await assertRole(["ADMIN", "SUPER_USER"]);
    const existing = await prisma.oPK.findUnique({ where: { id } });
    if (!existing) return { ok: false, error: "Data tidak ditemukan." };

    await prisma.oPK.delete({ where: { id } });

    await logActivity({
      userId: actor.id,
      actionType: "DELETE_OPK",
      entityType: "OPK",
      entityId: id,
      description: `Menghapus OPK "${existing.title}"`,
      ipAddress: await clientIp(),
    });

    revalidatePath("/admin/opk");
    return { ok: true };
  } catch (e) {
    if (e instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    console.error("[deleteOpkAction]", e);
    return { ok: false, error: "Gagal menghapus data." };
  }
}
