"use client";

import { useState } from "react";
import { MaterialIcon } from "./material-icon";

const TABS = [
  { id: "cagar-budaya", label: "Cagar Budaya" },
  { id: "opk", label: "OPK" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function SearchFilterBar() {
  const [active, setActive] = useState<TabId>("cagar-budaya");
  const [focused, setFocused] = useState(false);

  return (
    <section className="sticky top-16 z-40 border-b border-[#E6E6E6] bg-white">
      <div className="mx-auto max-w-full px-6 py-4">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Search */}
          <div className="flex w-full items-center gap-3 lg:w-1/3">
            <MaterialIcon
              name="search"
              className={`text-[20px] transition-colors ${
                focused ? "text-gold" : "text-[#747878]"
              }`}
            />
            <input
              type="text"
              placeholder="Cari situs budaya, lokasi, atau kata kunci"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full border-none bg-transparent px-0 py-2 text-[16px] text-[#1a1c1c] outline-none placeholder:text-[#747878]/60"
            />
          </div>

          {/* Category tabs */}
          <div className="flex items-center justify-center gap-12">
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

          {/* Media type dropdown */}
          <div className="flex w-full justify-end lg:w-auto">
            <button
              type="button"
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#444748] transition-colors hover:text-[#1a1c1c]"
            >
              <span>Media Type</span>
              <MaterialIcon name="expand_more" className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
