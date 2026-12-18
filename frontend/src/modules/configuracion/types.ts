import type { SalesChannel } from "@/types/common";

export type ThemePreference = "claro" | "oscuro" | "sistema";

export type AccentId = "verde" | "azul" | "violeta" | "frambuesa" | "terracota" | "grafito";

/** Lo que cada negocio personaliza desde Configuración. */
export interface Settings {
  businessName: string;
  /** Logo achicado, como data URL. Si no hay, se muestra la inicial del nombre. */
  logo?: string;
  /** Canales que aparecen al cargar una venta. */
  channels: SalesChannel[];
  theme: ThemePreference;
  accent: AccentId;
}
