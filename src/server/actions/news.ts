"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { assertRole, ForbiddenError } from "@/lib/rbac";
import { generateUniqueSlug } from "@/lib/slug";
import { logActivity } from "@/server/services/activity-log";
import { clientIp } from "@/server/services/request";
import { notifySubscribers } from "@/server/services/email";
import { newsFormSchema } from "@/schemas/news.schema";
import type { ContentFormState } from "./cagar-budaya";

function parse(formData: FormData) {
  return newsFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    image: formData.get("image") || undefined,
    date: formData.get("date"),
    status: formData.get("status") || "DRAFT",
  });
}

export async function createNewsAction(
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
  const slug = await generateUniqueSlug("news", d.title);

  const created = await prisma.news.create({
    data: {
      title: d.title,
      slug,
      description: d.description,
      image: d.image ?? null,
      date: d.date ?? new Date(),
      status: d.status,
      createdById: actorId,
    },
  });

  await logActivity({
    userId: actorId,
    actionType: "CREATE_NEWS",
    entityType: "News",
    entityId: created.id,
    description: `${d.status === "PUBLISHED" ? "Mempublikasikan" : "Membuat draf"} berita "${created.title}"`,
    ipAddress: await clientIp(),
  });

  if (d.status === "PUBLISHED") {
    await notifySubscribers({
      kind: "Berita",
      action: "baru",
      title: created.title,
      path: `/berita/${slug}`,
      excerpt: created.description.slice(0, 160),
    });
  }

  revalidatePath("/admin/berita");
  revalidatePath("/");
  redirect("/admin/berita");
}

export async function updateNewsAction(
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
  const existing = await prisma.news.findUnique({ where: { id } });
  if (!existing) return { ok: false, error: "Berita tidak ditemukan." };

  const parsed = parse(formData);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Periksa kembali isian formulir.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const d = parsed.data;
  const slug = await generateUniqueSlug("news", d.title, id);

  await prisma.news.update({
    where: { id },
    data: {
      title: d.title,
      slug,
      description: d.description,
      image: d.image ?? null,
      date: d.date ?? existing.date,
      status: d.status,
    },
  });

  await logActivity({
    userId: actorId,
    actionType: "UPDATE_NEWS",
    entityType: "News",
    entityId: id,
    description: `Memperbarui berita "${d.title}"`,
    ipAddress: await clientIp(),
  });

  if (d.status === "PUBLISHED") {
    await notifySubscribers({
      kind: "Berita",
      action: "diperbarui",
      title: d.title,
      path: `/berita/${slug}`,
      excerpt: d.description.slice(0, 160),
    });
  }

  revalidatePath("/admin/berita");
  revalidatePath("/");
  redirect("/admin/berita");
}

export async function deleteNewsAction(
  id: string,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const actor = await assertRole(["ADMIN", "SUPER_USER"]);
    const existing = await prisma.news.findUnique({ where: { id } });
    if (!existing) return { ok: false, error: "Berita tidak ditemukan." };

    await prisma.news.delete({ where: { id } });

    await logActivity({
      userId: actor.id,
      actionType: "DELETE_NEWS",
      entityType: "News",
      entityId: id,
      description: `Menghapus berita "${existing.title}"`,
      ipAddress: await clientIp(),
    });

    revalidatePath("/admin/berita");
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    if (e instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    console.error("[deleteNewsAction]", e);
    return { ok: false, error: "Gagal menghapus berita." };
  }
}
