"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon } from "@/components/ui/icons";
import { businessConfig } from "@/config/business";
import { modules } from "@/config/modules";
import { cn } from "@/lib/cn";

const navItems = [{ id: "inicio", label: "Inicio", href: "/", icon: HomeIcon }, ...modules];

export function Sidebar() {
  const pathname = usePathname();

  // Con `trailingSlash` las rutas llegan como "/productos/".
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <aside className="bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col">
      <div className="flex items-center gap-3 px-4 py-4 md:px-6 md:pt-7 md:pb-8">
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-lg bg-accent font-display text-lg font-bold text-accent-foreground"
        >
          {businessConfig.name.charAt(0)}
        </span>
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          {businessConfig.name}
        </span>
      </div>

      <nav
        aria-label="Módulos"
        className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0"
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
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                active ? "bg-white/10 font-medium text-white" : "hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className={cn("size-5 shrink-0", active ? "text-emerald-300" : "opacity-70")} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
