/** Tabla de Métricas que compara los canales de venta. */
import { channelLabels } from "@/config/labels";
import { formatMoney, formatPercent } from "@/lib/format";
import type { ChannelRow } from "../types";

/** Comparación de canales: cuánto factura cada uno y cuánto deja. */
export function ChannelsTable({ rows }: { rows: ChannelRow[] }) {
  // Facturación de todos los canales, para la barrita y el porcentaje (|| 1 evita dividir por 0).
  const total = rows.reduce((sum, r) => sum + r.revenue, 0) || 1;

  return (
    <div className="-mx-5 overflow-x-auto sm:-mx-6">
      <table className="w-full min-w-[34rem] text-sm">
        <thead className="text-left text-muted">
          <tr className="border-b border-border">
            <th className="px-5 py-2 font-medium sm:pl-6">Canal</th>
            <th className="px-3 py-2 text-right font-medium">Ventas</th>
            <th className="px-3 py-2 text-right font-medium">Facturación</th>
            <th className="px-3 py-2 text-right font-medium">Comisiones y envíos</th>
            <th className="px-3 py-2 text-right font-medium">Ganancia</th>
            <th className="px-5 py-2 text-right font-medium sm:pr-6">Margen</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.channel} className="border-b border-border last:border-0">
              <td className="px-5 py-3 sm:pl-6">
                <span className="font-medium">{channelLabels[row.channel]}</span>
                <div className="mt-1.5 h-1.5 w-full max-w-32 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${(row.revenue / total) * 100}%` }}
                  />
                </div>
              </td>
              <td className="px-3 py-3 text-right tabular-nums">{row.salesCount}</td>
              <td className="px-3 py-3 text-right tabular-nums">
                {formatMoney(row.revenue)}
                <span className="block text-xs text-muted">{formatPercent(row.revenue / total)} del total</span>
              </td>
              <td className="px-3 py-3 text-right text-muted tabular-nums">{formatMoney(row.costs)}</td>
              <td className="px-3 py-3 text-right font-medium tabular-nums">
                {row.margin === null ? "—" : formatMoney(row.profit)}
              </td>
              <td className="px-5 py-3 text-right font-display font-semibold tabular-nums sm:pr-6">
                {row.margin === null ? "—" : formatPercent(row.margin)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
