import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export function ContabilidadView() {
  return (
    <>
      <PageHeader
        title="Contabilidad"
        description="Ingresos, egresos y resultados del período."
      />
      <EmptyState message="Todavía no hay movimientos registrados." />
    </>
  );
}
