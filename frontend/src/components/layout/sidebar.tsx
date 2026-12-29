/** Menú lateral del CRM (arriba en celulares): logo, nombre y enlaces a cada módulo. */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, SettingsIcon } from "@/components/ui/icons";
import { modules } from "@/config/modules";
import { cn } from "@/lib/cn";
import { BusinessLogo, BusinessName } from "@/modules/configuracion";

/** Enlaces del menú: Inicio, los módulos de `config/modules.ts` y Configuración. */
const navItems = [
  { id: "inicio", label: "Inicio", href: "/", icon: HomeIcon },
  ...modules,
  // Configuración va al final; en computadora queda pegada abajo del menú.
  { id: "configuracion", label: "Configuración", href: "/configuracion", icon: SettingsIcon },
];

/** Dibuja el menú y resalta la sección en la que estás. */
export function Sidebar() {
  // Dirección actual (ej: "/ventas/"), para saber qué enlace resaltar.
  const pathname = usePathname();

  // Con `trailingSlash` las rutas llegan como "/productos/".
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <aside className="bg-sidebar text-sidebar-foreground md:sticky md:border-r md:border-white/5 md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col">
      <div className="flex items-center gap-3 px-4 py-4 md:px-6 md:pt-7 md:pb-8">
        <BusinessLogo className="shrink-0" />
        <span className="min-w-0 truncate font-display text-lg font-semibold tracking-tight text-white">
          <BusinessName />
        </span>
      </div>

      <nav
        aria-label="Módulos"
        className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:pb-6"
      >
        {navItems.map(({ id, label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={id}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors",
                id === "configuracion" && "md:mt-auto",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                active ? "bg-white/10 font-medium text-white" : "hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className={cn("size-5 shrink-0", active ? "text-accent-light" : "opacity-70")} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
