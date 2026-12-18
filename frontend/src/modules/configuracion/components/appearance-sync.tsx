"use client";

import { useEffect } from "react";
import { applyAppearance } from "../appearance";
import { useSettings } from "../store";

/**
 * Mantiene el tema al día: si se eligió "Según el dispositivo", acompaña
 * cuando el sistema pasa de claro a oscuro (por ejemplo, al anochecer).
 */
export function AppearanceSync() {
  const { theme, accent } = useSettings();

  useEffect(() => {
    applyAppearance({ theme, accent });
    if (theme !== "sistema") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyAppearance({ theme, accent });
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme, accent]);

  return null;
}
