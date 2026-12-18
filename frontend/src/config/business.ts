import type { SalesChannel } from "@/types/common";

/**
 * Configuración del negocio.
 * El nombre y los canales son los valores iniciales: cada negocio los cambia
 * desde la pantalla Configuración (ver `modules/configuracion`).
 * El idioma y la moneda por ahora son fijos. Más adelante vendrá del backend.
 */
export interface BusinessConfig {
  name: string;
  locale: string;
  currency: string;
  /** Canales habilitados para este negocio. */
  channels: SalesChannel[];
}

export const businessConfig: BusinessConfig = {
  name: "Mi Negocio",
  locale: "es-AR",
  currency: "ARS",
  channels: ["local", "mercadolibre", "tiendanube", "whatsapp", "otro"],
};
