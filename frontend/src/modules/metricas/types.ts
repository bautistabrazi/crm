import type { ID, SalesChannel } from "@/types/common";

/** Resumen histórico de ventas cobradas de un producto. */
export interface ProductSales {
  /** Cantidad de ventas en las que aparece. */
  sales: number;
  /** Unidades vendidas en total. */
  units: number;
}

export type PeriodId = "hoy" | "7dias" | "30dias" | "mes" | "mes-pasado" | "anio";

/** Rango de fechas [desde, hasta), en hora local. */
export interface DateRange {
  start: Date;
  end: Date;
}

/** Números principales de un conjunto de ventas cobradas. */
export interface Summary {
  salesCount: number;
  units: number;
  /** Lo que pagaron los clientes (ya con descuento). */
  revenue: number;
  fees: number;
  shipping: number;
  /** Facturación menos comisiones y envíos. */
  net: number;
  /** Costo de la mercadería vendida (solo de los productos con costo cargado). */
  goodsCost: number;
  /** Parte del ingreso neto que viene de productos sin costo: no se sabe cuánto se ganó. */
  netWithoutCost: number;
  /** Ganancia de los productos con costo cargado. */
  profit: number;
  /** Ganancia ÷ facturación de los productos con costo. null si no hay ninguno. */
  margin: number | null;
  /** Qué parte de la facturación tiene costo cargado (0 a 1). */
  costCoverage: number;
  averageTicket: number;
  /** Nombres de los productos vendidos sin costo cargado. */
  missingCost: string[];
}

export interface DailyPoint {
  /** Inicio del día o del mes que representa la barra. */
  date: Date;
  revenue: number;
  salesCount: number;
}

export interface TopProduct {
  key: ID;
  name: string;
  units: number;
  revenue: number;
}

export interface ChannelRow {
  channel: SalesChannel;
  salesCount: number;
  revenue: number;
  /** Comisiones más envíos. */
  costs: number;
  profit: number;
  margin: number | null;
}
