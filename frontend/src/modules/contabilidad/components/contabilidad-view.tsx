/**
 * Pantalla completa de Contabilidad (/contabilidad): selector de período,
 * resumen, filtro, tabla de movimientos y ventana para cargar egresos.
 */
"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { PlusIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { StatStrip } from "@/components/ui/stat-strip";
import { cn } from "@/lib/cn";
import { formatCurrency, formatDate } from "@/lib/format";
import { useContacts } from "@/modules/contactos";
import { PeriodPicker, periodRange, periods, type PeriodId } from "@/modules/metricas";
import { useSales } from "@/modules/ventas";
import { movementsIn, summarizeMovements } from "../calc";
import { expensesStore, useExpenses } from "../store";
import type { Expense, MovementType } from "../types";
import { ExpenseForm, type ExpenseFormValues } from "./expense-form";
import { MovementsTable } from "./movements-table";

/** null = cerrado, "new" = creando, Expense = editando ese egreso. */
type FormState = null | "new" | Expense;
/** Qué movimientos se muestran en la tabla. */
type Filter = "todos" | MovementType;

/** Botones del filtro, con su texto. */
const filters: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "ingreso", label: "Ingresos" },
  { value: "egreso", label: "Egresos" },
];

/** Pantalla de Contabilidad. */
export function ContabilidadView() {
  // Datos guardados: la pantalla se actualiza sola cuando cambian.
  const sales = useSales();
  const expenses = useExpenses();
  const contacts = useContacts();
  // Estado de la pantalla: período elegido, filtro y si la ventana del formulario está abierta.
  const [period, setPeriod] = useState<PeriodId>("mes");
  const [filter, setFilter] = useState<Filter>("todos");
  const [form, setForm] = useState<FormState>(null);

  // useMemo guarda el resultado y solo lo recalcula si cambian las ventas, los egresos o el período.
  const movements = useMemo(
    () => movementsIn(sales, expenses, periodRange(period)),
    [sales, expenses, period],
  );
  const summary = summarizeMovements(movements);
  const visible = filter === "todos" ? movements : movements.filter((m) => m.type === filter);
  const periodLabel = periods.find((p) => p.id === period)?.label.toLowerCase();

  const editing = form !== null && form !== "new" ? form : undefined;

  /** Guarda lo que devolvió el formulario (crea o edita) y cierra la ventana. */
  function handleSubmit(values: ExpenseFormValues) {
    if (editing) expensesStore.update(editing.id, values);
    else expensesStore.create(values);
    setForm(null);
  }

  /** Pide confirmación y, si se acepta, elimina el egreso. */
  function handleDelete(expense: Expense) {
    const message = `¿Eliminar el egreso de ${formatCurrency(expense.amount)} del ${formatDate(expense.date)}? Esta acción no se puede deshacer.`;
    if (window.confirm(message)) expensesStore.remove(expense.id);
  }

  // Mensaje cuando la tabla queda vacía, según el filtro elegido.
  const emptyMessage =
    filter === "ingreso"
      ? `No hay ventas cobradas en este período (${periodLabel}).`
      : filter === "egreso"
        ? `No hay egresos cargados en este período (${periodLabel}).`
        : `No hay movimientos en este período (${periodLabel}).`;

  return (
    <>
      <PageHeader
        title="Contabilidad"
        description="Las ventas cobradas entran solas como ingresos; los egresos los cargás vos."
        actions={
          <Button onClick={() => setForm("new")}>
            <PlusIcon />
            Nuevo egreso
          </Button>
        }
      />

      <div className="-mt-4 mb-6 flex min-w-0">
        <PeriodPicker value={period} onChange={setPeriod} />
      </div>

      <StatStrip
        items={[
          { label: `Ingresos (${summary.salesCount} ${summary.salesCount === 1 ? "venta" : "ventas"})`, value: formatCurrency(summary.income) },
          { label: `Egresos (${summary.expensesCount})`, value: formatCurrency(summary.expenses) },
          {
            label: "Resultado",
            value: formatCurrency(summary.result),
            highlight: summary.result < 0,
          },
          {
            label: "Egresos sobre ingresos",
            value:
              summary.income > 0
                ? `${Math.round((summary.expenses / summary.income) * 100)} %`
                : "—",
          },
        ]}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filtrar por tipo" className="flex gap-1 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "h-9 shrink-0 rounded-lg px-3.5 text-sm font-medium transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                filter === f.value
                  ? "bg-foreground text-background"
                  : "text-muted hover:bg-surface hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          Las ventas figuran por lo que te queda después de la comisión y el envío. Pasá el mouse por el
          monto para ver el detalle.
        </p>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          message={emptyMessage}
          actions={
            filter !== "ingreso" && (
              <Button onClick={() => setForm("new")}>
                <PlusIcon />
                Cargar egreso
              </Button>
            )
          }
        />
      ) : (
        <MovementsTable
          movements={visible}
          contacts={contacts}
          onEdit={setForm}
          onDelete={handleDelete}
        />
      )}

      {form !== null && (
        <Dialog title={editing ? "Editar egreso" : "Nuevo egreso"} onClose={() => setForm(null)}>
          <ExpenseForm
            expense={editing}
            contacts={contacts}
            onSubmit={handleSubmit}
            onCancel={() => setForm(null)}
          />
        </Dialog>
      )}
    </>
  );
}
