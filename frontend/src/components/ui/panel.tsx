import { cn } from "@/lib/cn";

interface PanelProps {
  title: string;
  /** Aclaración breve debajo del título. */
  description?: string;
  /** Clases extra para el contenedor. */
  className?: string;
  children: React.ReactNode;
}

/** Tarjeta con título para agrupar un bloque de contenido. */
export function Panel({ title, description, className, children }: PanelProps) {
  return (
    <section className={cn("min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6", className)}>
      <header className="mb-5">
        <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
      </header>
      {children}
    </section>
  );
}
