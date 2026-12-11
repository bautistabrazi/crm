import type { BaseEntity, ID } from "@/types/common";

export type ProductUnit = "unidad" | "kg" | "litro" | "metro" | "servicio";

export interface Product extends BaseEntity {
  sku?: string;
  name: string;
  description?: string;
  category?: string;
  price: number;
  cost: number;
  stock: number;
  /** Cuando el stock baja de este valor se muestra una alerta. */
  minStock: number;
  unit: ProductUnit;
  supplierId?: ID;
  active: boolean;
}
