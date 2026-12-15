/** Un indicador que se muestra como tarjeta en el panel de métricas. */
export interface Kpi {
  id: string;
  label: string;
  value: number;
  format: "currency" | "number" | "percent";
  /** Variación porcentual contra el período anterior. */
  change?: number;
}

export type MetricsPeriod = "hoy" | "semana" | "mes" | "anio";

/** Resumen histórico de ventas cobradas de un producto. */
export interface ProductSales {
  /** Cantidad de ventas en las que aparece. */
  sales: number;
  /** Unidades vendidas en total. */
  units: number;
}
