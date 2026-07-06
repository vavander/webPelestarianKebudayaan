"use client";

import { useState } from "react";
import Link from "next/link";

import { HeritageCard } from "./heritage-card";
import type { HeritageItem } from "@/lib/mock/heritage";

const TABS = [
  { id: "cagar-budaya", label: "Cagar Budaya" },
  { id: "opk", label: "OPK" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function HeritageCompact({
  cagarBudaya,
  opk,
}: {
  cagarBudaya: HeritageItem[];
  opk: HeritageItem[];
}) {
  const [active, setActive] = useState<TabId>("cagar-budaya");
  const items = (active === "opk" ? opk : cagarBudaya).slice(0, 6);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#E6E6E6] pb-3">
        <h2 className="font-serif text-2xl font-semibold text-[#1a1c1c]">
          Warisan Budaya
        </h2>
        <div className="flex gap-5">
          {TABS.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={`pb-1 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? "border-b-2 border-gold text-gold"
                    : "text-[#444748] hover:text-[#1a1c1c]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {items.map((it) => (
            <HeritageCard key={it.slug} item={it} className="h-40 sm:h-48" />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-[#444748]">
          Belum ada {active === "opk" ? "OPK" : "Cagar Budaya"} yang
          dipublikasikan.
        </p>
      )}

      <Link
        href="/explore"
        className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
      >
        Lihat semua di Jelajahi Warisan →
      </Link>
    </div>
  );
}
