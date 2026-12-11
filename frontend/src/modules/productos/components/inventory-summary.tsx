import { formatCurrency } from "@/lib/format";
import { getStockLevel } from "../stock";
import type { Product } from "../types";

/** Franja con el estado general del inventario. */
export function InventorySummary({ products }: { products: Product[] }) {
  const units = products.reduce((sum, p) => sum + p.stock, 0);
  const value = products.reduce((sum, p) => sum + p.stock * p.price, 0);
  const needAttention = products.filter((p) => getStockLevel(p) !== "ok").length;

  const items = [
    { label: "Productos", value: products.length.toLocaleString("es-AR") },
    { label: "Unidades en stock", value: units.toLocaleString("es-AR") },
    { label: "Valor del inventario", value: formatCurrency(value) },
    {
      label: "Sin stock o con poco stock",
      value: needAttention.toLocaleString("es-AR"),
      highlight: needAttention > 0,
    },
  ];

  return (
    <dl className="mb-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="min-w-0 border-border px-4 py-4 sm:px-5 not-last:border-r max-lg:nth-2:border-r-0 max-lg:nth-[-n+2]:border-b"
        >
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd
            className={`mt-1 font-display text-xl font-semibold sm:text-2xl tracking-tight tabular-nums ${item.highlight ? "text-warning" : ""}`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
