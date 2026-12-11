import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export function VentasView() {
  return (
    <>
      <PageHeader
        title="Ventas"
        description="Registrá y seguí las ventas de todos tus canales."
      />
      <EmptyState message="Todavía no hay ventas registradas." />
    </>
  );
}
