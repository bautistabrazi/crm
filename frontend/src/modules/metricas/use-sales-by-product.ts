/** Hook que conecta Ventas con Productos: cuánto se vendió de cada producto. */
"use client";

import { useMemo } from "react";
import { useSales } from "@/modules/ventas";
import { salesByProduct } from "./calc";

/**
 * Ventas cobradas por producto; se recalcula sola cuando cambian las ventas.
 * La usa la tabla de Productos para el número "(N)" al lado de cada nombre.
 */
export function useSalesByProduct() {
  const sales = useSales();
  return useMemo(() => salesByProduct(sales), [sales]);
}
