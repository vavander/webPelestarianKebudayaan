import Link from "next/link";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const INFO_LINKS = [
  { label: "Arsip Digital", href: "/explore" },
  { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
  { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/kp.kebudayaan_gorontalo/",
    Icon: InstagramIcon,
  },
  { label: "Facebook", href: "#", Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="grid w-full grid-cols-1 gap-12 bg-[#0F0F0F] px-5 py-[80px] text-white md:grid-cols-12 md:px-12">
      {/* Column 1 — brand */}
      <div className="md:col-span-5">
        <div className="mb-6 font-serif text-base uppercase leading-tight tracking-wide text-white">
          Kantor Pelestarian Kebudayaan Gorontalo
        </div>
        <p className="mb-10 max-w-sm text-[16px] leading-relaxed text-white/50">
          Lembaga pelestari kebudayaan di bawah naungan Kementerian Kebudayaan
          Republik Indonesia untuk wilayah XVII. Berkomitmen pada dokumentasi
          digital dan pelestarian fisik.
        </p>
        <div className="flex gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-gold hover:text-gold"
            >
              <s.Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Column 2 — information */}
      <div className="md:col-span-3">
        <h4 className="mb-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
          Informasi
        </h4>
        <ul className="flex flex-col gap-4">
          {INFO_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[16px] text-white/70 transition-all hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Column 3 — contact */}
      <div className="md:col-span-4">
        <h4 className="mb-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
          Kontak Kami
        </h4>
        <p className="text-[16px] leading-loose text-white/70">
          Jl. Kebudayaan No. 17
          <br />
          Kota Gorontalo, Indonesia 96115
          <br />
          (0435) 123-456
        </p>
      </div>

      {/* Bottom copyright */}
      <div className="mt-12 border-t border-white/5 pt-8 text-center md:col-span-12">
        <p className="text-[10px] tracking-[0.1em] text-white/30">
          © 2024 BALAI PELESTARIAN KEBUDAYAAN WILAYAH XVII. KEMENTERIAN
          KEBUDAYAAN REPUBLIK INDONESIA.
        </p>
      </div>
    </footer>
  );
}
