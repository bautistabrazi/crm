import type { BaseEntity, ID, ISODate, PaymentMethod } from "@/types/common";

export type MovementType = "ingreso" | "egreso";

export interface Movement extends BaseEntity {
  date: ISODate;
  type: MovementType;
  /** Ej: "ventas", "mercaderia", "alquiler", "sueldos", "impuestos". */
  category: string;
  amount: number;
  description?: string;
  paymentMethod: PaymentMethod;
  /** Vínculo opcional con la venta que generó el ingreso. */
  saleId?: ID;
  /** Vínculo opcional con el proveedor al que se le pagó. */
  supplierId?: ID;
}
