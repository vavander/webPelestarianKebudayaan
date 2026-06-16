import { notFound } from "next/navigation";

import { HeritageDetail } from "@/components/public/heritage-detail";
import { getCagarBudayaById } from "@/server/queries/cagar-budaya";

export default async function CagarBudayaPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const r = await getCagarBudayaById(id);
  if (!r) notFound();

  return (
    <div>
      <div className="bg-primary px-6 py-3 text-center font-label-caps text-label-caps tracking-widest text-on-primary">
        MODE PRATINJAU — {r.status === "PUBLISHED" ? "Sudah dipublikasikan" : "Draf"}
      </div>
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
      />
    </div>
  );
}
