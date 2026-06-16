import { Navbar } from "@/components/public/navbar";
import { NewsCarousel } from "@/components/public/news-carousel";
import { HeritageExplorer } from "@/components/public/heritage-explorer";
import { NewsletterSection } from "@/components/public/newsletter-section";
import { Footer } from "@/components/public/footer";
import type { HeritageItem } from "@/lib/mock/heritage";
import type { NewsItem } from "@/lib/mock/news";
import { listPublishedCagarBudaya } from "@/server/queries/cagar-budaya";
import { listPublishedOpk } from "@/server/queries/opk";
import { listPublishedNews } from "@/server/queries/news";

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// Always reflect the latest published content.
export const dynamic = "force-dynamic";

function placeholder(slug: string) {
  return `https://picsum.photos/seed/${slug}/900/700`;
}

export default async function HomePage() {
  const [cagar, opk, news] = await Promise.all([
    listPublishedCagarBudaya(5),
    listPublishedOpk(5),
    listPublishedNews(10),
  ]);

  const newsItems: NewsItem[] = news.map((n) => ({
    id: n.id,
    title: n.title,
    day: String(n.date.getDate()).padStart(2, "0"),
    month: MONTHS[n.date.getMonth()],
    year: String(n.date.getFullYear()),
    imageUrl: n.image || `https://picsum.photos/seed/${n.slug}/800/1000`,
    href: `/berita/${n.slug}`,
  }));

  const cagarBudaya: HeritageItem[] = cagar.map((c) => ({
    slug: c.slug,
    title: c.title,
    label: [c.province, c.city].filter(Boolean)[0] || "Cagar Budaya",
    type: "cagar-budaya",
    imageUrl: c.heroImage || placeholder(c.slug),
  }));

  const opkItems: HeritageItem[] = opk.map((o) => ({
    slug: o.slug,
    title: o.title,
    label: o.category || "OPK",
    type: "opk",
    imageUrl: o.heroImage || placeholder(o.slug),
  }));

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {newsItems.length > 0 && <NewsCarousel items={newsItems} />}
        <HeritageExplorer
          cagarBudaya={cagarBudaya}
          opk={opkItems}
          showSearch={false}
        />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
