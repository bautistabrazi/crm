import type { BaseEntity } from "@/types/common";

/** "emitida" = la hiciste vos (IVA débito); "recibida" = te la hicieron (IVA crédito). */
export type InvoiceKind = "emitida" | "recibida";

/** Alícuotas de IVA más usadas, en porcentaje. */
export type VatRate = 0 | 10.5 | 21 | 27;

/** Factura cargada en la calculadora: solo lo necesario para calcular el IVA del mes. */
export interface Invoice extends BaseEntity {
  kind: InvoiceKind;
  /** Mes al que corresponde, "AAAA-MM". */
  period: string;
  /** Importe neto, sin IVA. */
  net: number;
  rate: VatRate;
  /** Cliente, proveedor o concepto (opcional). */
  description?: string;
}
