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
