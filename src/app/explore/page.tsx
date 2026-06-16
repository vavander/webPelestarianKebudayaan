import { Navbar } from "@/components/public/navbar";
import { HeritageExplorer } from "@/components/public/heritage-explorer";
import { Footer } from "@/components/public/footer";
import type { HeritageItem } from "@/lib/mock/heritage";
import { listPublishedCagarBudaya } from "@/server/queries/cagar-budaya";
import { listPublishedOpk } from "@/server/queries/opk";

export const dynamic = "force-dynamic";

function placeholder(slug: string) {
  return `https://picsum.photos/seed/${slug}/900/700`;
}

export default async function ExplorePage() {
  const [cagar, opk] = await Promise.all([
    listPublishedCagarBudaya(50),
    listPublishedOpk(50),
  ]);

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
        <header className="bg-[#0F0F0F] px-margin-mobile py-12 text-white lg:px-margin-desktop">
          <div className="mx-auto max-w-container-max">
            <div className="mb-3 h-[2px] w-16 bg-heritage-gold-deep" />
            <h1 className="font-serif text-[32px] font-semibold sm:text-headline-xl">
              Jelajahi Warisan
            </h1>
            <p className="mt-3 max-w-2xl text-white/70">
              Telusuri Cagar Budaya dan Objek Pemajuan Kebudayaan (OPK) yang
              telah dipublikasikan. Gunakan tab untuk berpindah kategori dan
              kolom pencarian untuk menyaring.
            </p>
          </div>
        </header>
        <HeritageExplorer cagarBudaya={cagarBudaya} opk={opkItems} />
      </main>
      <Footer />
    </>
  );
}
