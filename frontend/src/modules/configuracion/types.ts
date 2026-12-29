/** Tipos de la configuración del negocio. */
import type { ChannelFee, SalesChannel } from "@/types/common";

/** Tema elegido. */
export type ThemePreference = "claro" | "oscuro" | "sistema";

/** Color principal elegido. */
export type AccentId = "verde" | "azul" | "violeta" | "frambuesa" | "terracota" | "grafito";

/** Lo que cada negocio personaliza desde Configuración. */
export interface Settings {
  /** Nombre del negocio. */
  businessName: string;
  /** Logo achicado, como data URL. Si no hay, se muestra la inicial del nombre. */
  logo?: string;
  /** Canales que aparecen al cargar una venta. */
  channels: SalesChannel[];
  /** Comisión general de cada canal. Un producto puede tener la suya. */
  channelFees: Partial<Record<SalesChannel, ChannelFee>>;
  /** Claro, oscuro o según el dispositivo. */
  theme: ThemePreference;
  /** Color de botones y resaltados. */
  accent: AccentId;
}
