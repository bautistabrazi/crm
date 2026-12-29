/**
 * Tema (claro/oscuro) y color principal del CRM: las opciones disponibles y
 * cómo se aplican a la página.
 */
import type { AccentId, Settings, ThemePreference } from "./types";

/** Nombre con el que se guarda la configuración en el navegador. */
export const SETTINGS_KEY = "crm.configuracion";

/** Paletas disponibles. Los colores reales están en globals.css ([data-accent]). */
export const accents: { id: AccentId; label: string; swatch: string }[] = [
  { id: "verde", label: "Verde", swatch: "#0e7c66" },
  { id: "azul", label: "Azul", swatch: "#1f5fd1" },
  { id: "violeta", label: "Violeta", swatch: "#6b3fd4" },
  { id: "frambuesa", label: "Frambuesa", swatch: "#c2255c" },
  { id: "terracota", label: "Terracota", swatch: "#b4501c" },
  { id: "grafito", label: "Grafito", swatch: "#44505c" },
];

/** Opciones de tema. "Según el dispositivo" sigue al modo oscuro del celular o la compu. */
export const themes: { id: ThemePreference; label: string }[] = [
  { id: "claro", label: "Claro" },
  { id: "oscuro", label: "Oscuro" },
  { id: "sistema", label: "Según el dispositivo" },
];

/** true si el dispositivo está en modo oscuro. */
const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

/**
 * Aplica el tema y el color al <html>; los estilos de globals.css responden a esos atributos.
 *
 * @param settings Tema y color elegidos en Configuración.
 */
export function applyAppearance({ theme, accent }: Pick<Settings, "theme" | "accent">) {
  const dark = theme === "oscuro" || (theme === "sistema" && prefersDark());
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.accent = accent;
}

/**
 * Script que corre en el <head> antes de pintar la página, para que no se vea
 * un instante el tema por defecto al entrar. Repite lo de `applyAppearance`
 * porque se ejecuta antes de que cargue React.
 */
export const appearanceScript = `(function(){try{
var s=JSON.parse(localStorage.getItem(${JSON.stringify(SETTINGS_KEY)})||"{}");
var t=s.theme||"claro";
var d=t==="oscuro"||(t==="sistema"&&matchMedia("(prefers-color-scheme: dark)").matches);
document.documentElement.dataset.theme=d?"dark":"light";
document.documentElement.dataset.accent=s.accent||"verde";
}catch(e){}})();`;
