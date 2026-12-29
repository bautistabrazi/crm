/** Tabla con la lista de ventas. */
import { RowActions } from "@/components/ui/row-actions";
import { channelLabels } from "@/config/labels";
import { cn } from "@/lib/cn";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Contact } from "@/modules/contactos";
import { isActive } from "../calc";
import type { Sale } from "../types";
import { StatusBadge } from "./status-badge";

interface SalesTableProps {
  /** Ventas a mostrar, ya filtradas y ordenadas. */
  sales: Sale[];
  /** Para mostrar el nombre del cliente de cada venta. */
  contacts: Contact[];
  /** Se llama al tocar el lápiz de una fila. */
  onEdit: (sale: Sale) => void;
  /** Se llama al tocar el tacho de una fila. */
  onDelete: (sale: Sale) => void;
}

/** Resumen corto de los productos: "2 × Taza y 1 más". */
function describeItems(sale: Sale): string {
  const [first, ...rest] = sale.items;
  if (!first) return "—";
  const main = first.quantity > 1 ? `${first.quantity} × ${first.description}` : first.description;
  return rest.length > 0 ? `${main} y ${rest.length} más` : main;
}

/** Dibuja la tabla. Las canceladas muestran el total tachado. */
export function SalesTable({ sales, contacts, onEdit, onDelete }: SalesTableProps) {
  // Diccionario id → nombre, para buscar rápido el cliente de cada venta.
  const contactName = new Map(contacts.map((c) => [c.id, c.name]));

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-muted">
          <tr className="border-b border-border">
            <th className="px-5 py-3 font-medium">Nº</th>
            <th className="px-5 py-3 font-medium">Fecha</th>
            <th className="px-5 py-3 font-medium">Cliente</th>
            <th className="px-5 py-3 font-medium">Canal</th>
            <th className="px-5 py-3 font-medium">Productos</th>
            <th className="px-5 py-3 font-medium">Estado</th>
            <th className="px-5 py-3 text-right font-medium">Total</th>
            <th className="relative w-24 px-5 py-3">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => {
            const customer = sale.customerId ? contactName.get(sale.customerId) : undefined;
            return (
              <tr
                key={sale.id}
                className="border-b border-border transition-colors last:border-0 hover:bg-background/70"
              >
                <td className="px-5 py-3.5 text-muted tabular-nums">#{sale.number}</td>
                <td className="px-5 py-3.5 whitespace-nowrap">{formatDate(sale.date)}</td>
                <td className="px-5 py-3.5 font-medium">
                  {customer ??
                    (sale.customerName ? (
                      <>
                        {sale.customerName}
                        <span className="block text-xs font-normal text-muted">Ocasional</span>
                      </>
                    ) : (
                      <span className="font-normal text-muted">
                        {sale.customerId ? "Cliente eliminado" : "Consumidor final"}
                      </span>
                    ))}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap">{channelLabels[sale.channel]}</td>
                <td className="max-w-72 truncate px-5 py-3.5" title={sale.items.map((i) => `${i.quantity} × ${i.description}`).join("\n")}>
                  {describeItems(sale)}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={sale.status} />
                </td>
                <td
                  className={cn(
                    "px-5 py-3.5 text-right font-display text-base font-medium whitespace-nowrap tabular-nums",
                    !isActive(sale) && "text-muted line-through",
                  )}
                >
                  {formatCurrency(sale.total)}
                </td>
                <td className="px-3 py-2">
                  <RowActions
                    name={`la venta #${sale.number}`}
                    onEdit={() => onEdit(sale)}
                    onDelete={() => onDelete(sale)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
