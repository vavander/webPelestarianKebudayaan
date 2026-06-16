import { notFound } from "next/navigation";

import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { HeritageDetail } from "@/components/public/heritage-detail";
import { getPublishedCagarBudayaBySlug } from "@/server/queries/cagar-budaya";
import { incrementCagarBudayaViews } from "@/server/services/views";

export const dynamic = "force-dynamic";

export default async function CagarBudayaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = await getPublishedCagarBudayaBySlug(slug);
  if (!r) notFound();
  await incrementCagarBudayaViews(r.id);

  return (
    <>
      <Navbar />
      <HeritageDetail
        eyebrow="Cagar Budaya"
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
