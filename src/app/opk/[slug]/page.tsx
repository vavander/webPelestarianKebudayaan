import { notFound } from "next/navigation";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { HeritageDetail } from "@/components/public/heritage-detail";
import { getPublishedOpkBySlug } from "@/server/queries/opk";
import { incrementOpkViews } from "@/server/services/views";

export const dynamic = "force-dynamic";

export default async function OpkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = await getPublishedOpkBySlug(slug);
  if (!r) notFound();
  await incrementOpkViews(r.id);

  return (
    <>
      <Navbar />
      <HeritageDetail
        eyebrow="Objek Pemajuan Kebudayaan"
        title={r.title}
        location={[r.city, r.province].filter(Boolean).join(", ")}
        description={r.fullDescription || r.shortDescription}
        heroImage={r.heroImage}
        youtubeUrl={r.youtubeUrl}
        sketchfabUrl={r.sketchfabUrl}
        latitude={r.latitude}
        longitude={r.longitude}
        gallery={r.galleries.map((g) => g.imageUrl)}
      />
      <Footer />
    </>
  );
}
