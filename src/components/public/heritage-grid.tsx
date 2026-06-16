import { HERITAGE_ITEMS } from "@/lib/mock/heritage";
import { HeritageCard } from "./heritage-card";
import { ArchiveCard } from "./archive-card";

// Exact column/row spans from the Stitch design (12-col grid, 200px rows).
const LAYOUT: Record<string, string> = {
  borobudur: "col-span-12 md:col-span-7 lg:col-span-8 row-span-4",
  "kantor-pos-bersejarah": "col-span-6 md:col-span-5 lg:col-span-4 row-span-3",
  "songket-tekstil-tradisional":
    "col-span-6 md:col-span-5 lg:col-span-4 row-span-3",
  "benteng-otanaha": "col-span-12 md:col-span-7 lg:col-span-4 row-span-2",
  "musik-gamelan": "col-span-6 lg:col-span-4 row-span-2",
};

export function HeritageGrid() {
  return (
    <section className="max-w-full p-0">
      <div className="grid grid-cols-12 gap-[2px] [grid-auto-rows:200px]">
        {HERITAGE_ITEMS.map((item) => (
          <HeritageCard
            key={item.slug}
            item={item}
            className={LAYOUT[item.slug] ?? "col-span-6 lg:col-span-4 row-span-2"}
          />
        ))}
        {/* Arsip Digital CTA card */}
        <ArchiveCard className="col-span-6 row-span-2 lg:col-span-4" />
      </div>
    </section>
  );
}
