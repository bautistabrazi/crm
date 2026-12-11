"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { businessConfig } from "@/config/business";
import { modules } from "@/config/modules";
import { cn } from "@/lib/cn";

const navItems = [{ id: "inicio", label: "Inicio", href: "/" }, ...modules];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside className="border-b border-border bg-surface md:w-60 md:shrink-0 md:border-b-0 md:border-r">
      <div className="px-4 py-4 md:px-5 md:py-6">
        <span className="text-lg font-semibold">{businessConfig.name}</span>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:px-3">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors",
              isActive(item.href)
                ? "bg-accent text-accent-foreground font-medium"
                : "text-muted hover:bg-border/50 hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
