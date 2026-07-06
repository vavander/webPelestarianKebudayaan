import Script from "next/script";

const IG_URL = "https://www.instagram.com/kp.kebudayaan_gorontalo/";
const IG_HANDLE = "kp.kebudayaan_gorontalo";

// Set NEXT_PUBLIC_INSTAGRAM_WIDGET_URL in .env to the LightWidget iframe URL,
// e.g. https://lightwidget.com/widgets/abcd1234.html
// When present, the real auto-updating feed is shown; otherwise a placeholder.
const WIDGET_URL = process.env.NEXT_PUBLIC_INSTAGRAM_WIDGET_URL;

// Placeholder thumbnails (shown only until the widget URL is configured).
const POSTS = [
  "https://picsum.photos/seed/ig-1/400",
  "https://picsum.photos/seed/ig-2/400",
  "https://picsum.photos/seed/ig-3/400",
  "https://picsum.photos/seed/ig-4/400",
  "https://picsum.photos/seed/ig-5/400",
  "https://picsum.photos/seed/ig-6/400",
];

function IgGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#E6E6E6] p-4">
      <a
        href={IG_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white">
          <IgGlyph className="h-5 w-5" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-[#1a1c1c]">@{IG_HANDLE}</p>
          <p className="text-xs text-[#747878]">Instagram</p>
        </div>
      </a>
      <a
        href={IG_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#0F0F0F] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-gold"
      >
        Ikuti
      </a>
    </div>
  );
}

function Cta() {
  return (
    <a
      href={IG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 border-t border-[#E6E6E6] p-4 text-sm font-semibold text-gold transition-colors hover:underline"
    >
      Lihat selengkapnya di Instagram
    </a>
  );
}

export function InstagramFeed() {
  // Real auto-updating feed (LightWidget) when configured.
  if (WIDGET_URL) {
    return (
      <div className="border border-[#E6E6E6] bg-white">
        <Header />
        <iframe
          src={WIDGET_URL}
          title="Instagram feed"
          scrolling="no"
          allowTransparency
          className="lightwidget-widget w-full"
          style={{ border: 0, overflow: "hidden", minHeight: 360 }}
        />
        <Script
          src="https://cdn.lightwidget.com/widgets/lightwidget.js"
          strategy="lazyOnload"
        />
        <Cta />
      </div>
    );
  }

  // Placeholder until a widget URL is provided.
  return (
    <div className="border border-[#E6E6E6] bg-white">
      <Header />
      <div className="grid grid-cols-3 gap-0.5">
        {POSTS.map((src, i) => (
          <a
            key={i}
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Postingan Instagram ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
              <IgGlyph className="h-6 w-6" />
            </div>
          </a>
        ))}
      </div>
      <Cta />
    </div>
  );
}
