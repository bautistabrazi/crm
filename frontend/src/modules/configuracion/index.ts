/**
 * Puerta de entrada del módulo Configuración: lo único que otras partes del CRM
 * pueden importar desde acá (por ejemplo, el menú usa el logo y el nombre del negocio).
 * Lo que no está en esta lista es un detalle interno del módulo.
 */
export { ConfiguracionView } from "./components/configuracion-view";
export { AppearanceSync } from "./components/appearance-sync";
export { BusinessLogo, BusinessName } from "./components/business-logo";
export { appearanceScript } from "./appearance";
export { settingsStore, useSettings } from "./store";
export type * from "./types";
