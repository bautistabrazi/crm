/** Panel para cargar facturas emitidas o recibidas del mes y ver su IVA. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PlusIcon, TrashIcon } from "@/components/ui/icons";
import { NumberField } from "@/components/ui/number-field";
import { Panel } from "@/components/ui/panel";
import { SelectField } from "@/components/ui/select-field";
import { formatCurrency } from "@/lib/format";
import { invoiceTotal, invoiceVat, splitAmount, vatRates } from "../calc";
import { invoicesStore } from "../store";
import type { Invoice, InvoiceKind, Jurisdiction, VatRate } from "../types";

interface InvoicePanelProps {
  /** Emitidas (lo que facturaste) o recibidas (lo que te facturaron). */
  kind: InvoiceKind;
  /** Mes elegido, "AAAA-MM"; las facturas nuevas se guardan en ese mes. */
  period: string;
  /** Facturas de este tipo en el mes elegido. */
  invoices: Invoice[];
  /** Provincias de ingresos brutos; solo se usan en las facturas emitidas. */
  jurisdictions: Jurisdiction[];
}

/** Textos del panel según el tipo de factura. */
const texts: Record<InvoiceKind, { title: string; description: string; placeholder: string; vat: string }> = {
  emitida: {
    title: "Lo que facturaste",
    description: "Tus ventas: su IVA es el débito fiscal.",
    placeholder: "Cliente o concepto",
    vat: "IVA débito",
  },
  recibida: {
    title: "Lo que te facturaron",
    description: "Facturas A de tus compras: su IVA es crédito fiscal.",
    placeholder: "Proveedor o concepto",
    vat: "IVA crédito",
  },
};

// Opciones de los desplegables, armadas una sola vez.
const rateOptions = vatRates.map((rate) => ({
  value: String(rate),
  label: `${String(rate).replace(".", ",")} %`,
}));

const modeOptions = [
  { value: "total", label: "Total con IVA" },
  { value: "neto", label: "Neto sin IVA" },
];

/** Formulario rápido arriba y tabla con las facturas del mes abajo. */
export function InvoicePanel({ kind, period, invoices, jurisdictions }: InvoicePanelProps) {
  const t = texts[kind];
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const [rate, setRate] = useState<VatRate>(21);
  const [includesVat, setIncludesVat] = useState(true);
  const [description, setDescription] = useState("");
  const [province, setProvince] = useState("");
  // Cambia después de agregar, para vaciar el campo del monto.
  const [formKey, setFormKey] = useState(0);

  // Elegir provincia solo tiene sentido si factura en más de una.
  const showProvince = kind === "emitida" && jurisdictions.length > 1;
  const selectedProvince = jurisdictions.some((j) => j.province === province)
    ? province
    : jurisdictions[0]?.province;

  // Neto, IVA y total del monto que se está escribiendo, para mostrarlos antes de agregar.
  const preview = amount ? splitAmount(amount, rate, includesVat) : undefined;
  // Totales de la tabla.
  const totals = invoices.reduce(
    (acc, invoice) => ({
      net: acc.net + invoice.net,
      vat: acc.vat + invoiceVat(invoice),
      total: acc.total + invoiceTotal(invoice),
    }),
    { net: 0, vat: 0, total: 0 },
  );

  /** Guarda la factura con su neto calculado y vacía el monto y el detalle. */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!preview) return;
    invoicesStore.create({
      kind,
      period,
      net: preview.net,
      rate,
      description: description.trim() || undefined,
      province: kind === "emitida" ? selectedProvince : undefined,
    });
    setAmount(undefined);
    setDescription("");
    setFormKey((k) => k + 1);
  }

  return (
    <Panel title={t.title} description={t.description}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-[1fr_9.5rem_6.5rem]">
          <NumberField
            key={formKey}
            label="Monto"
            prefix="$"
            value={amount}
            onCommit={setAmount}
            autoComplete="off"
          />
          <SelectField
            label="El monto es"
            value={includesVat ? "total" : "neto"}
            onChange={(e) => setIncludesVat(e.target.value === "total")}
            options={modeOptions}
          />
          <SelectField
            label="IVA"
            value={String(rate)}
            onChange={(e) => setRate(Number(e.target.value) as VatRate)}
            options={rateOptions}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          {showProvince && (
            <SelectField
              aria-label="Provincia"
              value={selectedProvince}
              onChange={(e) => setProvince(e.target.value)}
              options={jurisdictions.map((j) => ({ value: j.province, label: j.province }))}
              className="w-44"
            />
          )}
          <Field
            aria-label="Detalle (opcional)"
            placeholder={`${t.placeholder} (opcional)`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            autoComplete="off"
            className="min-w-40 flex-1"
          />
          <Button type="submit" disabled={!preview} className="h-11">
            <PlusIcon />
            Agregar
          </Button>
        </div>
        <p className="min-h-5 text-sm text-muted tabular-nums" aria-live="polite">
          {preview &&
            `Neto ${formatCurrency(preview.net)} · IVA ${formatCurrency(preview.vat)} · Total ${formatCurrency(preview.total)}`}
        </p>
      </form>

      {invoices.length === 0 ? (
        <p className="mt-2 rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
          Nada cargado en este mes.
        </p>
      ) : (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium">Detalle</th>
                <th className="py-2 pr-3 text-right font-medium">Neto</th>
                <th className="py-2 pr-3 text-right font-medium">IVA</th>
                <th className="py-2 pr-3 text-right font-medium">Total</th>
                <th className="w-10 py-2">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-border last:border-0">
                  <td className="max-w-40 truncate py-2 pr-3">
                    {invoice.description ?? <span className="text-muted">Sin detalle</span>}
                    {showProvince && (
                      <span className="block text-xs text-muted">
                        {jurisdictions.some((j) => j.province === invoice.province)
                          ? invoice.province
                          : jurisdictions[0].province}
                      </span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-right">{formatCurrency(invoice.net)}</td>
                  <td className="py-2 pr-3 text-right whitespace-nowrap">
                    {formatCurrency(invoiceVat(invoice))}
                    <span className="ml-1 text-xs text-muted">
                      {String(invoice.rate).replace(".", ",")} %
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right font-medium">
                    {formatCurrency(invoiceTotal(invoice))}
                  </td>
                  <td className="py-1 text-right">
                    <Button
                      variant="danger"
                      size="icon"
                      onClick={() => invoicesStore.remove(invoice.id)}
                      aria-label={`Eliminar ${invoice.description ?? "factura"}`}
                      title="Eliminar"
                    >
                      <TrashIcon />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="font-semibold">
              <tr className="border-t-2 border-border">
                <td className="py-2 pr-3">Total del mes</td>
                <td className="py-2 pr-3 text-right">{formatCurrency(totals.net)}</td>
                <td className="py-2 pr-3 text-right">{formatCurrency(totals.vat)}</td>
                <td className="py-2 pr-3 text-right">{formatCurrency(totals.total)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </Panel>
  );
}
