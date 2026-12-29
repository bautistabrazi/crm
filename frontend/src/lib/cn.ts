/**
 * Une clases de Tailwind ignorando valores vacíos.
 * Sirve para poner clases según una condición sin dejar "false" o espacios
 * de más: `cn("base", activo && "resaltado")` → "base resaltado" o "base".
 *
 * @param classes Clases o valores vacíos (false, null, undefined).
 * @returns Las clases válidas separadas por un espacio.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
