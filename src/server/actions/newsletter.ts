"use server";

import { z } from "zod";

import { prisma } from "@/lib/prisma";

const subscribeSchema = z.object({
  email: z.string().email("Email tidak valid"),
});

export type SubscribeState =
  | { ok: true; message: string }
  | { ok: false; error: string }
  | undefined;

export async function subscribeAction(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const parsed = subscribeSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { ok: false, error: "Masukkan alamat email yang valid." };
  }

  const email = parsed.data.email.toLowerCase().trim();
  try {
    const existing = await prisma.subscriber.findUnique({ where: { email } });
    if (existing) {
      return { ok: true, message: "Anda sudah berlangganan. Terima kasih!" };
    }
    await prisma.subscriber.create({ data: { email } });
    return {
      ok: true,
      message: "Berhasil berlangganan! Anda akan menerima pembaruan terbaru.",
    };
  } catch (err) {
    console.error("[subscribeAction]", err);
    return { ok: false, error: "Terjadi kesalahan. Coba lagi nanti." };
  }
}
