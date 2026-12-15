import type { BaseEntity, ID } from "@/types/common";

export type ProductUnit = "unidad" | "kg" | "litro" | "metro" | "servicio";

export interface Product extends BaseEntity {
  name: string;
  price: number;
  stock: number;
  /** Lo que le cuesta al negocio cada unidad. Opcional: sin costo no se calcula su ganancia. */
  cost?: number;
  /** Observaciones libres. Solo se ven al editar el producto, no en el listado. */
  notes?: string;
  // Campos previstos para próximas versiones del módulo.
  sku?: string;
  description?: string;
  category?: string;
  /** Cuando el stock baja de este valor se mostrará una alerta. */
  minStock?: number;
  unit?: ProductUnit;
  supplierId?: ID;
}
