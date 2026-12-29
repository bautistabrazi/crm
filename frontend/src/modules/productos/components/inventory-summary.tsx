/** Los cuatro números de arriba de la pantalla de productos. */
import { StatStrip } from "@/components/ui/stat-strip";
import { formatCurrency } from "@/lib/format";
import { getStockLevel } from "../stock";
import type { Product } from "../types";

/**
 * Franja con el estado general del inventario: cantidad de productos, unidades,
 * valor a precio de venta y cuántos necesitan reposición.
 */
export function InventorySummary({ products }: { products: Product[] }) {
  const units = products.reduce((sum, p) => sum + p.stock, 0);
  const value = products.reduce((sum, p) => sum + p.stock * p.price, 0);
  const needAttention = products.filter((p) => getStockLevel(p) !== "ok").length;

  return (
    <StatStrip
      items={[
        { label: "Productos", value: products.length.toLocaleString("es-AR") },
        { label: "Unidades en stock", value: units.toLocaleString("es-AR") },
        { label: "Valor del inventario", value: formatCurrency(value) },
        {
          label: "Sin stock o con poco stock",
          value: needAttention.toLocaleString("es-AR"),
          highlight: needAttention > 0,
        },
      ]}
    />
  );
}
