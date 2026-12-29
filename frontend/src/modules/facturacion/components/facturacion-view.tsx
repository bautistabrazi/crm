/** Pantalla Facturación (/facturacion): calculadora de IVA e ingresos brutos del mes. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { StatStrip } from "@/components/ui/stat-strip";
import { formatCurrency } from "@/lib/format";
import { currentPeriod, periodLabel, shiftPeriod, summarize } from "../calc";
import { useInvoices, useJurisdictions } from "../store";
import { GrossIncomePanel } from "./gross-income-panel";
import { InvoicePanel } from "./invoice-panel";

/** Pantalla de Facturación. Arriba se elige el mes; todo lo de abajo muestra ese mes. */
export function FacturacionView() {
  const allInvoices = useInvoices();
  const jurisdictions = useJurisdictions();
  const [period, setPeriod] = useState(currentPeriod);

  // Facturas del mes elegido, en el orden en que se cargaron.
  const invoices = allInvoices
    .filter((invoice) => invoice.period === period)
    .toSorted((a, b) => a.createdAt.localeCompare(b.createdAt));
  const summary = summarize(invoices);
  const owes = summary.balance > 0;

  return (
    <>
      <PageHeader
        title="Facturación"
        description="Calculadora rápida del IVA y los ingresos brutos del mes."
        actions={
          <div role="group" aria-label="Mes" className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setPeriod((p) => shiftPeriod(p, -1))}
              aria-label="Mes anterior"
              title="Mes anterior"
            >
              ‹
            </Button>
            <span className="min-w-40 text-center font-medium first-letter:uppercase" aria-live="polite">
              {periodLabel(period)}
            </span>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setPeriod((p) => shiftPeriod(p, 1))}
              aria-label="Mes siguiente"
              title="Mes siguiente"
            >
              ›
            </Button>
          </div>
        }
      />

      <StatStrip
        items={[
          { label: "Facturado (con IVA)", value: formatCurrency(summary.billed) },
          { label: "IVA débito", value: formatCurrency(summary.debit) },
          { label: "IVA crédito", value: formatCurrency(summary.credit) },
          {
            label: owes ? "IVA a pagar" : "Saldo a favor",
            value: formatCurrency(Math.abs(summary.balance)),
            highlight: owes,
          },
        ]}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <InvoicePanel
          kind="emitida"
          period={period}
          invoices={invoices.filter((i) => i.kind === "emitida")}
          jurisdictions={jurisdictions}
        />
        <InvoicePanel
          kind="recibida"
          period={period}
          invoices={invoices.filter((i) => i.kind === "recibida")}
          jurisdictions={jurisdictions}
        />
      </div>

      <GrossIncomePanel
        invoices={invoices}
        jurisdictions={jurisdictions}
        vatBalance={summary.balance}
      />

      <p className="mt-6 text-sm text-muted">
        Es una estimación: no descuenta percepciones, retenciones ni el saldo a favor de meses
        anteriores, y no aplica los coeficientes del Convenio Multilateral. Para la declaración jurada, confirmalo con tu contador.
      </p>
    </>
  );
}
