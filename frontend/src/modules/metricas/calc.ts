import type { Sale } from "@/modules/ventas";
import type { ID } from "@/types/common";
import type { ProductSales } from "./types";

/**
 * Regla de Métricas: solo cuentan las ventas cobradas.
 * Las pendientes (todavía no se cobraron) y las canceladas quedan fuera.
 */
export const isCollected = (sale: Pick<Sale, "status">) =>
  sale.status === "pagada" || sale.status === "enviada" || sale.status === "entregada";

/**
 * Por cada producto: en cuántas ventas cobradas aparece y cuántas unidades se vendieron.
 * Una venta con 12 tazas suma 1 venta y 12 unidades.
 */
export function salesByProduct(sales: Sale[]): Map<ID, ProductSales> {
  const result = new Map<ID, ProductSales>();
  for (const sale of sales) {
    if (!isCollected(sale)) continue;
    const seen = new Set<ID>();
    for (const item of sale.items) {
      if (!item.productId) continue;
      const current = result.get(item.productId) ?? { sales: 0, units: 0 };
      result.set(item.productId, {
        // Si el mismo producto está en dos renglones de la venta, cuenta como una sola venta.
        sales: current.sales + (seen.has(item.productId) ? 0 : 1),
        units: current.units + item.quantity,
      });
      seen.add(item.productId);
    }
  }
  return result;
}
