"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SettingsIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/** Botón fijo abajo a la derecha que lleva a Configuración desde cualquier pantalla. */
export function SettingsButton() {
  const active = usePathname().startsWith("/configuracion");

  return (
    <Link
      href="/configuracion"
      aria-label="Configuración"
      title="Configuración"
      aria-current={active ? "page" : undefined}
      className={cn(
        "group fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full border shadow-lg transition-colors md:right-6 md:bottom-6",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-surface text-muted hover:border-accent/50 hover:text-accent-strong",
      )}
    >
      <SettingsIcon className="size-5 transition-transform duration-300 group-hover:rotate-45" />
    </Link>
  );
}
