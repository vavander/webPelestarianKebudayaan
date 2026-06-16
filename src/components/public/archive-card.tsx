import Link from "next/link";
import { MaterialIcon } from "./material-icon";

// The "Arsip Digital / Eksplorasi Katalog XVII" CTA — a cell inside the
// masonry grid (not a separate section), per the Stitch design.
export function ArchiveCard({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/explore"
      className={`group flex cursor-pointer items-center justify-center border-l border-t border-[#E6E6E6] bg-[#F7F7F7] p-12 text-center ${className}`}
    >
      <div>
        <span className="mb-4 block text-[10px] uppercase tracking-[0.3em] text-gold">
          Arsip Digital
        </span>
        <h3 className="mb-4 font-serif text-[22px] font-semibold text-black">
          Eksplorasi Katalog XVII
        </h3>
        <div className="mt-6 flex justify-center">
          <MaterialIcon
            name="arrow_right_alt"
            className="text-3xl text-black transition-transform duration-500 group-hover:translate-x-4"
          />
        </div>
      </div>
    </Link>
  );
}
