import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export function ProductosView() {
  return (
    <>
      <PageHeader
        title="Productos"
        description="Catálogo, precios, costos y stock."
      />
      <EmptyState message="Todavía no hay productos cargados." />
    </>
  );
}
