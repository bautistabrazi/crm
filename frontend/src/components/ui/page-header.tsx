/** Encabezado de cada pantalla. */
interface PageHeaderProps {
  /** Título grande (ej: "Ventas"). */
  title: React.ReactNode;
  /** Explicación breve debajo del título. */
  description?: string;
  /** Botones de acción a la derecha del título (ej: "Nueva venta"). */
  actions?: React.ReactNode;
}

/** Título de la pantalla con su descripción y botones a la derecha. */
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 text-muted">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </header>
  );
}
