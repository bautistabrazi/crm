/** Conversión entre fechas ISO y el valor de un <input type="date"> ("AAAA-MM-DD"). */

const pad = (n: number) => String(n).padStart(2, "0");

/** Fecha ISO → "AAAA-MM-DD" según la hora local. */
export function toDateInputValue(iso: string | Date = new Date()): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * "AAAA-MM-DD" → fecha ISO. Se guarda al mediodía local para que el día
 * no cambie al mostrarla en otra zona horaria cercana.
 */
export function fromDateInputValue(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12).toISOString();
}
