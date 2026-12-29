/**
 * Puerta de entrada del módulo Ventas: lo único que otras partes del CRM
 * pueden importar desde acá (por ejemplo, Métricas y Contabilidad leen las ventas con `useSales`).
 * Lo que no está en esta lista es un detalle interno del módulo.
 */
export { VentasView } from "./components/ventas-view";
export { itemsSubtotal, saleNet } from "./calc";
export { loadDemoSales, salesStore, useSales } from "./store";
export type * from "./types";
