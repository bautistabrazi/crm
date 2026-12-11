interface EmptyStateProps {
  message: string;
  /** Botones para salir del estado vacío (ej: "Agregar el primero"). */
  actions?: React.ReactNode;
}

export function EmptyState({ message, actions }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border px-6 py-16 text-center text-sm text-muted">
      <p>{message}</p>
      {actions && <div className="flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
