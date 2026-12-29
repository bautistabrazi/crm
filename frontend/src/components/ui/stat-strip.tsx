/** Un indicador de la franja. */
export interface StatItem {
  /** Nombre (ej: "Facturado"). */
  label: string;
  /** Valor ya formateado (ej: "$ 120.000"). */
  value: string;
  /** Resalta el valor en color de advertencia. */
  highlight?: boolean;
}

/**
 * Franja de 4 indicadores arriba de una lista (2×2 en pantallas chicas).
 * Pensada para exactamente 4 ítems.
 */
export function StatStrip({ items }: { items: StatItem[] }) {
  return (
    <dl className="mb-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="min-w-0 border-border px-4 py-4 sm:px-5 not-last:border-r max-lg:nth-2:border-r-0 max-lg:nth-[-n+2]:border-b"
        >
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd
            className={`mt-1 truncate font-display text-xl font-semibold tracking-tight tabular-nums sm:text-2xl ${item.highlight ? "text-warning" : ""}`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
