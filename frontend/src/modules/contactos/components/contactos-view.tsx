import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export function ContactosView() {
  return (
    <>
      <PageHeader
        title="Clientes y proveedores"
        description="Administrá tu cartera de clientes y proveedores."
      />
      <EmptyState message="Todavía no hay contactos cargados." />
    </>
  );
}
