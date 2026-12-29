/** Pantalla Métricas (/metricas): indicadores, gráfico, ranking, cascada y canales. */
"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { formatMoney } from "@/lib/format";
import { useProducts } from "@/modules/productos";
import { useSales } from "@/modules/ventas";
import { byChannel, collectedIn, revenueOverTime, summarize, topProducts } from "../calc";
import { inRange, periodRange, periods, previousRange, rangeDays } from "../period";
import type { PeriodId } from "../types";
import { ChannelsTable } from "./channels-table";
import { KpiCards } from "./kpi-cards";
import { MoneyFlow } from "./money-flow";
import { Panel } from "@/components/ui/panel";
import { PeriodPicker } from "./period-picker";
import { RevenueChart } from "./revenue-chart";
import { TopProducts } from "./top-products";

/** Pantalla de Métricas. Todo se recalcula al cambiar las ventas, los productos o el período. */
export function MetricasView() {
  const sales = useSales();
  const products = useProducts();
  const [period, setPeriod] = useState<PeriodId>("30dias");

  // useMemo guarda las cuentas y solo las rehace si cambian las ventas, los productos o el período.
  const data = useMemo(() => {
    const range = periodRange(period);
    const current = collectedIn(sales, range);
    const previous = collectedIn(sales, previousRange(range));
    const pending = sales.filter((s) => s.status === "pendiente" && inRange(s.date, range));
    return {
      range,
      current,
      summary: summarize(current),
      previousSummary: summarize(previous),
      points: revenueOverTime(current, range),
      monthly: rangeDays(range) > 62,
      top: topProducts(current, products),
      channels: byChannel(current),
      pendingCount: pending.length,
      pendingAmount: pending.reduce((sum, s) => sum + s.total, 0),
    };
  }, [sales, products, period]);

  const periodLabel = periods.find((p) => p.id === period)?.label.toLowerCase();

  if (sales.length === 0) {
    return (
      <>
        <PageHeader title="Métricas" description="Indicadores clave de tu negocio." />
        <EmptyState message="Las métricas aparecerán cuando registres ventas." />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Métricas"
        description="Solo cuentan las ventas cobradas: pagadas, enviadas y entregadas."
      />

      <div className="-mt-4 mb-6 flex min-w-0">
        <PeriodPicker value={period} onChange={setPeriod} />
      </div>

      {data.current.length === 0 ? (
        <EmptyState message={`No hay ventas cobradas en este período (${periodLabel}).`} />
      ) : (
        <div className="flex flex-col gap-4">
          <KpiCards current={data.summary} previous={data.previousSummary} />

          {data.pendingCount > 0 && (
            <p className="text-sm text-muted">
              Además hay {data.pendingCount} {data.pendingCount === 1 ? "venta pendiente" : "ventas pendientes"} por{" "}
              {formatMoney(data.pendingAmount)} que se van a contar cuando se cobren.
            </p>
          )}

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <Panel
              title="Evolución de la facturación"
              description={data.monthly ? "Por mes." : "Por día. Pasá el mouse por una barra para ver el detalle."}
            >
              <RevenueChart points={data.points} monthly={data.monthly} />
            </Panel>
            <Panel title="Top 5 más vendidos" description="Por unidades vendidas en el período.">
              <TopProducts products={data.top} />
            </Panel>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr_1.35fr]">
            <Panel title="De la facturación a la ganancia" description="A dónde va lo que cobrás.">
              <MoneyFlow summary={data.summary} />
            </Panel>
            <Panel title="Por canal" description="Cuánto factura y cuánto te deja cada canal.">
              <ChannelsTable rows={data.channels} />
            </Panel>
          </div>
        </div>
      )}
    </>
  );
}
