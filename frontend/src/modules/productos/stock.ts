import type { Product } from "./types";

/** Umbral de "poco stock" para los productos que no definen `minStock`. */
export const DEFAULT_MIN_STOCK = 5;

export type StockLevel = "sin-stock" | "bajo" | "ok";

export function getStockLevel(product: Product): StockLevel {
  if (product.stock <= 0) return "sin-stock";
  if (product.stock <= (product.minStock ?? DEFAULT_MIN_STOCK)) return "bajo";
  return "ok";
}
