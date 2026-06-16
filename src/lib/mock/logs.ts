// Mock system activity logs for the Super User screen. Replace with DB later.

export interface SystemLog {
  timestamp: string;
  user: string;
  role: string;
  roleVariant: "primary" | "muted";
  action: string;
  actionTone: "secondary" | "error";
  description: string;
  ip: string;
  status: "Berhasil" | "Ditolak";
}

export const SYSTEM_LOGS: SystemLog[] = [
  {
    timestamp: "24 Okt 2023, 14:22:10",
    user: "Ahmad Fauzi",
    role: "Administrator",
    roleVariant: "primary",
    action: "LOGIN_SUCCESS",
    actionTone: "secondary",
    description: "Sesi login dimulai via Dashboard Utama.",
    ip: "192.168.1.45",
    status: "Berhasil",
  },
  {
    timestamp: "24 Okt 2023, 13:45:02",
    user: "Siti Aminah",
    role: "Kurator",
    roleVariant: "muted",
    action: "DATA_UPDATE",
    actionTone: "secondary",
    description: "Mengubah metadata artefak 'Prasasti Kedukan Bukit'.",
    ip: "10.0.4.122",
    status: "Berhasil",
  },
  {
    timestamp: "24 Okt 2023, 11:15:30",
    user: "Bambang S.",
    role: "IT Support",
    roleVariant: "muted",
    action: "UNAUTHORIZED_ACCESS",
    actionTone: "error",
    description: "Percobaan akses ke modul konfigurasi server tanpa izin.",
    ip: "172.16.0.89",
    status: "Ditolak",
  },
  {
    timestamp: "24 Okt 2023, 09:02:18",
    user: "Ahmad Fauzi",
    role: "Administrator",
    roleVariant: "primary",
    action: "EXPORT_EXCEL",
    actionTone: "secondary",
    description: "Export daftar inventaris wilayah XVII periode Q3.",
    ip: "192.168.1.45",
    status: "Berhasil",
  },
  {
    timestamp: "23 Okt 2023, 17:55:40",
    user: "Dewi Lestari",
    role: "Staff Arkiv",
    roleVariant: "muted",
    action: "FILE_UPLOAD",
    actionTone: "secondary",
    description:
      "Unggah dokumen pemindaian foto sejarah Candi Borobudur (12 berkas).",
    ip: "192.168.2.11",
    status: "Berhasil",
  },
];
