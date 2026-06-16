"use client";

import { useState } from "react";

import type { NavItem } from "@/lib/dashboard-nav";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { DashboardFooter } from "./dashboard-footer";

export function DashboardShell({
  items,
  user,
  roleLabel,
  children,
}: {
  items: NavItem[];
  user: { fullName: string };
  roleLabel: string;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface text-on-surface">
      {/* Desktop sidebar (fixed) */}
      <aside className="fixed inset-y-0 z-50 hidden w-64 border-r border-outline-variant/10 md:flex md:flex-col">
        <Sidebar items={items} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64">
            <Sidebar items={items} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex flex-1 flex-col md:ml-64">
        <Topbar
          items={items}
          user={user}
          roleLabel={roleLabel}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main className="flex-1">{children}</main>
        <DashboardFooter />
      </div>
    </div>
  );
}
