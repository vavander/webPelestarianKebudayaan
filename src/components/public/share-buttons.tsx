"use client";

import { useState } from "react";
import { MaterialIcon } from "./material-icon";

function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function IgIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.9.9-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.1-.3.2-.5 0a6.6 6.6 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.6.3-.8.8-.8 1.9-.8 2s.6 2.3 2.5 3.9c1.8 1.6 2.9 1.9 3.6 2 .5.1 1.1 0 1.5-.4.2-.2.7-.8.8-1 .1-.3.1-.5 0-.6Z" />
    </svg>
  );
}

const ICON_BTN =
  "flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors";

export function ShareButtons({ title }: { title: string }) {
  const [toast, setToast] = useState<string | null>(null);

  const currentUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";
  const encUrl = () => encodeURIComponent(currentUrl());
  const encTitle = () => encodeURIComponent(title);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function openWin(href: string) {
    window.open(href, "_blank", "noopener,noreferrer,width=640,height=620");
  }

  async function nativeShare() {
    const url = currentUrl();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* user cancelled */
      }
    } else {
      await copyLink();
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      flash("Link disalin ke clipboard.");
    } catch {
      flash("Gagal menyalin link.");
    }
  }

  async function shareInstagram() {
    // Instagram has no web link-share. On mobile use the native sheet (IG shows
    // up for Story/DM); on desktop copy the link so it can be pasted into IG.
    if (typeof navigator !== "undefined" && navigator.share) {
      await nativeShare();
    } else {
      await copyLink();
      flash("Link disalin — tempel di Instagram (Story/Bio/DM).");
      openWin("https://www.instagram.com/");
    }
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-label-caps text-[11px] uppercase tracking-widest text-white/60">
          Bagikan
        </span>

        <button
          type="button"
          onClick={nativeShare}
          className="flex h-9 items-center gap-2 rounded-full border border-white/30 px-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-heritage-gold-deep hover:text-heritage-gold-deep"
        >
          <MaterialIcon name="share" className="text-[16px]" />
          Bagikan
        </button>

        <button
          type="button"
          aria-label="Bagikan ke Facebook"
          onClick={() =>
            openWin(`https://www.facebook.com/sharer/sharer.php?u=${encUrl()}`)
          }
          className={`${ICON_BTN} hover:border-[#1877F2] hover:text-[#1877F2]`}
        >
          <FbIcon />
        </button>

        <button
          type="button"
          aria-label="Bagikan ke Instagram"
          onClick={shareInstagram}
          className={`${ICON_BTN} hover:border-[#E1306C] hover:text-[#E1306C]`}
        >
          <IgIcon />
        </button>

        <button
          type="button"
          aria-label="Bagikan ke WhatsApp"
          onClick={() =>
            openWin(`https://wa.me/?text=${encTitle()}%20${encUrl()}`)
          }
          className={`${ICON_BTN} hover:border-[#25D366] hover:text-[#25D366]`}
        >
          <WaIcon />
        </button>

        <button
          type="button"
          aria-label="Salin link"
          onClick={copyLink}
          className={`${ICON_BTN} hover:border-heritage-gold-deep hover:text-heritage-gold-deep`}
        >
          <MaterialIcon name="link" className="text-[18px]" />
        </button>
      </div>

      {toast && (
        <div className="absolute left-0 top-11 z-10 whitespace-nowrap rounded bg-black/80 px-3 py-1.5 text-xs text-white">
          {toast}
        </div>
      )}
    </div>
  );
}
