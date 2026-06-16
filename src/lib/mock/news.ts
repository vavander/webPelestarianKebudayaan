// Mock "Berita" (news) for the homepage carousel. Swap to DB later if needed.

export interface NewsItem {
  id: string;
  title: string;
  day: string;
  month: string;
  year: string;
  imageUrl: string;
  href: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "1",
    title: "Peluncuran Program Digitalisasi Cagar Budaya Gorontalo",
    day: "12",
    month: "Juni",
    year: "2026",
    imageUrl: "https://picsum.photos/seed/berita-digitalisasi/800/1000",
    href: "#",
  },
  {
    id: "2",
    title: "Festival Budaya Daerah Meriahkan Kota Gorontalo",
    day: "10",
    month: "Juni",
    year: "2026",
    imageUrl: "https://picsum.photos/seed/berita-festival/800/1000",
    href: "#",
  },
  {
    id: "3",
    title: "Restorasi Benteng Otanaha Tahap Akhir Resmi Dimulai",
    day: "09",
    month: "Mei",
    year: "2026",
    imageUrl: "https://picsum.photos/seed/berita-benteng/800/1000",
    href: "#",
  },
  {
    id: "4",
    title: "Workshop Pelestarian Tradisi Lisan untuk Generasi Muda",
    day: "28",
    month: "April",
    year: "2026",
    imageUrl: "https://picsum.photos/seed/berita-workshop/800/1000",
    href: "#",
  },
  {
    id: "5",
    title: "Pameran Songket & Tekstil Tradisional Sukses Digelar",
    day: "15",
    month: "April",
    year: "2026",
    imageUrl: "https://picsum.photos/seed/berita-songket/800/1000",
    href: "#",
  },
];
