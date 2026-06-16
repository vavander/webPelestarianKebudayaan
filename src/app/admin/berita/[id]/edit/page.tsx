import { notFound } from "next/navigation";

import { NewsForm } from "@/components/dashboard/content/news-form";
import { updateNewsAction } from "@/server/actions/news";
import { getNewsById } from "@/server/queries/news";

export default async function EditBeritaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const r = await getNewsById(id);
  if (!r) notFound();

  return (
    <NewsForm
      mode="edit"
      action={updateNewsAction}
      defaults={{
        id: r.id,
        title: r.title,
        description: r.description,
        image: r.image,
        date: r.date.toISOString().slice(0, 10),
      }}
    />
  );
}
