"use client";

import { useMemo } from "react";
import { useSales } from "@/modules/ventas";
import { salesByProduct } from "./calc";

/** Ventas cobradas por producto; se recalcula sola cuando cambian las ventas. */
export function useSalesByProduct() {
  const sales = useSales();
  return useMemo(() => salesByProduct(sales), [sales]);
}
