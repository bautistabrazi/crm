"use client";

import { useEffect } from "react";
import { applyAppearance } from "../appearance";
import { useSettings } from "../store";

/**
 * Mantiene el tema al día: si se eligió "Según el dispositivo", acompaña
 * cuando el sistema pasa de claro a oscuro (por ejemplo, al anochecer).
 * No dibuja nada: está en el diseño general solo para hacer este trabajo.
 */
export function AppearanceSync() {
  const { theme, accent } = useSettings();

  // Se ejecuta al cargar y cada vez que cambia el tema o el color.
  useEffect(() => {
    applyAppearance({ theme, accent });
    if (theme !== "sistema") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    // Se llama cuando el dispositivo cambia entre claro y oscuro.
    const onChange = () => applyAppearance({ theme, accent });
    media.addEventListener("change", onChange);
    // Al cambiar de tema, se deja de escuchar al dispositivo.
    return () => media.removeEventListener("change", onChange);
  }, [theme, accent]);

  return null;
}
