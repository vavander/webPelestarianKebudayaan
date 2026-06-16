import { NewsForm } from "@/components/dashboard/content/news-form";
import { createNewsAction } from "@/server/actions/news";

export default function TambahBeritaPage() {
  return <NewsForm mode="new" action={createNewsAction} />;
}
