/** Conecta Productos con las ventas, para mostrar cuánto se vendió de cada uno. */
"use client";

import { useSalesByProduct } from "@/modules/metricas";
import { ProductosView } from "@/modules/productos";

/**
 * Productos no depende de Ventas (es al revés: Ventas usa Productos).
 * Por eso la cantidad de ventas de cada producto se calcula acá y se le pasa.
 */
export function ProductosConVentas() {
  const salesByProduct = useSalesByProduct();
  return <ProductosView salesByProduct={salesByProduct} />;
}
