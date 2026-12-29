/** Pantalla de inicio (/): una tarjeta por módulo. */
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { modules } from "@/config/modules";
import { BusinessName } from "@/modules/configuracion";

/** Muestra el nombre del negocio y las tarjetas que llevan a cada módulo. */
export default function HomePage() {
  return (
    <>
      <PageHeader title={<BusinessName />} description="¿Qué querés gestionar hoy?" />
      <nav aria-label="Módulos" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map(({ id, href, label, description, icon: Icon }) => (
          <Link
            key={id}
            href={href}
            className="group flex gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-strong transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <Icon />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold tracking-tight">
                {label}
              </span>
              <span className="mt-1 block text-sm text-muted">{description}</span>
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
