import { ContentForm } from "@/components/dashboard/content/content-form";
import { createCagarBudayaAction } from "@/server/actions/cagar-budaya";

export default function TambahCagarBudayaPage() {
  return (
    <ContentForm kind="cagar-budaya" mode="new" action={createCagarBudayaAction} />
  );
}
