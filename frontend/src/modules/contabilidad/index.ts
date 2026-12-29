/**
 * Puerta de entrada del módulo Contabilidad: lo único que otras partes del CRM
 * pueden importar desde acá. Lo demás queda como detalle interno del módulo.
 */
export { ContabilidadView } from "./components/contabilidad-view";
export { expensesStore, useExpenses } from "./store";
export type * from "./types";
