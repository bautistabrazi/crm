import type { SalesChannel } from "@/types/common";

/**
 * Configuración del negocio.
 * Es lo que hace al CRM adaptable: cada emprendimiento ajusta su nombre,
 * moneda y los canales por los que vende. Más adelante vendrá del backend.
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
