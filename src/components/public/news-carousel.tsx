"use client";

import { useEffect, useState } from "react";

import { MaterialIcon } from "./material-icon";
import { NEWS_ITEMS, type NewsItem } from "@/lib/mock/news";

export function NewsCarousel({
  items = NEWS_ITEMS,
}: {
  items?: NewsItem[];
}) {
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const calc = () =>
      setPerView(
        window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3,
      );
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const maxIndex = Math.max(0, items.length - perView);

  // Keep index valid when perView changes.
  useEffect(() => {
    setIndex((i) => Math.min(i, Math.max(0, items.length - perView)));
  }, [perView, items.length]);

  if (items.length === 0) return null;

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <section className="mx-auto max-w-container-max px-margin-mobile py-stack-md lg:px-margin-desktop">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 h-[2px] w-16 bg-heritage-gold-deep" />
        <h2 className="font-serif text-[28px] font-semibold text-[#1a1c1c] sm:text-headline-lg">
          Berita Terkini
        </h2>
      </div>

      {/* Carousel */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Sebelumnya"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#E6E6E6] text-[#1a1c1c] transition-colors hover:border-heritage-gold-deep hover:text-heritage-gold-deep disabled:opacity-30 sm:flex"
        >
          <MaterialIcon name="chevron_left" className="text-2xl" />
        </button>

        <div className="flex-1 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
          >
            {items.map((n) => (
              <div
                key={n.id}
                className="shrink-0 px-1.5"
                style={{ flexBasis: `${100 / perView}%`, maxWidth: `${100 / perView}%` }}
              >
                <a href={n.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#dadada]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={n.imageUrl}
                      alt={n.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Date badge */}
                    <div className="absolute right-0 top-0 bg-[#0F0F0F] px-4 py-3 text-center text-white">
                      <div className="font-serif text-2xl font-bold leading-none">
                        {n.day}
                      </div>
                      <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide">
                        {n.month}
                      </div>
                      <div className="text-[10px] text-white/60">{n.year}</div>
                    </div>

                    {/* Gold caption bar */}
                    <div className="absolute inset-x-0 bottom-0 bg-heritage-gold-deep/95 p-4">
                      <h3 className="font-serif text-sm font-semibold uppercase leading-snug text-[#1a1c1c]">
                        {n.title}
                      </h3>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          disabled={index >= maxIndex}
          aria-label="Berikutnya"
          className="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#E6E6E6] text-[#1a1c1c] transition-colors hover:border-heritage-gold-deep hover:text-heritage-gold-deep disabled:opacity-30 sm:flex"
        >
          <MaterialIcon name="chevron_right" className="text-2xl" />
        </button>
      </div>

      {/* Dots */}
      {maxIndex > 0 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ke slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-heritage-gold-deep" : "w-2 bg-[#dadada]"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
