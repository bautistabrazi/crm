"use client";

import { useSyncExternalStore } from "react";
import { businessConfig } from "@/config/business";
import { channelLabels } from "@/config/labels";
import type { SalesChannel } from "@/types/common";
import { accents, applyAppearance, SETTINGS_KEY, themes } from "./appearance";
import type { Settings } from "./types";

export const defaultSettings: Settings = {
  businessName: businessConfig.name,
  channels: businessConfig.channels,
  theme: "claro",
  accent: "verde",
};

const listeners = new Set<() => void>();
let cache: Settings | null = null;

/** Lee lo guardado y descarta valores que ya no existen, para no romper la pantalla. */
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
      theme: themes.some((t) => t.id === saved.theme) ? saved.theme! : defaultSettings.theme,
      accent: accents.some((a) => a.id === saved.accent) ? saved.accent! : defaultSettings.accent,
    };
  } catch {
    return defaultSettings;
  }
}

function read(): Settings {
  cache ??= parse(window.localStorage.getItem(SETTINGS_KEY));
  return cache;
}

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

  subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },

  update(changes: Partial<Settings>) {
    const next = { ...read(), ...changes };
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    cache = next;
    applyAppearance(next);
    notify();
  },

  /** Vuelve todo a como venía, logo incluido. */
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
