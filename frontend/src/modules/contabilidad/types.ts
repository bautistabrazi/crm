/**
 * Tipos del módulo Contabilidad: describen la forma de los datos
 * (qué campos tiene un egreso, un movimiento, un resumen).
 * No tienen lógica: TypeScript los usa para avisar si falta un campo o
 * si se pone un valor del tipo equivocado.
 */
import type { BaseEntity, ID, ISODate, PaymentMethod, SalesChannel } from "@/types/common";

/** Rubros de los gastos generales (los que no son compras de mercadería ni de insumos). */
export type ExpenseCategory =
  | "alquiler"
  | "servicios"
  | "sueldos"
  | "impuestos"
  | "publicidad"
  | "logistica"
  | "bancos"
  | "otro";

/** Egreso cargado a mano. */
export interface Expense extends BaseEntity {
  date: ISODate;
  category: ExpenseCategory;
  /** Detalle libre (ej: "Luz de noviembre"). */
  description?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  /** Proveedor al que se le pagó, de Clientes y proveedores. */
  supplierId?: ID;
}

export type MovementType = "ingreso" | "egreso";

/**
 * Renglón de la lista de movimientos. No se guarda: se arma al vuelo
 * con las ventas cobradas (ingresos) y los egresos cargados.
 */
export type Movement =
  | {
      type: "ingreso";
      key: string;
      date: ISODate;
      /** Lo que queda de la venta: total cobrado menos comisión y envío. */
      amount: number;
      paymentMethod: PaymentMethod;
      saleId: ID;
      saleNumber: number;
      channel: SalesChannel;
      total: number;
      fees: number;
      shipping: number;
    }
  | {
      type: "egreso";
      key: string;
      date: ISODate;
      amount: number;
      paymentMethod: PaymentMethod;
      expense: Expense;
    };

export interface MovementsSummary {
  income: number;
  expenses: number;
  /** Ingresos menos egresos. */
  result: number;
  salesCount: number;
  expensesCount: number;
}
