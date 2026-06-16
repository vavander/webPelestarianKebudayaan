"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-white py-[120px]">
      <div className="mx-auto max-w-screen-md px-5 text-center">
        {/* Gold divider */}
        <div className="mx-auto mb-10 h-[2px] w-12 bg-gold" />

        <h2 className="mb-6 font-serif text-[40px] font-semibold leading-[1.2] text-black">
          Lestarikan Warisan Kita
        </h2>
        <p className="mb-12 text-[18px] leading-[1.6] text-[#444748]">
          Daftar untuk menerima pembaruan tentang proyek pelestarian dan
          penemuan arkeologis terbaru di wilayah XVII.
        </p>

        {submitted ? (
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
            Terima kasih telah berlangganan.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mx-auto flex max-w-xl flex-col gap-0 border-b border-[#747878] md:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Alamat Email"
              className="flex-grow border-none bg-transparent px-0 py-4 text-[16px] text-[#1a1c1c] outline-none"
            />
            <button
              type="submit"
              className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:text-gold"
            >
              Berlangganan
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
