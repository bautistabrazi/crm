/** Gráfico de barras con la facturación por día o por mes. */
"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { formatMoney, formatMoneyShort } from "@/lib/format";
import type { DailyPoint } from "../types";

interface RevenueChartProps {
  /** Una barra por día o mes, en orden. */
  points: DailyPoint[];
  /** true si cada barra es un mes en vez de un día. */
  monthly: boolean;
}

// Formatos de fecha para los ejes y el detalle (ej: "29 dic", "lun 29", "diciembre de 2026").
const dayLabel = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short" });
const weekdayLabel = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric" });
const monthLabel = new Intl.DateTimeFormat("es-AR", { month: "short" });
const fullDayLabel = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long" });
const fullMonthLabel = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric" });

/** Redondea el máximo del eje a un número "lindo" (1, 2, 2,5 o 5 × 10ⁿ). */
function niceMax(value: number): number {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * power >= value) ?? 10;
  return step * power;
}

/** Barras de facturación por día o por mes, con detalle al pasar el mouse. */
export function RevenueChart({ points, monthly }: RevenueChartProps) {
  // Barra que tiene el mouse o el foco encima (null = ninguna).
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...points.map((p) => p.revenue)));
  const ticks = [max, max / 2, 0];

  // Con muchas barras se muestran algunas fechas para que no se pisen.
  const labelEvery = points.length <= 8 ? 1 : points.length <= 16 ? 2 : Math.ceil(points.length / 6);
  // Fecha corta para el eje de abajo.
  const short = (d: Date) =>
    monthly ? monthLabel.format(d) : points.length <= 8 ? weekdayLabel.format(d) : dayLabel.format(d);
  // Fecha completa para el detalle al pasar el mouse.
  const long = (d: Date) => (monthly ? fullMonthLabel.format(d) : fullDayLabel.format(d));

  const hovered = active !== null ? points[active] : null;

  return (
    <div>
      <div className="flex gap-3">
        {/* Eje Y */}
        <div className="flex h-56 flex-col justify-between pb-px text-right text-xs text-muted tabular-nums">
          {ticks.map((t) => (
            <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-1/2">
              {formatMoneyShort(t)}
            </span>
          ))}
        </div>

        <div className="relative min-w-0 flex-1">
          {/* Líneas de referencia */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56">
            <div className="absolute inset-x-0 top-0 border-t border-dashed border-border" />
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-border" />
            <div className="absolute inset-x-0 bottom-0 border-t border-foreground/25" />
          </div>

          <div
            role="list"
            aria-label="Facturación por período"
            className="relative flex h-56 items-end gap-0.5"
            onPointerLeave={() => setActive(null)}
          >
            {points.map((point, i) => (
              <div
                key={point.date.toISOString()}
                role="listitem"
                tabIndex={0}
                aria-label={`${long(point.date)}: ${formatMoney(point.revenue)}, ${point.salesCount} ${point.salesCount === 1 ? "venta" : "ventas"}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                // El área sensible es toda la columna, no solo la barra.
                className="group flex h-full min-w-0 flex-1 cursor-default items-end justify-center rounded-md outline-none focus-visible:bg-accent-soft"
              >
                <div
                  className={cn(
                    "w-full max-w-10 rounded-t transition-colors",
                    active === i ? "bg-accent-hover" : "bg-accent",
                  )}
                  style={{ height: `${(point.revenue / max) * 100}%` }}
                />
              </div>
            ))}
          </div>

          {hovered && active !== null && (
            <div
              role="status"
              className="pointer-events-none absolute top-2 z-10 rounded-lg bg-foreground px-3 py-2 text-xs whitespace-nowrap text-background shadow-lg"
              style={{
                left: `${((active + 0.5) / points.length) * 100}%`,
                transform: `translateX(${active / points.length > 0.6 ? "-100%" : active / points.length < 0.2 ? "0" : "-50%"})`,
              }}
            >
              <p className="font-display text-base font-semibold tabular-nums">
                {formatMoney(hovered.revenue)}
              </p>
              <p className="text-background/70">
                {long(hovered.date)} · {hovered.salesCount}{" "}
                {hovered.salesCount === 1 ? "venta" : "ventas"}
              </p>
            </div>
          )}

          {/* Eje X */}
          <div aria-hidden="true" className="mt-2 flex gap-0.5 text-xs text-muted">
            {points.map((point, i) => (
              <span key={point.date.toISOString()} className="min-w-0 flex-1 text-center whitespace-nowrap">
                {i % labelEvery === 0 ? short(point.date) : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted hover:text-foreground">Ver como tabla</summary>
        <table className="mt-2 w-full max-w-md">
          <thead className="text-left text-muted">
            <tr>
              <th className="py-1 font-medium">{monthly ? "Mes" : "Día"}</th>
              <th className="py-1 text-right font-medium">Ventas</th>
              <th className="py-1 text-right font-medium">Facturación</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date.toISOString()} className="border-t border-border">
                <td className="py-1">{long(point.date)}</td>
                <td className="py-1 text-right tabular-nums">{point.salesCount}</td>
                <td className="py-1 text-right tabular-nums">{formatMoney(point.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
