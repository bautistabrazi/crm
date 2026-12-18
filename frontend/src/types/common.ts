/** Tipos compartidos por todos los módulos. */

export type ID = string;

/** Fecha en formato ISO 8601 (ej: "2026-12-11T18:00:00.000Z"). */
export type ISODate = string;

/** Canales por los que el negocio puede vender. */
export type SalesChannel =
  | "local"
  | "mercadolibre"
  | "tiendanube"
  | "whatsapp"
  | "instagram"
  | "otro";

export type PaymentMethod =
  | "efectivo"
  | "transferencia"
  | "debito"
  | "credito"
  | "mercadopago"
  | "otro";

/** Campos que tiene toda entidad guardada. */
export interface BaseEntity {
  id: ID;
  createdAt: ISODate;
  updatedAt: ISODate;
}

/**
 * Lo que cobra un canal (Mercado Libre, Tiendanube…) por cada venta:
 * un porcentaje del precio y montos fijos. Todo en 0 = no cobra nada.
 */
export interface ChannelFee {
  /** Porcentaje sobre lo que paga el cliente (ej: 14 = 14 %). */
  percent: number;
  /** Monto fijo por cada unidad vendida. */
  perUnit: number;
  /** Monto fijo por venta, sin importar cuántas unidades lleve. */
  perSale: number;
}

/** Comisión propia de un producto en un canal; lo que quede vacío usa la del canal. */
export type ProductChannelFee = Partial<Pick<ChannelFee, "percent" | "perUnit">>;
