import type { BaseEntity, ID, ISODate, PaymentMethod, SalesChannel } from "@/types/common";

export type SaleStatus = "pendiente" | "pagada" | "enviada" | "entregada" | "cancelada";

export interface SaleItem {
  /** Producto del catálogo. Si después se elimina, queda la descripción. */
  productId?: ID;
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
  /** Lo que paga el cliente: suma de los productos menos el descuento. */
  total: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  notes?: string;
}
