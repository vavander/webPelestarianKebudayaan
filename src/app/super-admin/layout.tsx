import { requireSuperUser } from "@/lib/rbac";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SUPER_ADMIN_NAV } from "@/lib/dashboard-nav";

// Server component: authoritative SUPER_USER guard for the whole /super-admin tree.
export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireSuperUser();

  return (
    <DashboardShell
      items={SUPER_ADMIN_NAV}
      user={{ fullName: user.fullName }}
      roleLabel="Super Administrator"
    >
      {children}
    </DashboardShell>
  );
}
