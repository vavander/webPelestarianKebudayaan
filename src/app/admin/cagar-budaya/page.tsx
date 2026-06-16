import {
  ContentList,
  type ContentRow,
} from "@/components/dashboard/content/content-list";
import { listAllCagarBudaya } from "@/server/queries/cagar-budaya";
import { deleteCagarBudayaAction } from "@/server/actions/cagar-budaya";

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function KelolaCagarBudayaPage() {
  const records = await listAllCagarBudaya();

  const items: ContentRow[] = records.map((r) => ({
    id: r.id,
    name: r.title,
    secondary: [r.city, r.province].filter(Boolean).join(", ") || "-",
    status: r.status === "PUBLISHED" ? "Published" : "Draft",
    date: dateFmt.format(r.createdAt),
    thumbnailUrl: r.heroImage || `https://picsum.photos/seed/${r.id}/160/96`,
  }));

  return (
    <ContentList
      eyebrow="ADMINISTRASI ARSIP"
      title="Kelola Cagar Budaya"
      addLabel="TAMBAH CAGAR BUDAYA"
      addHref="/admin/cagar-budaya/new"
      basePath="/admin/cagar-budaya"
      secondaryLabel="Lokasi"
      items={items}
      deleteAction={deleteCagarBudayaAction}
    />
  );
}
