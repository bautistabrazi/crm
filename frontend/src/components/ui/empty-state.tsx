interface EmptyStateProps {
  /** Texto que explica por qué no hay nada. */
  message: string;
  /** Botones para salir del estado vacío (ej: "Agregar el primero"). */
  actions?: React.ReactNode;
}

/** Recuadro punteado que se muestra cuando una lista está vacía. */
export function EmptyState({ message, actions }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-20 text-center">
      <p className="max-w-sm text-muted">{message}</p>
      {actions && <div className="flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
