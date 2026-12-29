import type { ExpenseCategory } from "./types";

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

export const expenseCategories = Object.keys(expenseCategoryLabels) as ExpenseCategory[];
