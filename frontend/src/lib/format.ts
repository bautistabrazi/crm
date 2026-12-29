/**
 * Funciones para mostrar números y fechas con el formato argentino
 * ($ 1.234,56 · 29 dic 2026). Todas usan el idioma y la moneda de `config/business.ts`.
 */
import { businessConfig } from "@/config/business";

/** Monto con centavos (ej: "$ 1.234,56"). Para tablas y formularios. */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "currency",
    currency: businessConfig.currency,
  }).format(amount);
}

/** Fecha corta legible (ej: "29 dic 2026"). Acepta texto ISO o un Date. */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat(businessConfig.locale, {
    dateStyle: "medium",
  }).format(new Date(date));
}

/** Monto sin centavos, para indicadores y gráficos. */
export function formatMoney(amount: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "currency",
    currency: businessConfig.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Monto abreviado para ejes de gráficos (ej: "$ 120 mil", "$ 1,3 M"). */
export function formatMoneyShort(amount: number): string {
  const abs = Math.abs(amount);
  // Formatea con hasta un decimal (1,3 M).
  const number = (n: number) =>
    new Intl.NumberFormat(businessConfig.locale, { maximumFractionDigits: 1 }).format(n);
  if (abs >= 1_000_000) return `$ ${number(amount / 1_000_000)} M`;
  if (abs >= 1_000) return `$ ${number(Math.round(amount / 1_000))} mil`;
  return `$ ${number(Math.round(amount))}`;
}

/** Proporción como porcentaje entero (0,256 → "26 %"). */
export function formatPercent(ratio: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(ratio);
}

/** Número con separador de miles (ej: 12500 → "12.500"). */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat(businessConfig.locale).format(n);
}
