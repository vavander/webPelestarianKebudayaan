import { AdminManager } from "@/components/dashboard/admins/admin-manager";
import type { AdminAccount } from "@/lib/mock/admins";
import { listAccounts } from "@/server/queries/users";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function AdminsPage() {
  const users = await listAccounts();

  const admins: AdminAccount[] = users.map((u) => ({
    id: u.id,
    fullName: u.fullName,
    email: u.email,
    phoneNumber: u.phoneNumber,
    office: u.officeName ?? "-",
    role: u.role === "SUPER_USER" ? "Super Admin" : "Admin",
    roleVariant: u.role === "SUPER_USER" ? "primary" : "muted",
    active: u.isActive,
    createdAt: dateFmt.format(u.createdAt),
    initials: initials(u.fullName),
  }));

  return <AdminManager admins={admins} />;
}
