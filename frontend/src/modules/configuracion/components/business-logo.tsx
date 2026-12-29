/** Logo y nombre del negocio, tal como están en Configuración. */
"use client";

import { cn } from "@/lib/cn";
import { useSettings } from "../store";

/** Logo del negocio, o su inicial sobre el color principal si no cargó uno. */
export function BusinessLogo({ className }: { className?: string }) {
  const { businessName, logo } = useSettings();

  if (logo) {
    return (
      // Es una imagen chica guardada en el navegador: no pasa por next/image.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo} alt="" className={cn("size-9 rounded-lg border border-border bg-white object-contain", className)} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 place-items-center rounded-lg bg-accent font-display text-lg font-bold text-accent-foreground",
        className,
      )}
    >
      {businessName.trim().charAt(0).toUpperCase()}
    </span>
  );
}

/** Nombre del negocio, para usar en textos. */
export function BusinessName() {
  return <>{useSettings().businessName}</>;
}
