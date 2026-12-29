/** Pantalla Ventas (/ventas): resumen, aviso de comisiones, filtro por estado, tabla y formulario. */
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { PlusIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";
import { formatCurrency } from "@/lib/format";
import { useSettings } from "@/modules/configuracion";
import { useContacts } from "@/modules/contactos";
import { useProducts } from "@/modules/productos";
import { isActive } from "../calc";
import { salesMissingFees } from "../fees";
import { saleStatusLabels } from "../labels";
import { loadDemoSales, salesStore, useSales, type SaleInput } from "../store";
import type { Sale, SaleStatus } from "../types";
import { SaleForm } from "./sale-form";
import { SalesSummary } from "./sales-summary";
import { SalesTable } from "./sales-table";

/** null = cerrado, "new" = creando, Sale = editando esa venta. */
type FormState = null | "new" | Sale;
/** Qué ventas se muestran. */
type Filter = "todas" | SaleStatus;

/** Botones del filtro, con su texto. */
const filters: { value: Filter; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "pendiente", label: "Pendientes" },
  { value: "pagada", label: "Pagadas" },
  { value: "enviada", label: "Enviadas" },
  { value: "entregada", label: "Entregadas" },
  { value: "cancelada", label: "Canceladas" },
];

/** Pantalla de Ventas. */
export function VentasView() {
  const sales = useSales();
  const products = useProducts();
  const contacts = useContacts();
  const [form, setForm] = useState<FormState>(null);
  const [filter, setFilter] = useState<Filter>("todas");
  const { channelFees } = useSettings();

  // Ventas viejas sin comisión que, con las comisiones configuradas, deberían tenerla.
  const missingFees = salesMissingFees(sales, channelFees, new Map(products.map((p) => [p.id, p])));
  const missingTotal = missingFees.reduce((sum, m) => sum + m.amount, 0);

  /** Pide confirmación y completa la comisión de las ventas viejas que no la tienen. */
  function completeFees() {
    const count = missingFees.length;
    const message = `¿Completar la comisión de ${count} ${count === 1 ? "venta" : "ventas"} por ${formatCurrency(missingTotal)} en total? Se calcula con las comisiones de Configuración y Productos.`;
    if (window.confirm(message)) {
      salesStore.applyFees(missingFees.map(({ sale, amount }) => ({ id: sale.id, fees: amount })));
    }
  }

  // La venta que se está editando (si la ventana está abierta en modo edición).
  const editing = form !== null && form !== "new" ? form : undefined;
  // Más recientes primero.
  const visible = (filter === "todas" ? sales : sales.filter((s) => s.status === filter)).toSorted(
    (a, b) => b.date.localeCompare(a.date) || b.number - a.number,
  );

  /** Guarda lo que devolvió el formulario (crea o edita) y cierra la ventana. */
  function handleSubmit(values: SaleInput) {
    if (editing) salesStore.update(editing.id, values);
    else salesStore.create(values);
    setForm(null);
  }

  /** Pide confirmación y, si se acepta, elimina la venta (devolviendo el stock). */
  function handleDelete(sale: Sale) {
    const stockNote = isActive(sale) ? " Los productos vuelven al stock." : "";
    if (window.confirm(`¿Eliminar la venta #${sale.number}?${stockNote} Esta acción no se puede deshacer.`)) {
      salesStore.remove(sale.id);
    }
  }

  return (
    <>
      <PageHeader
        title="Ventas"
        description="Registrá y seguí las ventas de todos tus canales."
        actions={
          <Button onClick={() => setForm("new")}>
            <PlusIcon />
            Nueva venta
          </Button>
        }
      />

      {sales.length === 0 ? (
        <EmptyState
          message="Todavía no hay ventas registradas."
          actions={
            <>
              <Button onClick={() => setForm("new")}>
                <PlusIcon />
                Registrar venta
              </Button>
              <Button variant="secondary" onClick={loadDemoSales}>
                Cargar ventas de ejemplo
              </Button>
            </>
          }
        />
      ) : (
        <>
          <SalesSummary sales={sales} />

          {missingFees.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3 text-sm">
              <p>
                {missingFees.length === 1 ? "Hay 1 venta" : `Hay ${missingFees.length} ventas`} sin comisión
                cargada en canales que cobran comisión. Con lo configurado serían{" "}
                <strong className="tabular-nums">{formatCurrency(missingTotal)}</strong>.
              </p>
              <Button variant="secondary" onClick={completeFees}>
                Completar comisiones
              </Button>
            </div>
          )}

          <div role="group" aria-label="Filtrar por estado" className="mb-4 flex gap-1 overflow-x-auto">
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

          {visible.length === 0 ? (
            <EmptyState
              message={`No hay ventas con estado "${saleStatusLabels[filter as SaleStatus]}".`}
            />
          ) : (
            <SalesTable sales={visible} contacts={contacts} onEdit={setForm} onDelete={handleDelete} />
          )}
        </>
      )}

      {form !== null && (
        <Dialog
          title={editing ? `Editar venta #${editing.number}` : "Nueva venta"}
          size="lg"
          onClose={() => setForm(null)}
        >
          <SaleForm
            sale={editing}
            products={products}
            contacts={contacts}
            onSubmit={handleSubmit}
            onCancel={() => setForm(null)}
          />
        </Dialog>
      )}
    </>
  );
}
