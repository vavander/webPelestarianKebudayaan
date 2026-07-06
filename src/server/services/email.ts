import { Resend } from "resend";

import { prisma } from "@/lib/prisma";

const apiKey = process.env.RESEND_API_KEY;
const FROM =
  process.env.EMAIL_FROM ||
  "Kantor Pelestarian Kebudayaan Gorontalo <onboarding@resend.dev>";
const BASE = process.env.AUTH_URL || "http://localhost:3000";

const resend = apiKey ? new Resend(apiKey) : null;

interface NotifyOpts {
  kind: "Berita" | "Cagar Budaya" | "OPK";
  action: "baru" | "diperbarui";
  title: string;
  path: string; // e.g. /berita/slug
  excerpt?: string | null;
}

function buildHtml(o: NotifyOpts, url: string) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1a1c1c">
    <div style="background:#0F0F0F;padding:24px;text-align:center">
      <span style="color:#C7A252;font-weight:bold;letter-spacing:2px;text-transform:uppercase;font-size:13px">
        Kantor Pelestarian Kebudayaan Gorontalo
      </span>
    </div>
    <div style="padding:28px 24px">
      <p style="color:#C7A252;text-transform:uppercase;letter-spacing:2px;font-size:11px;font-weight:bold;margin:0 0 8px">
        ${o.kind} ${o.action}
      </p>
      <h1 style="font-size:22px;margin:0 0 12px">${o.title}</h1>
      ${o.excerpt ? `<p style="color:#444748;line-height:1.6">${o.excerpt}</p>` : ""}
      <a href="${url}" style="display:inline-block;margin-top:16px;background:#0F0F0F;color:#fff;text-decoration:none;padding:12px 24px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;font-size:12px">
        Baca Selengkapnya
      </a>
    </div>
    <div style="padding:16px 24px;border-top:1px solid #E6E6E6;color:#747878;font-size:12px">
      Anda menerima email ini karena berlangganan pembaruan dari kami.
    </div>
  </div>`;
}

/** Email all subscribers about new/updated published content. No-op if email
 *  provider isn't configured. Sent via BCC (subscribers don't see each other). */
export async function notifySubscribers(o: NotifyOpts): Promise<void> {
  try {
    if (!resend) {
      console.log("[email] dilewati (RESEND_API_KEY belum diset).");
      return;
    }
    const subs = await prisma.subscriber.findMany({ select: { email: true } });
    if (subs.length === 0) return;

    const url = `${BASE}${o.path}`;
    const subject = `${o.kind} ${o.action}: ${o.title}`;
    const html = buildHtml(o, url);
    const emails = subs.map((s) => s.email);

    // Resend allows up to ~50 recipients per send; chunk to be safe.
    for (let i = 0; i < emails.length; i += 49) {
      const bcc = emails.slice(i, i + 49);
      try {
        await resend.emails.send({ from: FROM, to: FROM, bcc, subject, html });
      } catch (err) {
        console.error("[email] gagal mengirim batch", err);
      }
    }
  } catch (err) {
    console.error("[email] notifySubscribers error", err);
  }
}
