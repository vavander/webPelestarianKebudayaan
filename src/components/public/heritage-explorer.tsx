"use client";

import { useState } from "react";

import { MaterialIcon } from "./material-icon";
import { HeritageCard } from "./heritage-card";
import { ArchiveCard } from "./archive-card";
import type { HeritageItem } from "@/lib/mock/heritage";

const TABS = [
  { id: "cagar-budaya", label: "Cagar Budaya" },
  { id: "opk", label: "OPK" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// Per-position spans (CyArk masonry) — only from md+. On phones every card is a
// full-width, fixed-height block (single column) to avoid tall/skinny cards.
const LAYOUT = [
  "md:col-span-7 lg:col-span-8 md:row-span-4",
  "md:col-span-5 lg:col-span-4 md:row-span-3",
  "md:col-span-5 lg:col-span-4 md:row-span-3",
  "md:col-span-7 lg:col-span-4 md:row-span-2",
  "md:col-span-6 lg:col-span-4 md:row-span-2",
];
function classFor(i: number) {
  const span = LAYOUT[i] ?? "md:col-span-6 lg:col-span-4 md:row-span-2";
  const height = i === 0 ? "h-80 md:h-full" : "h-64 md:h-full";
  return `${height} ${span}`;
}

export function HeritageExplorer({
  cagarBudaya,
  opk,
  showSearch = true,
}: {
  cagarBudaya: HeritageItem[];
  opk: HeritageItem[];
  showSearch?: boolean;
}) {
  const [active, setActive] = useState<TabId>("cagar-budaya");
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const source = active === "opk" ? opk : cagarBudaya;
  const items = source.filter((it) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      it.title.toLowerCase().includes(q) ||
      it.label.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* Search & filter bar */}
      <section className="sticky top-16 z-40 border-b border-[#E6E6E6] bg-white">
        <div className="mx-auto max-w-full px-6 py-4">
          <div
            className={`flex flex-col items-center gap-8 lg:flex-row ${
              showSearch ? "justify-between" : "justify-center"
            }`}
          >
            {showSearch && (
              <div className="flex w-full items-center gap-3 lg:w-1/3">
                <MaterialIcon
                  name="search"
                  className={`text-[20px] transition-colors ${
                    focused ? "text-gold" : "text-[#747878]"
                  }`}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Cari situs budaya, lokasi, atau kata kunci"
                  className="w-full border-none bg-transparent px-0 py-2 text-[16px] text-[#1a1c1c] outline-none placeholder:text-[#747878]/60"
                />
              </div>
            )}

            <div
              className={`flex items-center justify-center gap-12 ${
                showSearch ? "lg:justify-end" : ""
              }`}
            >
              {TABS.map((tab) => {
                const isActive = active === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActive(tab.id)}
                    className={`pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                      isActive
                        ? "border-b-2 border-gold text-gold"
                        : "text-[#444748] hover:text-[#1a1c1c]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Masonry grid (real published content) */}
      <section className="max-w-full p-0">
        {items.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <p className="font-serif text-2xl text-[#1a1c1c]">
              Belum ada {active === "opk" ? "OPK" : "Cagar Budaya"} yang
              dipublikasikan.
            </p>
            <p className="mt-2 text-sm text-[#444748]">
              Konten yang dipublikasikan admin akan tampil di sini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-[2px] md:[grid-auto-flow:dense] md:[grid-auto-rows:200px]">
            {items.map((it, i) => (
              <HeritageCard
                key={it.slug}
                item={{ ...it, featured: i === 0 }}
                className={classFor(i)}
              />
            ))}
            <ArchiveCard className="h-64 md:col-span-6 md:h-full md:row-span-2 lg:col-span-4" />
          </div>
        )}
      </section>
    </>
  );
}
