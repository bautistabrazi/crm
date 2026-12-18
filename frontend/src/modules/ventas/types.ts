import type { BaseEntity, ID, ISODate, PaymentMethod, SalesChannel } from "@/types/common";

export type SaleStatus = "pendiente" | "pagada" | "enviada" | "entregada" | "cancelada";

export interface SaleItem {
  /** Producto del catálogo. Si después se elimina, queda la descripción. */
  productId?: ID;
  description: string;
  quantity: number;
  unitPrice: number;
  /**
   * Costo por unidad al momento de la venta, copiado del producto.
   * Se guarda acá para que cambiar el costo después no altere ventas viejas.
   * Si el producto no tenía costo cargado, queda vacío (no se inventa).
   */
  unitCost?: number;
}

export interface Sale extends BaseEntity {
  number: number;
  date: ISODate;
  channel: SalesChannel;
  /** Opcional: una venta en el local puede no tener cliente registrado. */
  customerId?: ID;
  /** Cliente ocasional que no está en Clientes y proveedores: el nombre escrito a mano. */
  customerName?: string;
  items: SaleItem[];
  discount: number;
  /** Comisión del canal (ej: Mercado Libre) o del medio de pago. */
  fees: number;
  /**
   * true si la comisión se calculó sola con la de Configuración y Productos;
   * false si se escribió a mano. Vacío en ventas cargadas antes de existir el cálculo.
   */
  feesAuto?: boolean;
  shippingCost: number;
  /** Lo que paga el cliente: suma de los productos menos el descuento. */
  total: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  notes?: string;
}
