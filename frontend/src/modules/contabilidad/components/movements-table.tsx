/**
 * Tabla de movimientos de Contabilidad: ventas cobradas (ingresos) y egresos.
 * Solo dibuja: los datos ya llegan filtrados y ordenados desde la pantalla.
 */
import { RowActions } from "@/components/ui/row-actions";
import { channelLabels, paymentMethodLabels } from "@/config/labels";
import { cn } from "@/lib/cn";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Contact } from "@/modules/contactos";
import { expenseCategoryShort } from "../labels";
import type { Expense, Movement } from "../types";

interface MovementsTableProps {
  /** Movimientos a mostrar, en el orden en que deben aparecer. */
  movements: Movement[];
  /** Para mostrar el nombre del proveedor de cada egreso. */
  contacts: Contact[];
  /** Se llama al tocar el lápiz de un egreso. */
  onEdit: (expense: Expense) => void;
  /** Se llama al tocar el tacho de un egreso. */
  onDelete: (expense: Expense) => void;
}

/**
 * Texto del recuadro que aparece al pasar el mouse por el monto de una venta:
 * total cobrado, comisión y envío, uno por línea.
 */
function saleBreakdown(m: Extract<Movement, { type: "ingreso" }>): string {
  const parts = [`Total cobrado: ${formatCurrency(m.total)}`];
  if (m.fees) parts.push(`Comisión: −${formatCurrency(m.fees)}`);
  if (m.shipping) parts.push(`Envío: −${formatCurrency(m.shipping)}`);
  return parts.join("\n");
}

/**
 * Dibuja la tabla. Las ventas no tienen botones de editar ni eliminar porque
 * vienen de Ventas: se cambian desde allá.
 */
export function MovementsTable({ movements, contacts, onEdit, onDelete }: MovementsTableProps) {
  // Diccionario id → nombre, para buscar rápido el proveedor de cada egreso.
  const contactName = new Map(contacts.map((c) => [c.id, c.name]));

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-muted">
          <tr className="border-b border-border">
            <th className="px-5 py-3 font-medium">Fecha</th>
            <th className="px-5 py-3 font-medium">Concepto</th>
            <th className="px-5 py-3 font-medium">Medio de pago</th>
            <th className="px-5 py-3 text-right font-medium">Monto</th>
            <th className="relative w-24 px-5 py-3">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {movements.map((m) => (
            <tr
              key={m.key}
              className="border-b border-border transition-colors last:border-0 hover:bg-background/70"
            >
              <td className="px-5 py-3.5 whitespace-nowrap">{formatDate(m.date)}</td>
              <td className="max-w-96 px-5 py-3.5">
                {m.type === "ingreso" ? (
                  <>
                    <span className="font-medium">Venta #{m.saleNumber}</span>
                    <span className="block text-xs text-muted">
                      {channelLabels[m.channel]} · automático desde Ventas
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-medium">{expenseCategoryShort[m.expense.category]}</span>
                    <span className="block truncate text-xs text-muted">
                      {[
                        m.expense.description,
                        m.expense.supplierId &&
                          (contactName.get(m.expense.supplierId) ?? "Proveedor eliminado"),
                      ]
                        .filter(Boolean)
                        .join(" · ") || "Egreso"}
                    </span>
                  </>
                )}
              </td>
              <td className="px-5 py-3.5 whitespace-nowrap">{paymentMethodLabels[m.paymentMethod]}</td>
              <td
                className={cn(
                  "px-5 py-3.5 text-right font-display text-base font-medium whitespace-nowrap tabular-nums",
                  m.type === "ingreso" && "text-accent-strong",
                )}
                title={m.type === "ingreso" ? saleBreakdown(m) : undefined}
              >
                {m.type === "ingreso" ? "+" : "−"}
                {formatCurrency(m.amount)}
              </td>
              <td className="px-3 py-2">
                {m.type === "egreso" && (
                  <RowActions
                    name={`el egreso del ${formatDate(m.date)}`}
                    onEdit={() => onEdit(m.expense)}
                    onDelete={() => onDelete(m.expense)}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
