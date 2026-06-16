import { notFound } from "next/navigation";

import { ContentForm } from "@/components/dashboard/content/content-form";
import { updateCagarBudayaAction } from "@/server/actions/cagar-budaya";
import { getCagarBudayaById } from "@/server/queries/cagar-budaya";

export default async function EditCagarBudayaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getCagarBudayaById(id);
  if (!record) notFound();

  return (
    <ContentForm
      kind="cagar-budaya"
      mode="edit"
      action={updateCagarBudayaAction}
      defaults={record}
    />
  );
}
