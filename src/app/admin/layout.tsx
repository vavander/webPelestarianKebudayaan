import { requireAdmin } from "@/lib/rbac";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ADMIN_NAV } from "@/lib/dashboard-nav";

// Server component: ADMIN or SUPER_USER guard for the whole /admin tree.
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <DashboardShell
      items={ADMIN_NAV}
      user={{ fullName: user.fullName }}
      roleLabel={
        user.role === "SUPER_USER" ? "Super Administrator" : "Administrator"
      }
    >
      {children}
    </DashboardShell>
  );
}
