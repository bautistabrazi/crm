/** Los cuatro números de arriba de la pantalla de contactos. */
import { StatStrip } from "@/components/ui/stat-strip";
import type { Contact } from "../types";

/** Número con separador de miles. */
const count = (n: number) => n.toLocaleString("es-AR");

/**
 * Franja con el resumen de la cartera: total, clientes, proveedores y cuántos
 * no tienen ni teléfono ni email (resaltado, porque no hay cómo contactarlos).
 */
export function ContactsSummary({ contacts }: { contacts: Contact[] }) {
  const customers = contacts.filter((c) => c.kind === "cliente").length;
  const suppliers = contacts.length - customers;
  const unreachable = contacts.filter((c) => !c.email && !c.phone).length;

  return (
    <StatStrip
      items={[
        { label: "Contactos", value: count(contacts.length) },
        { label: "Clientes", value: count(customers) },
        { label: "Proveedores", value: count(suppliers) },
        {
          label: "Sin teléfono ni email",
          value: count(unreachable),
          highlight: unreachable > 0,
        },
      ]}
    />
  );
}
