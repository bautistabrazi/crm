/** Gráfico de cascada "De la facturación a la ganancia". */
import { cn } from "@/lib/cn";
import { formatMoney, formatPercent } from "@/lib/format";
import type { Summary } from "../types";

/** Un renglón de la cascada. */
interface Step {
  label: string;
  amount: number;
  /** total = lo facturado; minus = se descuenta; unknown = sin costo cargado; result = ganancia. */
  kind: "total" | "minus" | "unknown" | "result";
}

/**
 * Cascada de la facturación a la ganancia: cada renglón descuenta una parte
 * y la barra muestra dónde queda dentro de lo facturado.
 */
export function MoneyFlow({ summary }: { summary: Summary }) {
  const steps: Step[] = [
    { label: "Facturación", amount: summary.revenue, kind: "total" },
    { label: "Comisiones", amount: summary.fees, kind: "minus" },
    { label: "Envíos", amount: summary.shipping, kind: "minus" },
    { label: "Costo de mercadería", amount: summary.goodsCost, kind: "minus" },
    ...(summary.netWithoutCost !== 0
      ? [{ label: "Productos sin costo cargado", amount: summary.netWithoutCost, kind: "unknown" as const }]
      : []),
    { label: "Ganancia", amount: summary.profit, kind: "result" },
  ];

  // Todo se mide como porcentaje de lo facturado (|| 1 evita dividir por 0).
  const base = summary.revenue || 1;
  // Monto → ancho o posición de la barra en % (entre 0 y 100).
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / base) * 100))}%`;
  // Lo que va quedando después de cada descuento; ahí arranca la barra siguiente.
  let remaining = summary.revenue;

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step) => {
        let left = 0;
        let width = step.amount;
        if (step.kind === "minus" || step.kind === "unknown") {
          remaining -= step.amount;
          left = remaining;
        }
        if (step.kind === "result") width = Math.max(0, step.amount);

        return (
          <div key={step.label} className="grid grid-cols-[9.5rem_1fr_6.5rem] items-center gap-3 text-sm max-sm:grid-cols-[1fr_auto]">
            <span className={cn(step.kind === "result" ? "font-semibold" : "text-muted")}>
              {step.kind === "minus" && <span aria-hidden="true">− </span>}
              {step.label}
            </span>
            <div className="relative h-6 rounded bg-background max-sm:order-last max-sm:col-span-2">
              <div
                className={cn(
                  "absolute inset-y-0 rounded",
                  step.kind === "total" && "bg-foreground/70",
                  step.kind === "minus" && "bg-muted/35",
                  step.kind === "result" && "bg-accent",
                )}
                style={{
                  left: pct(left),
                  width: pct(width),
                  ...(step.kind === "unknown" && {
                    backgroundImage:
                      "repeating-linear-gradient(45deg, var(--warning) 0 2px, transparent 2px 6px)",
                    opacity: 0.6,
                  }),
                }}
              />
            </div>
            <span
              className={cn(
                "text-right tabular-nums",
                step.kind === "result" ? "font-display text-base font-semibold" : "",
              )}
            >
              {step.kind === "minus" && step.amount > 0 ? "−" : ""}
              {formatMoney(step.amount)}
            </span>
          </div>
        );
      })}

      <p className="mt-1 text-xs text-muted">
        {summary.margin !== null &&
          `De cada $ 100 que facturás con costo conocido, te quedan $ ${Math.round(summary.margin * 100)} (${formatPercent(summary.margin)}). `}
        {summary.netWithoutCost !== 0 &&
          "La parte rayada es de productos sin costo: no se sabe cuánto ganaste con ellos."}
      </p>
    </div>
  );
}
