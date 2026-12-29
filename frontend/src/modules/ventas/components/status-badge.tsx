/** Etiqueta de color con el estado de una venta. */
import { cn } from "@/lib/cn";
import { saleStatusLabels } from "../labels";
import type { SaleStatus } from "../types";

/** Colores de cada estado. */
const styles: Record<SaleStatus, string> = {
  pendiente: "bg-warning-soft text-warning",
  pagada: "bg-accent-soft text-accent-strong",
  enviada: "bg-background text-foreground ring-1 ring-border",
  entregada: "bg-accent text-accent-foreground",
  cancelada: "bg-danger-soft text-danger",
};

/** Dibuja la etiqueta del estado (ej: "Pagada" en verde). */
export function StatusBadge({ status }: { status: SaleStatus }) {
  return (
    <span
      className={cn("rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap", styles[status])}
    >
      {saleStatusLabels[status]}
    </span>
  );
}
