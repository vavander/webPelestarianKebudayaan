// Mock data for the Super User dashboard. Replace with DB queries later.

export interface StatCard {
  label: string;
  value: string;
  icon: string;
  filledIcon?: boolean;
  note: string;
  noteIcon?: string;
  noteTone?: "secondary" | "outline" | "danger";
}

export const SUPER_ADMIN_STATS: StatCard[] = [
  {
    label: "Total Admin",
    value: "42",
    icon: "group",
    filledIcon: true,
    note: "+3 bulan ini",
    noteIcon: "trending_up",
    noteTone: "secondary",
  },
  {
    label: "Akun Baru",
    value: "12",
    icon: "person_add",
    note: "Target: 15 per bulan",
    noteTone: "outline",
  },
  {
    label: "Aktivitas Login",
    value: "856",
    icon: "login",
    note: "2 gagal (cek log)",
    noteIcon: "warning",
    noteTone: "danger",
  },
  {
    label: "Aktivitas Terkini",
    value: "1,240",
    icon: "dynamic_feed",
    note: "Update terakhir: 2m lalu",
    noteTone: "secondary",
  },
];

export type ActivityStatus = "Berhasil" | "Ditolak" | "Pending";

export interface ActivityRow {
  date: string;
  time: string;
  action: string;
  actor: string;
  actorInitials?: string;
  actorTone?: "primary" | "secondary";
  actorSystem?: boolean;
  target: string;
  status: ActivityStatus;
}

export const RECENT_ACTIVITY: ActivityRow[] = [
  {
    date: "14 Okt 2023",
    time: "14:23:05 WIB",
    action: "RESET_PASSWORD",
    actor: "Ahmad Kurniawan",
    actorInitials: "AK",
    actorTone: "primary",
    target: "Budi Santoso",
    status: "Berhasil",
  },
  {
    date: "14 Okt 2023",
    time: "13:10:42 WIB",
    action: "UPDATE_ROLE",
    actor: "Siti Pertiwi",
    actorInitials: "SP",
    actorTone: "secondary",
    target: "Dian Sastro",
    status: "Berhasil",
  },
  {
    date: "14 Okt 2023",
    time: "11:05:15 WIB",
    action: "FAILED_LOGIN",
    actor: "System Security",
    actorSystem: true,
    target: "Unknown (IP: 182.x.x.x)",
    status: "Ditolak",
  },
  {
    date: "14 Okt 2023",
    time: "09:45:00 WIB",
    action: "CREATE_USER",
    actor: "Ahmad Kurniawan",
    actorInitials: "AK",
    actorTone: "primary",
    target: "Gilang Ramadhan",
    status: "Berhasil",
  },
  {
    date: "13 Okt 2023",
    time: "22:15:33 WIB",
    action: "DELETE_LOG",
    actor: "Ahmad Kurniawan",
    actorInitials: "AK",
    actorTone: "primary",
    target: "Log Archives 2022",
    status: "Pending",
  },
];
