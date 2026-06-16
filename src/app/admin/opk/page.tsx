import {
  ContentList,
  type ContentRow,
} from "@/components/dashboard/content/content-list";
import { listAllOpk } from "@/server/queries/opk";
import { deleteOpkAction } from "@/server/actions/opk";

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function KelolaOpkPage() {
  const records = await listAllOpk();

  const items: ContentRow[] = records.map((r) => ({
    id: r.id,
    name: r.title,
    secondary: r.category || "-",
    status: r.status === "PUBLISHED" ? "Published" : "Draft",
    date: dateFmt.format(r.createdAt),
    thumbnailUrl: r.heroImage || `https://picsum.photos/seed/${r.id}/160/96`,
  }));

  return (
    <ContentList
      eyebrow="OBJEK PEMAJUAN KEBUDAYAAN"
      title="Kelola OPK"
      addLabel="TAMBAH OPK"
      addHref="/admin/opk/new"
      basePath="/admin/opk"
      secondaryLabel="Kategori"
      items={items}
      deleteAction={deleteOpkAction}
    />
  );
}
