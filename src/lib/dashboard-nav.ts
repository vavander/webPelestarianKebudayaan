export interface NavItem {
  label: string; // sidebar label
  title: string; // top-bar page title
  icon: string; // Material Symbols name
  href: string;
}

export const SUPER_ADMIN_NAV: NavItem[] = [
  {
    label: "Dashboard",
    title: "Ringkasan Sistem",
    icon: "dashboard",
    href: "/super-admin/dashboard",
  },
  {
    label: "Manajemen Akun Admin",
    title: "Manajemen Akun Admin",
    icon: "manage_accounts",
    href: "/super-admin/admins",
  },
  {
    label: "Aktivitas Log",
    title: "Aktivitas Sistem",
    icon: "history",
    href: "/super-admin/logs",
  },
  {
    label: "Pengaturan",
    title: "Pengaturan",
    icon: "settings",
    href: "/super-admin/settings",
  },
];

export const ADMIN_NAV: NavItem[] = [
  {
    label: "Dashboard",
    title: "Ringkasan CMS",
    icon: "dashboard",
    href: "/admin/dashboard",
  },
  {
    label: "Cagar Budaya",
    title: "Kelola Cagar Budaya",
    icon: "account_balance",
    href: "/admin/cagar-budaya",
  },
  {
    label: "OPK",
    title: "Kelola OPK",
    icon: "diversity_3",
    href: "/admin/opk",
  },
  {
    label: "Berita",
    title: "Kelola Berita",
    icon: "feed",
    href: "/admin/berita",
  },
];
