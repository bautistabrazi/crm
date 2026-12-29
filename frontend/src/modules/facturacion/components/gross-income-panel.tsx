/** Panel de ingresos brutos: provincias con su alícuota y el impuesto estimado del mes. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusIcon, TrashIcon } from "@/components/ui/icons";
import { NumberField } from "@/components/ui/number-field";
import { Panel } from "@/components/ui/panel";
import { SelectField } from "@/components/ui/select-field";
import { formatCurrency } from "@/lib/format";
import { grossIncome } from "../calc";
import { provinces } from "../provinces";
import { jurisdictionsStore } from "../store";
import type { Invoice, Jurisdiction } from "../types";

interface GrossIncomePanelProps {
  /** Facturas del mes elegido. */
  invoices: Invoice[];
  /** Provincias cargadas; la primera es la principal. */
  jurisdictions: Jurisdiction[];
  /** IVA del mes: positivo = a pagar. */
  vatBalance: number;
}

/** Tabla por provincia y formulario para sumar otra provincia. */
export function GrossIncomePanel({ invoices, jurisdictions, vatBalance }: GrossIncomePanelProps) {
  // Provincias que todavía no se cargaron (para el desplegable de "sumar otra").
  const available = provinces.filter((p) => !jurisdictions.some((j) => j.province === p));
  const [province, setProvince] = useState<string>("");
  const [rate, setRate] = useState<number | undefined>(undefined);
  // Cambia después de agregar, para vaciar el campo de la alícuota.
  const [formKey, setFormKey] = useState(0);

  const selected = available.includes(province as (typeof provinces)[number])
    ? province
    : available[0];
  const { rows, total } = grossIncome(invoices, jurisdictions);
  const vatToPay = Math.max(vatBalance, 0);

  /** Agrega la provincia elegida con su alícuota y limpia el formulario. */
  function handleAdd(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || rate === undefined) return;
    jurisdictionsStore.create({ province: selected, rate });
    setRate(undefined);
    setProvince("");
    setFormKey((k) => k + 1);
  }

  /** Pide confirmación y quita la provincia; el mensaje avisa qué pasa con sus facturas. */
  function handleDelete(jurisdiction: Jurisdiction, isMain: boolean) {
    const message = isMain
      ? `¿Quitar ${jurisdiction.province}? Es la provincia principal: pasa a serlo la siguiente.`
      : `¿Quitar ${jurisdiction.province}? Sus facturas pasan a contarse en la provincia principal.`;
    if (window.confirm(message)) jurisdictionsStore.remove(jurisdiction.id);
  }

  return (
    <Panel
      title="Ingresos brutos"
      description="Cargá la alícuota de cada provincia donde pagás. Se calcula sobre el neto (sin IVA) de lo que facturaste."
      className="mt-6"
    >
      {rows.length > 0 && (
        <div className="mb-5 overflow-x-auto">
          <table className="w-full text-sm tabular-nums">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium">Provincia</th>
                <th className="w-32 py-2 pr-3 font-medium">Alícuota</th>
                <th className="py-2 pr-3 text-right font-medium">Base (neto facturado)</th>
                <th className="py-2 pr-3 text-right font-medium">Ingresos brutos</th>
                <th className="w-10 py-2">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ jurisdiction, base, tax }, index) => (
                <tr key={jurisdiction.id} className="border-b border-border last:border-0">
                  <td className="py-2 pr-3">
                    {jurisdiction.province}
                    {index === 0 && rows.length > 1 && (
                      <span className="ml-2 rounded-md bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent-strong">
                        Principal
                      </span>
                    )}
                  </td>
                  <td className="py-1 pr-3">
                    <NumberField
                      aria-label={`Alícuota de ${jurisdiction.province}`}
                      suffix="%"
                      max={100}
                      value={jurisdiction.rate}
                      onCommit={(value) =>
                        jurisdictionsStore.update(jurisdiction.id, { rate: value ?? 0 })
                      }
                      autoComplete="off"
                    />
                  </td>
                  <td className="py-2 pr-3 text-right">{formatCurrency(base)}</td>
                  <td className="py-2 pr-3 text-right font-medium">{formatCurrency(tax)}</td>
                  <td className="py-1 text-right">
                    <Button
                      variant="danger"
                      size="icon"
                      onClick={() => handleDelete(jurisdiction, index === 0)}
                      aria-label={`Quitar ${jurisdiction.province}`}
                      title="Quitar"
                    >
                      <TrashIcon />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="font-semibold">
              <tr className="border-t-2 border-border">
                <td className="py-2 pr-3" colSpan={3}>
                  Total ingresos brutos
                </td>
                <td className="py-2 pr-3 text-right">{formatCurrency(total)}</td>
                <td />
              </tr>
              <tr>
                <td className="py-2 pr-3 text-muted" colSpan={3}>
                  Total estimado de impuestos del mes (IVA a pagar + ingresos brutos)
                </td>
                <td className="py-2 pr-3 text-right text-warning">
                  {formatCurrency(vatToPay + total)}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {available.length > 0 && (
        <form onSubmit={handleAdd} noValidate className="flex flex-wrap items-end gap-3">
          <SelectField
            label={rows.length === 0 ? "Provincia" : "Sumar otra provincia"}
            value={selected}
            onChange={(e) => setProvince(e.target.value)}
            options={available.map((p) => ({ value: p, label: p }))}
            className="w-56"
          />
          <NumberField
            key={formKey}
            label="Alícuota"
            suffix="%"
            max={100}
            value={rate}
            onCommit={setRate}
            autoComplete="off"
            className="w-32"
          />
          <Button type="submit" disabled={rate === undefined} className="h-11">
            <PlusIcon />
            Agregar
          </Button>
        </form>
      )}

      {rows.length > 1 && (
        <p className="mt-4 text-sm text-muted">
          Al cargar una factura elegís la provincia; las que no tienen una van a la principal.
        </p>
      )}
    </Panel>
  );
}
