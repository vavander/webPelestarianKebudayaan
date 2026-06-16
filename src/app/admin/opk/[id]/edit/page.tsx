import { notFound } from "next/navigation";

import { ContentForm } from "@/components/dashboard/content/content-form";
import { updateOpkAction } from "@/server/actions/opk";
import { getOpkById } from "@/server/queries/opk";

export default async function EditOpkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getOpkById(id);
  if (!record) notFound();

  return (
    <ContentForm kind="opk" mode="edit" action={updateOpkAction} defaults={record} />
  );
}
