/**
 * Puerta de entrada del módulo Métricas: lo único que otras partes del CRM
 * pueden importar desde acá (por ejemplo, Contabilidad usa el selector de período).
 */
export { MetricasView } from "./components/metricas-view";
export { PeriodPicker } from "./components/period-picker";
export { isCollected, salesByProduct } from "./calc";
export { inRange, periodRange, periods } from "./period";
export { useSalesByProduct } from "./use-sales-by-product";
export type * from "./types";
