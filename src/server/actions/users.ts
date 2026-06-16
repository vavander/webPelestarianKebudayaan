"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { prisma } from "@/lib/prisma";
import { assertRole, ForbiddenError } from "@/lib/rbac";
import { hashPassword } from "@/server/services/auth";
import { logActivity } from "@/server/services/activity-log";
import { createAdminSchema, updateAdminSchema } from "@/schemas/user.schema";

async function clientIp(): Promise<string | null> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    null
  );
}

export type CreateAdminState =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> }
  | undefined;

/**
 * SUPER_USER creates a new ADMIN account. Password is bcrypt-hashed; the
 * created admin can immediately sign in via the Credentials provider.
 */
export async function createAdminAction(
  _prev: CreateAdminState,
  formData: FormData,
): Promise<CreateAdminState> {
  try {
    const actor = await assertRole(["SUPER_USER"]);

    const parsed = createAdminSchema.safeParse({
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      officeName: formData.get("officeName"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!parsed.success) {
      return {
        ok: false,
        error: "Periksa kembali isian formulir.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const d = parsed.data;
    const isActive = formData.get("isActive") !== "false";

    const existing = await prisma.user.findUnique({
      where: { email: d.email },
    });
    if (existing) {
      return {
        ok: false,
        error: "Email sudah digunakan.",
        fieldErrors: { email: ["Email sudah terdaftar"] },
      };
    }

    const passwordHash = await hashPassword(d.password);

    const user = await prisma.user.create({
      data: {
        fullName: d.fullName,
        email: d.email,
        passwordHash,
        role: "ADMIN",
        phoneNumber: d.phoneNumber || null,
        officeName: d.officeName || null,
        isActive,
      },
    });

    await logActivity({
      userId: actor.id,
      actionType: "CREATE_ADMIN",
      entityType: "User",
      entityId: user.id,
      description: `Membuat akun admin ${user.email}`,
      ipAddress: await clientIp(),
    });

    revalidatePath("/super-admin/admins");
    return { ok: true };
  } catch (err) {
    if (err instanceof ForbiddenError) {
      return { ok: false, error: "Akses ditolak." };
    }
    console.error("[createAdminAction]", err);
    return { ok: false, error: "Terjadi kesalahan. Coba lagi." };
  }
}

/** SUPER_USER edits an existing admin's profile (+ optional status / password). */
export async function updateAdminAction(
  _prev: CreateAdminState,
  formData: FormData,
): Promise<CreateAdminState> {
  try {
    const actor = await assertRole(["SUPER_USER"]);

    const parsed = updateAdminSchema.safeParse({
      id: formData.get("id"),
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      officeName: formData.get("officeName"),
      password: formData.get("password"),
    });
    if (!parsed.success) {
      return {
        ok: false,
        error: "Periksa kembali isian formulir.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const d = parsed.data;
    const target = await prisma.user.findUnique({ where: { id: d.id } });
    if (!target) return { ok: false, error: "Akun tidak ditemukan." };
    if (target.role === "SUPER_USER") {
      return { ok: false, error: "Akun Super User tidak dapat diubah di sini." };
    }

    // Email must stay unique.
    const other = await prisma.user.findUnique({ where: { email: d.email } });
    if (other && other.id !== d.id) {
      return {
        ok: false,
        error: "Email sudah digunakan.",
        fieldErrors: { email: ["Email sudah terdaftar"] },
      };
    }

    const isActive = formData.get("isActive") !== "false";
    const data: {
      fullName: string;
      email: string;
      phoneNumber: string | null;
      officeName: string | null;
      isActive: boolean;
      passwordHash?: string;
    } = {
      fullName: d.fullName,
      email: d.email,
      phoneNumber: d.phoneNumber || null,
      officeName: d.officeName || null,
      isActive,
    };
    if (d.password) data.passwordHash = await hashPassword(d.password);

    await prisma.user.update({ where: { id: d.id }, data });

    await logActivity({
      userId: actor.id,
      actionType: "UPDATE_ADMIN",
      entityType: "User",
      entityId: d.id,
      description: `Memperbarui akun admin ${d.email}`,
      ipAddress: await clientIp(),
    });

    revalidatePath("/super-admin/admins");
    return { ok: true };
  } catch (err) {
    if (err instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    console.error("[updateAdminAction]", err);
    return { ok: false, error: "Terjadi kesalahan. Coba lagi." };
  }
}

export type DeleteResult = { ok: boolean; error?: string };

export async function deleteAdminAction(id: string): Promise<DeleteResult> {
  try {
    const actor = await assertRole(["SUPER_USER"]);

    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return { ok: false, error: "Akun tidak ditemukan." };
    if (target.role === "SUPER_USER")
      return { ok: false, error: "Akun Super User tidak dapat dihapus." };
    if (target.id === actor.id)
      return { ok: false, error: "Tidak dapat menghapus akun sendiri." };

    // Let a super user delete ANY admin: reassign their content to the actor
    // (so heritage/news data is preserved), drop their personal activity logs,
    // then delete the account — all atomically.
    await prisma.$transaction([
      prisma.cagarBudaya.updateMany({
        where: { createdById: id },
        data: { createdById: actor.id },
      }),
      prisma.oPK.updateMany({
        where: { createdById: id },
        data: { createdById: actor.id },
      }),
      prisma.news.updateMany({
        where: { createdById: id },
        data: { createdById: actor.id },
      }),
      prisma.activityLog.deleteMany({ where: { userId: id } }),
      prisma.user.delete({ where: { id } }),
    ]);

    await logActivity({
      userId: actor.id,
      actionType: "DELETE_ADMIN",
      entityType: "User",
      entityId: id,
      description: `Menghapus akun admin ${target.email}`,
      ipAddress: await clientIp(),
    });

    revalidatePath("/super-admin/admins");
    return { ok: true };
  } catch (err) {
    if (err instanceof ForbiddenError) return { ok: false, error: "Akses ditolak." };
    console.error("[deleteAdminAction]", err);
    return { ok: false, error: "Terjadi kesalahan. Coba lagi." };
  }
}
