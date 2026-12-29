/** Los cuatro números de arriba de la pantalla de ventas. */
import { StatStrip } from "@/components/ui/stat-strip";
import { formatCurrency } from "@/lib/format";
import { isActive } from "../calc";
import type { Sale } from "../types";

/**
 * Indicadores de las ventas (las canceladas no cuentan): cantidad, facturado,
 * ticket promedio y lo pendiente de cobro (resaltado si hay).
 */
export function SalesSummary({ sales }: { sales: Sale[] }) {
  const active = sales.filter(isActive);
  const billed = active.reduce((sum, s) => sum + s.total, 0);
  const average = active.length > 0 ? billed / active.length : 0;
  const pending = active.filter((s) => s.status === "pendiente");
  const pendingAmount = pending.reduce((sum, s) => sum + s.total, 0);

  return (
    <StatStrip
      items={[
        { label: "Ventas", value: active.length.toLocaleString("es-AR") },
        { label: "Facturado", value: formatCurrency(billed) },
        { label: "Ticket promedio", value: formatCurrency(average) },
        {
          label: `Pendiente de cobro (${pending.length})`,
          value: formatCurrency(pendingAmount),
          highlight: pending.length > 0,
        },
      ]}
    />
  );
}
