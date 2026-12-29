/** Tipos del módulo Ventas. */
import type { BaseEntity, ID, ISODate, PaymentMethod, SalesChannel } from "@/types/common";

/** Estado de la venta. Pendiente = falta cobrar; cancelada = no cuenta ni descuenta stock. */
export type SaleStatus = "pendiente" | "pagada" | "enviada" | "entregada" | "cancelada";

/** Un renglón de la venta: un producto con su cantidad y precio. */
export interface SaleItem {
  /** Producto del catálogo. Si después se elimina, queda la descripción. */
  productId?: ID;
  /** Nombre del producto al momento de la venta. */
  description: string;
  quantity: number;
  /** Precio por unidad cobrado en esta venta (puede diferir del de lista). */
  unitPrice: number;
  /**
   * Costo por unidad al momento de la venta, copiado del producto.
   * Se guarda acá para que cambiar el costo después no altere ventas viejas.
   * Si el producto no tenía costo cargado, queda vacío (no se inventa).
   */
  unitCost?: number;
}

/** Una venta. */
export interface Sale extends BaseEntity {
  /** Número correlativo que se muestra como "#12". */
  number: number;
  date: ISODate;
  /** Por dónde se vendió. */
  channel: SalesChannel;
  /** Opcional: una venta en el local puede no tener cliente registrado. */
  customerId?: ID;
  /** Cliente ocasional que no está en Clientes y proveedores: el nombre escrito a mano. */
  customerName?: string;
  items: SaleItem[];
  /** Descuento en pesos sobre el subtotal. */
  discount: number;
  /** Comisión del canal (ej: Mercado Libre) o del medio de pago. */
  fees: number;
  /**
   * true si la comisión se calculó sola con la de Configuración y Productos;
   * false si se escribió a mano. Vacío en ventas cargadas antes de existir el cálculo.
   */
  feesAuto?: boolean;
  /** Lo que el negocio paga por el envío. */
  shippingCost: number;
  /** Lo que paga el cliente: suma de los productos menos el descuento. */
  total: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  /** Observaciones libres. */
  notes?: string;
}
