import { ContentForm } from "@/components/dashboard/content/content-form";
import { createOpkAction } from "@/server/actions/opk";

export default function TambahOpkPage() {
  return <ContentForm kind="opk" mode="new" action={createOpkAction} />;
}
