import Link from "next/link";
import { MaterialIcon } from "./material-icon";

const INFO_LINKS = [
  { label: "Arsip Digital", href: "/explore" },
  { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
  { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
];

const SOCIALS = [
  { name: "public", label: "Situs" },
  { name: "mail", label: "Email" },
  { name: "share", label: "Bagikan" },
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
        <div className="flex gap-6">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href="#"
              aria-label={s.label}
              className="text-white/40 transition-colors hover:text-gold"
            >
              <MaterialIcon name={s.name} className="text-[20px]" />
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
