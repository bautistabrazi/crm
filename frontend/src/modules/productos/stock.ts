/** Reglas de stock: cuándo un producto está sin stock o con poco. */
import type { Product } from "./types";

/** Umbral de "poco stock" para los productos que no definen `minStock`. */
export const DEFAULT_MIN_STOCK = 5;

/** Estado del stock de un producto. */
export type StockLevel = "sin-stock" | "bajo" | "ok";

/**
 * Dice si un producto está sin stock, con poco stock o bien.
 *
 * @param product Producto a revisar.
 * @returns "sin-stock" si no queda; "bajo" si queda el mínimo o menos; "ok" si no.
 */
export function getStockLevel(product: Product): StockLevel {
  if (product.stock <= 0) return "sin-stock";
  if (product.stock <= (product.minStock ?? DEFAULT_MIN_STOCK)) return "bajo";
  return "ok";
}
