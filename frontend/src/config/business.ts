import type { SalesChannel } from "@/types/common";

/**
 * Configuración del negocio.
 * El nombre y los canales son los valores iniciales: cada negocio los cambia
 * desde la pantalla Configuración (ver `modules/configuracion`).
 * El idioma y la moneda por ahora son fijos. Más adelante vendrá del backend.
 */
export interface BusinessConfig {
  /** Nombre que se muestra en el menú y en el inicio. */
  name: string;
  /** Idioma y región para formatear números y fechas (es-AR = español de Argentina). */
  locale: string;
  /** Moneda en código internacional (ARS = peso argentino). */
  currency: string;
  /** Canales habilitados para este negocio. */
  channels: SalesChannel[];
}

/** Valores por defecto del negocio. */
export const businessConfig: BusinessConfig = {
  name: "Mi Negocio",
  locale: "es-AR",
  currency: "ARS",
  channels: ["local", "mercadolibre", "tiendanube", "whatsapp", "otro"],
};
