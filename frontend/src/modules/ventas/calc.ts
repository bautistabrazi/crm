/**
 * Cuentas de Ventas. Funciones puras: reciben datos y devuelven un resultado,
 * sin guardar nada ni tocar la pantalla.
 */
import type { ID } from "@/types/common";
import type { Sale, SaleItem } from "./types";

/**
 * Suma de los productos de una venta (cantidad × precio), antes del descuento.
 *
 * @param items Renglones de la venta.
 */
export function itemsSubtotal(items: SaleItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

/**
 * Lo que le queda al negocio: total cobrado menos comisión y envío.
 * (Todavía sin restar el costo de la mercadería: eso lo hace Métricas.)
 */
export function saleNet(sale: Pick<Sale, "total" | "fees" | "shippingCost">): number {
  return sale.total - sale.fees - sale.shippingCost;
}

/** Una venta cancelada no cuenta para la facturación ni descuenta stock. */
export const isActive = (sale: Pick<Sale, "status">) => sale.status !== "cancelada";

/**
 * Unidades que la venta saca del stock, por producto.
 * Una venta cancelada o inexistente no saca nada.
 *
 * @param sale La venta (o undefined, para cuando se crea o se elimina).
 * @returns Diccionario id de producto → unidades.
 */
export function stockUsage(sale: Pick<Sale, "items" | "status"> | undefined): Map<ID, number> {
  const usage = new Map<ID, number>();
  if (!sale || !isActive(sale)) return usage;
  for (const item of sale.items) {
    if (!item.productId) continue;
    usage.set(item.productId, (usage.get(item.productId) ?? 0) + item.quantity);
  }
  return usage;
}
