import type { DateRange, PeriodId } from "./types";

export const periods: { id: PeriodId; label: string }[] = [
  { id: "hoy", label: "Hoy" },
  { id: "7dias", label: "7 días" },
  { id: "30dias", label: "30 días" },
  { id: "mes", label: "Este mes" },
  { id: "mes-pasado", label: "Mes pasado" },
  { id: "anio", label: "Este año" },
];

const DAY = 24 * 60 * 60 * 1000;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, days: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);

/** Rango del período elegido, contado hasta el final de hoy. */
export function periodRange(id: PeriodId, now = new Date()): DateRange {
  const today = startOfDay(now);
  const tomorrow = addDays(today, 1);
  switch (id) {
    case "hoy":
      return { start: today, end: tomorrow };
    case "7dias":
      return { start: addDays(today, -6), end: tomorrow };
    case "30dias":
      return { start: addDays(today, -29), end: tomorrow };
    case "mes":
      return { start: new Date(today.getFullYear(), today.getMonth(), 1), end: tomorrow };
    case "mes-pasado":
      return {
        start: new Date(today.getFullYear(), today.getMonth() - 1, 1),
        end: new Date(today.getFullYear(), today.getMonth(), 1),
      };
    case "anio":
      return { start: new Date(today.getFullYear(), 0, 1), end: tomorrow };
  }
}

/** Cantidad de días del rango (redondeado, por los cambios de horario). */
export const rangeDays = (range: DateRange) =>
  Math.round((range.end.getTime() - range.start.getTime()) / DAY);

/** El período inmediatamente anterior, del mismo largo, para comparar. */
export function previousRange(range: DateRange): DateRange {
  return { start: addDays(range.start, -rangeDays(range)), end: range.start };
}

export const inRange = (iso: string, range: DateRange) => {
  const t = new Date(iso).getTime();
  return t >= range.start.getTime() && t < range.end.getTime();
};

export { addDays, startOfDay };
