import Link from "next/link";
import type { HeritageItem } from "@/lib/mock/heritage";

export function HeritageCard({
  item,
  className = "",
}: {
  item: HeritageItem;
  className?: string;
}) {
  const href =
    item.type === "opk" ? `/opk/${item.slug}` : `/cagar-budaya/${item.slug}`;
  const featured = item.featured;

  return (
    <Link
      href={href}
      className={`group relative cursor-pointer overflow-hidden bg-[#dadada] ${className}`}
    >
      {/* Background image with slow hover zoom */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="zoom-img h-full w-full object-cover"
      />

      {/* Scrim overlay (darkens on hover via globals.css) */}
      <div
        className={`scrim-overlay absolute inset-0 flex flex-col justify-end ${
          featured ? "p-10" : "p-8"
        }`}
      >
        <span className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/70">
          {item.label}
        </span>

        {featured ? (
          <>
            <h2 className="mb-2 font-serif text-[40px] font-semibold leading-[1.2] text-white">
              {item.title}
            </h2>
            <div className="h-px w-8 bg-gold transition-all duration-500 group-hover:w-16" />
          </>
        ) : (
          <h3 className="font-serif text-[22px] font-semibold leading-[1.4] text-white">
            {item.title}
          </h3>
        )}
      </div>
    </Link>
  );
}
