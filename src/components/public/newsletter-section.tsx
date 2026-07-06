"use client";

import { useActionState } from "react";

import {
  subscribeAction,
  type SubscribeState,
} from "@/server/actions/newsletter";

export function NewsletterSection() {
  const [state, formAction, pending] = useActionState<SubscribeState, FormData>(
    subscribeAction,
    undefined,
  );

  return (
    <section className="bg-white py-[120px]">
      <div className="mx-auto max-w-screen-md px-5 text-center">
        {/* Gold divider */}
        <div className="mx-auto mb-10 h-[2px] w-12 bg-gold" />

        <h2 className="mb-6 font-serif text-[40px] font-semibold leading-[1.2] text-black">
          Lestarikan Warisan Kita
        </h2>
        <p className="mb-12 text-[18px] leading-[1.6] text-[#444748]">
          Daftar untuk menerima pembaruan tentang berita, cagar budaya, dan
          objek pemajuan kebudayaan terbaru langsung ke email Anda.
        </p>

        {state?.ok ? (
          <p className="text-[14px] font-medium uppercase tracking-[0.1em] text-gold">
            {state.message}
          </p>
        ) : (
          <form
            action={formAction}
            className="mx-auto flex max-w-xl flex-col gap-0 border-b border-[#747878] md:flex-row"
          >
            <input
              type="email"
              name="email"
              required
              disabled={pending}
              placeholder="Alamat Email"
              className="flex-grow border-none bg-transparent px-0 py-4 text-[16px] text-[#1a1c1c] outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={pending}
              className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:text-gold disabled:opacity-60"
            >
              {pending ? "Memproses..." : "Berlangganan"}
            </button>
          </form>
        )}

        {state && !state.ok ? (
          <p className="mt-4 text-sm text-red-600">{state.error}</p>
        ) : null}
      </div>
    </section>
  );
}
