import {
  ContentList,
  type ContentRow,
} from "@/components/dashboard/content/content-list";
import { listAllNews } from "@/server/queries/news";
import { deleteNewsAction } from "@/server/actions/news";

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function KelolaBeritaPage() {
  const records = await listAllNews();

  const items: ContentRow[] = records.map((r) => ({
    id: r.id,
    name: r.title,
    secondary: dateFmt.format(r.date),
    status: r.status === "PUBLISHED" ? "Published" : "Draft",
    date: dateFmt.format(r.createdAt),
    thumbnailUrl: r.image || `https://picsum.photos/seed/${r.slug}/160/96`,
  }));

  return (
    <ContentList
      eyebrow="PUBLIKASI"
      title="Kelola Berita"
      addLabel="TAMBAH BERITA"
      addHref="/admin/berita/new"
      basePath="/admin/berita"
      secondaryLabel="Tanggal"
      items={items}
      deleteAction={deleteNewsAction}
      showPreview={false}
    />
  );
}
