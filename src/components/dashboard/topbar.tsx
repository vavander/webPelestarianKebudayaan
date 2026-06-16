"use client";

import { usePathname } from "next/navigation";

import type { NavItem } from "@/lib/dashboard-nav";
import { MaterialIcon } from "@/components/public/material-icon";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function Topbar({
  items,
  user,
  roleLabel,
  onMenuClick,
}: {
  items: NavItem[];
  user: { fullName: string };
  roleLabel: string;
  onMenuClick: () => void;
}) {
  const pathname = usePathname();
  const current = items.find((i) => pathname.startsWith(i.href));
  const title = current?.title ?? "Dashboard";

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-border-subtle bg-white px-margin-mobile md:px-margin-tablet lg:px-10">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Buka menu"
          onClick={onMenuClick}
          className="text-primary md:hidden"
        >
          <MaterialIcon name="menu" />
        </button>
        <h1 className="hidden font-headline-md text-headline-md text-primary md:block">
          {title}
        </h1>
      </div>

      <div className="flex items-center space-x-6">
        <div className="group relative hidden cursor-pointer sm:block">
          <MaterialIcon
            name="notifications"
            className="text-outline transition-colors hover:text-primary"
          />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border-2 border-white bg-error-accent" />
        </div>
        <div className="flex items-center gap-3 border-l border-border-subtle pl-4">
          <div className="hidden text-right sm:block">
            <p className="font-nav-link text-nav-link font-bold text-primary">
              {user.fullName}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-tighter text-outline">
              {roleLabel}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-heritage-gold-deep bg-surface-container-highest text-[12px] font-bold text-primary">
            {initials(user.fullName) || (
              <MaterialIcon name="person" className="text-primary" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
