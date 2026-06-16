// Mock data for the Admin CMS dashboard. Replace with DB queries later.

export interface CmsStat {
  label: string;
  value: string;
  icon: string;
  badge: string;
  badgeTone: "up" | "flat";
  sub: string;
}

export const CMS_STATS: CmsStat[] = [
  {
    label: "Total Cagar Budaya",
    value: "1,248",
    icon: "castle",
    badge: "+12%",
    badgeTone: "up",
    sub: "Situs, Bangunan, & Kawasan",
  },
  {
    label: "Total OPK",
    value: "3,502",
    icon: "history_edu",
    badge: "+5%",
    badgeTone: "up",
    sub: "Objek Pemajuan Kebudayaan",
  },
  {
    label: "Total Galeri",
    value: "84",
    icon: "gallery_thumbnail",
    badge: "0%",
    badgeTone: "flat",
    sub: "Koleksi Digital Aktif",
  },
  {
    label: "Total Virtual Tour",
    value: "12",
    icon: "vrpano",
    badge: "+24%",
    badgeTone: "up",
    sub: "Pengalaman Imersif",
  },
];

export interface CmsActivity {
  date: string;
  activity: string;
  type: string;
  status: "Selesai" | "Dalam Proses" | "Tertunda";
}

export const CMS_ACTIVITY: CmsActivity[] = [
  {
    date: "24 Okt 2024",
    activity: "Registrasi Situs Candi Muaro Jambi",
    type: "Cagar Budaya",
    status: "Selesai",
  },
  {
    date: "23 Okt 2024",
    activity: "Pembaruan Metadata Tari Piring",
    type: "OPK",
    status: "Dalam Proses",
  },
  {
    date: "22 Okt 2024",
    activity: "Upload Foto Virtual Tour Benteng",
    type: "Virtual Tour",
    status: "Selesai",
  },
  {
    date: "20 Okt 2024",
    activity: "Verifikasi Data Naskah Kuno",
    type: "Galeri",
    status: "Tertunda",
  },
];

export const CMS_DISTRIBUTION = [
  { region: "Sumatera Utara", pct: 42, bar: "bg-heritage-gold-deep" },
  { region: "Riau", pct: 28, bar: "bg-primary" },
  { region: "Kepulauan Riau", pct: 30, bar: "bg-secondary" },
];
