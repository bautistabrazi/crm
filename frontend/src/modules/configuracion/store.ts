/**
 * Dónde se guarda la configuración del negocio (nombre, logo, canales,
 * comisiones, tema y color). A diferencia de los otros módulos no es una lista
 * sino un único objeto, así que tiene su propio guardado en vez de usar
 * `createLocalCollection`.
 */
"use client";

import { useSyncExternalStore } from "react";
import { businessConfig } from "@/config/business";
import { channelLabels } from "@/config/labels";
import type { ChannelFee, SalesChannel } from "@/types/common";
import { accents, applyAppearance, SETTINGS_KEY, themes } from "./appearance";
import type { Settings } from "./types";

/** Configuración con la que arranca un negocio nuevo. */
export const defaultSettings: Settings = {
  businessName: businessConfig.name,
  channels: businessConfig.channels,
  channelFees: {},
  theme: "claro",
  accent: "verde",
};

// Funciones a avisar cuando cambia la configuración (las pantallas que la usan).
const listeners = new Set<() => void>();
// Copia en memoria de lo guardado, para no leer el navegador en cada consulta.
let cache: Settings | null = null;

/** Devuelve el número si es válido y no negativo; si no, 0. */
const amount = (n: unknown) => (typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : 0);

/** Se queda solo con comisiones de canales que existen y montos válidos. */
function parseChannelFees(value: unknown): Settings["channelFees"] {
  if (!value || typeof value !== "object") return {};
  const result: Settings["channelFees"] = {};
  for (const [channel, fee] of Object.entries(value as Record<string, Partial<ChannelFee>>)) {
    if (!(channel in channelLabels) || !fee || typeof fee !== "object") continue;
    result[channel as SalesChannel] = {
      percent: Math.min(100, amount(fee.percent)),
      perUnit: amount(fee.perUnit),
      perSale: amount(fee.perSale),
    };
  }
  return result;
}

/**
 * Lee lo guardado y descarta valores que ya no existen, para no romper la pantalla.
 *
 * @param raw Texto guardado en el navegador (null si nunca se guardó nada).
 * @returns Configuración completa y válida; lo que falte o esté mal se completa con lo de fábrica.
 */
function parse(raw: string | null): Settings {
  try {
    const saved: Partial<Settings> = raw ? JSON.parse(raw) : {};
    const channels = Array.isArray(saved.channels)
      ? saved.channels.filter((c): c is SalesChannel => c in channelLabels)
      : [];
    return {
      businessName:
        typeof saved.businessName === "string" && saved.businessName.trim()
          ? saved.businessName
          : defaultSettings.businessName,
      logo: typeof saved.logo === "string" && saved.logo.startsWith("data:image/") ? saved.logo : undefined,
      channels: channels.length > 0 ? channels : defaultSettings.channels,
      channelFees: parseChannelFees(saved.channelFees),
      theme: themes.some((t) => t.id === saved.theme) ? saved.theme! : defaultSettings.theme,
      accent: accents.some((a) => a.id === saved.accent) ? saved.accent! : defaultSettings.accent,
    };
  } catch {
    return defaultSettings;
  }
}

/** Configuración actual (la lee del navegador solo la primera vez). */
function read(): Settings {
  cache ??= parse(window.localStorage.getItem(SETTINGS_KEY));
  return cache;
}

/** Avisa a todas las pantallas que la configuración cambió. */
function notify() {
  listeners.forEach((listener) => listener());
}

// Si se cambia la configuración en otra pestaña, esta se actualiza también.
function onStorage(event: StorageEvent) {
  if (event.key !== SETTINGS_KEY) return;
  cache = null;
  applyAppearance(read());
  notify();
}

/**
 * Configuración guardada en el navegador. Como las colecciones de los módulos,
 * más adelante va a venir del backend sin cambiar las pantallas.
 */
export const settingsStore = {
  get: read,
  getServerSnapshot: () => defaultSettings,

  /** Registra una función que se llama ante cada cambio; devuelve cómo darla de baja. */
  subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },

  /**
   * Cambia los campos indicados, los guarda, aplica el tema y avisa a las pantallas.
   * Ej: `settingsStore.update({ theme: "oscuro" })`.
   */
  update(changes: Partial<Settings>) {
    const next = { ...read(), ...changes };
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    cache = next;
    applyAppearance(next);
    notify();
  },

  /** Vuelve todo a como venía, logo y comisiones incluidos. */
  reset() {
    window.localStorage.removeItem(SETTINGS_KEY);
    cache = null;
    applyAppearance(read());
    notify();
  },
};

/** Configuración actual; se actualiza sola cuando cambia. */
export function useSettings(): Settings {
  return useSyncExternalStore(settingsStore.subscribe, settingsStore.get, settingsStore.getServerSnapshot);
}
