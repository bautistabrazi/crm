/**
 * Conversión entre fechas ISO (como se guardan) y el valor de un
 * <input type="date"> ("AAAA-MM-DD", como las muestra el calendario del navegador).
 */

/** Agrega un cero adelante a los números de un dígito (7 → "07"). */
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Fecha ISO → "AAAA-MM-DD" según la hora local, para cargar un campo de fecha.
 *
 * @param iso Fecha a convertir; si se omite, se usa hoy.
 */
export function toDateInputValue(iso: string | Date = new Date()): string {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * "AAAA-MM-DD" → fecha ISO. Se guarda al mediodía local para que el día
 * no cambie al mostrarla en otra zona horaria cercana.
 *
 * @param value Lo que devuelve el campo de fecha (ej: "2026-12-29").
 */
export function fromDateInputValue(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12).toISOString();
}
