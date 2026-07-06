"use client";

import { useState } from "react";
import Link from "next/link";
import { MaterialIcon } from "./material-icon";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Jelajahi Warisan", href: "/explore" },
  { label: "Peta", href: "/peta" },
  { label: "Tentang Kami", href: "/tentang" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 flex h-16 w-full items-center justify-between bg-[#0F0F0F] px-5 md:px-6">
      {/* Logo */}
      <Link
        href="/"
        className="flex max-w-[70%] items-center gap-2 sm:max-w-none sm:gap-3"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.png"
          alt="Logo"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
          className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
        />
        <span className="font-serif text-xs font-bold uppercase leading-tight tracking-wide text-white sm:text-sm">
          Kantor Pelestarian Kebudayaan Gorontalo
        </span>
      </Link>

      {/* Right cluster: nav links + search (nav links beside the search icon) */}
      <div className="flex items-center gap-8 text-white">
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center">
          <button
            type="button"
            aria-label="Cari"
            className="p-2 transition-colors hover:text-gold"
          >
            <MaterialIcon name="search" className="text-[20px]" />
          </button>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-2 transition-colors hover:text-gold md:hidden"
          >
            <MaterialIcon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute left-0 top-16 flex w-full flex-col gap-1 bg-[#0F0F0F] px-5 pb-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 text-[13px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
