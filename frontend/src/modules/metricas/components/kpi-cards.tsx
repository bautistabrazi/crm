import { cn } from "@/lib/cn";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";
import { change } from "../calc";
import type { Summary } from "../types";

interface KpiCardsProps {
  current: Summary;
  previous: Summary;
}

export function KpiCards({ current, previous }: KpiCardsProps) {
  const noCost = current.costCoverage === 0;
  const partialCost = !noCost && current.missingCost.length > 0;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Card
        label="Facturación"
        value={formatMoney(current.revenue)}
        detail={`${formatNumber(current.units)} ${current.units === 1 ? "unidad vendida" : "unidades vendidas"}`}
        delta={change(current.revenue, previous.revenue)}
      />
      <Card
        label="Ingreso neto"
        value={formatMoney(current.net)}
        detail={`Sin ${formatMoney(current.fees)} de comisiones y ${formatMoney(current.shipping)} de envíos`}
        delta={change(current.net, previous.net)}
      />
      <Card
        label="Ganancia"
        value={noCost ? "—" : formatMoney(current.profit)}
        detail={
          noCost
            ? "Cargá el costo de tus productos para verla."
            : `Margen ${formatPercent(current.margin ?? 0)}`
        }
        note={partialCost ? `Sin contar: ${current.missingCost.join(", ")} (sin costo cargado).` : undefined}
        delta={noCost ? undefined : change(current.profit, previous.profit)}
        accent
      />
      <Card
        label="Ventas"
        value={formatNumber(current.salesCount)}
        detail={`Ticket promedio ${formatMoney(current.averageTicket)}`}
        delta={change(current.salesCount, previous.salesCount)}
      />
    </div>
  );
}

interface CardProps {
  label: string;
  value: string;
  detail: string;
  /** Aviso en color de advertencia (ej: productos sin costo). */
  note?: string;
  /** Variación contra el período anterior; null = no hubo ventas antes. */
  delta?: number | null;
  /** Destaca la tarjeta (la ganancia es el número que más importa). */
  accent?: boolean;
}

function Card({ label, value, detail, note, delta, accent }: CardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-5",
        accent ? "border-accent/30 bg-accent-soft" : "border-border bg-surface",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className={cn("text-sm font-medium", accent ? "text-accent-strong" : "text-muted")}>
          {label}
        </h3>
        {delta !== undefined && <Delta value={delta} />}
      </div>
      <p className="mt-2 truncate font-display text-3xl font-semibold tracking-tight tabular-nums">
        {value}
      </p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
      {note && <p className="mt-2 text-xs text-warning">{note}</p>}
    </div>
  );
}

/** Flecha y porcentaje: el texto dice la dirección, el color solo acompaña. */
function Delta({ value }: { value: number | null }) {
  if (value === null) {
    return (
      <span className="shrink-0 text-xs text-muted" title="No hubo ventas en el período anterior">
        Sin comparación
      </span>
    );
  }
  const up = value >= 0;
  return (
    <span
      title="Comparado con el período anterior del mismo largo"
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold tabular-nums",
        up ? "bg-accent/10 text-accent-strong" : "bg-danger-soft text-danger",
      )}
    >
      <span aria-hidden="true">{up ? "↑" : "↓"}</span>
      <span className="sr-only">{up ? "Subió" : "Bajó"}</span>
      {formatPercent(Math.abs(value))}
    </span>
  );
}
