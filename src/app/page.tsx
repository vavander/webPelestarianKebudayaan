import { Navbar } from "@/components/public/navbar";
import { NewsCarousel } from "@/components/public/news-carousel";
import { HeritageCompact } from "@/components/public/heritage-compact";
import { InstagramFeed } from "@/components/public/instagram-feed";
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
        <section className="mx-auto max-w-container-max px-margin-mobile py-stack-md lg:px-margin-desktop">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeritageCompact cagarBudaya={cagarBudaya} opk={opkItems} />
            </div>
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-end border-b border-[#E6E6E6] pb-3">
                <h2 className="font-serif text-2xl font-semibold text-[#1a1c1c]">
                  Ikuti Kami
                </h2>
              </div>
              <InstagramFeed />
            </div>
          </div>
        </section>
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
