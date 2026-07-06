import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { MaterialIcon } from "@/components/public/material-icon";
import { ShareButtons } from "@/components/public/share-buttons";
import { getPublishedNewsBySlug } from "@/server/queries/news";
import { incrementNewsViews } from "@/server/services/views";

export const dynamic = "force-dynamic";

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = await getPublishedNewsBySlug(slug);
  if (!r) return { title: "Tidak ditemukan" };
  const description = r.description.slice(0, 160);
  const images = r.image ? [r.image] : [];
  return {
    title: r.title,
    description,
    openGraph: { title: r.title, description, images, type: "article" },
    twitter: { card: "summary_large_image", title: r.title, description, images },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = await getPublishedNewsBySlug(slug);
  if (!r) notFound();
  await incrementNewsViews(r.id);

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="relative flex h-[55vh] w-full items-end overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={r.image || `https://picsum.photos/seed/${r.slug}/1200/700`}
            alt={r.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative z-10 mx-auto w-full max-w-container-max px-margin-mobile pb-12 lg:px-margin-desktop">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-heritage-gold-deep">
              Berita
            </span>
            <div className="mb-4 mt-3 h-[2px] w-16 bg-heritage-gold-deep" />
            <h1 className="max-w-4xl font-serif text-[30px] font-semibold leading-tight text-white sm:text-headline-xl">
              {r.title}
            </h1>
            <div className="mt-4 flex items-center gap-2 text-white/80">
              <MaterialIcon name="calendar_today" className="text-sm" />
              <span>{dateFmt.format(r.date)}</span>
            </div>
            <div className="mt-6">
              <ShareButtons title={r.title} />
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="mx-auto max-w-3xl px-margin-mobile py-stack-md lg:px-0">
          <p className="whitespace-pre-line font-body-lg text-body-lg leading-relaxed text-on-surface/85">
            {r.description}
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
