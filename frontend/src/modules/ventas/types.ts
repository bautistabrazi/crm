import type { BaseEntity, ID, ISODate, PaymentMethod, SalesChannel } from "@/types/common";

export type SaleStatus = "pendiente" | "pagada" | "enviada" | "entregada" | "cancelada";

export interface SaleItem {
  productId: ID;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Sale extends BaseEntity {
  number: number;
  date: ISODate;
  channel: SalesChannel;
  /** Opcional: una venta en el local puede no tener cliente registrado. */
  customerId?: ID;
  items: SaleItem[];
  discount: number;
  /** Comisión del canal (ej: Mercado Libre) o del medio de pago. */
  fees: number;
  shippingCost: number;
  total: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  notes?: string;
}
