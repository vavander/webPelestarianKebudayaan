// Mock admin accounts for the Super User management screen. Replace with DB later.

export interface AdminAccount {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  office: string;
  role: string;
  roleVariant: "primary" | "muted";
  active: boolean;
  createdAt: string;
  initials: string;
  avatarUrl?: string;
}

export const ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    id: "1",
    fullName: "Ahmad Subardjo",
    email: "a.subardjo@kemdikbud.go.id",
    office: "Pusat Balai XVII",
    role: "Super Admin",
    roleVariant: "primary",
    active: true,
    createdAt: "12 Okt 2023",
    initials: "AS",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ_Uu_jw_Fhv-T4AXBbqmHmbhZnbkrtVWsLFSQMeZzIKjz5XdsQAooESRYmoqexdoOenXXevFNNSd0ctih9y_8ry1IPw6I0rHHCO9c2nCtmIerQijFW1JR39Y_sz_KBdHtsQ_Gf7iTSUjU_lioOFWC7RUJ4BexxIKTlFgd5ifN73zuTvaJe-meD4f9lajDGsYzhyS9HrtdARNtAtYV3U89N4ORwipwOc8oInp2r8j9PgXVBQbYE5YyI2oAVHwxjHVkDWzsG7Bp8Gb_",
  },
  {
    id: "2",
    fullName: "Siti Rahayu",
    email: "siti.rahayu@kemdikbud.go.id",
    office: "Seksi Pelestarian",
    role: "Editor",
    roleVariant: "muted",
    active: true,
    createdAt: "15 Des 2023",
    initials: "SR",
  },
  {
    id: "3",
    fullName: "Bambang Susanto",
    email: "b.susanto@kemdikbud.go.id",
    office: "Unit Arkeologi",
    role: "Arsiparis",
    roleVariant: "muted",
    active: false,
    createdAt: "05 Jan 2024",
    initials: "BS",
  },
];
