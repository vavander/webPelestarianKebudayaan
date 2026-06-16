"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavItem } from "@/lib/dashboard-nav";
import { MaterialIcon } from "@/components/public/material-icon";
import { logoutAction } from "@/server/actions/auth";

export function Sidebar({
  items,
  onNavigate,
}: {
  items: NavItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-primary text-on-primary">
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo.png"
          alt="Logo"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
          className="h-9 w-9 shrink-0 object-contain"
        />
        <span className="font-serif text-sm font-bold uppercase leading-tight tracking-wide text-on-tertiary">
          Kantor Pelestarian Kebudayaan Gorontalo
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center rounded-lg px-4 py-3 transition-colors ${
                active
                  ? "bg-tertiary-container text-heritage-gold-deep"
                  : "text-on-tertiary/70 hover:bg-white/5 hover:text-on-tertiary"
              }`}
            >
              <MaterialIcon name={item.icon} className="mr-3" filled={active} />
              <span className="font-nav-link text-nav-link">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-white/10 p-4">
        <form action={logoutAction}>
          <button
            type="submit"
            className="group flex w-full items-center rounded-lg px-4 py-3 text-error-accent transition-colors hover:bg-error/10"
          >
            <MaterialIcon name="logout" className="mr-3" />
            <span className="font-nav-link text-nav-link">Logout</span>
          </button>
        </form>
      </div>
    </div>
  );
}
