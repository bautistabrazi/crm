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
