/**
 * Textos para mostrar de los rubros de egresos. En los datos se guarda la
 * clave corta (ej: "logistica") y en pantalla se muestra el nombre de acá.
 */
import type { ExpenseCategory } from "./types";

/** Nombre completo de cada rubro, para el desplegable del formulario. */
export const expenseCategoryLabels: Record<ExpenseCategory, string> = {
  alquiler: "Alquiler",
  servicios: "Servicios (luz, gas, internet…)",
  sueldos: "Sueldos y honorarios",
  impuestos: "Impuestos",
  publicidad: "Publicidad",
  logistica: "Envíos y logística",
  bancos: "Bancos y comisiones",
  otro: "Otro",
};

/** Nombre corto para la tabla. */
export const expenseCategoryShort: Record<ExpenseCategory, string> = {
  ...expenseCategoryLabels,
  servicios: "Servicios",
};

/** Lista de todos los rubros, en el orden en que aparecen en el desplegable. */
export const expenseCategories =Object.keys(expenseCategoryLabels) as ExpenseCategory[];
