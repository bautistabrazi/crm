import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export function MetricasView() {
  return (
    <>
      <PageHeader
        title="Métricas"
        description="Indicadores clave de tu negocio."
      />
      <EmptyState message="Las métricas aparecerán cuando registres ventas." />
    </>
  );
}
