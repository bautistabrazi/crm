/** Ranking de los productos más vendidos del período. */
import { formatMoney, formatNumber } from "@/lib/format";
import type { TopProduct } from "../types";

/** Ranking de los más vendidos por unidades, con una barra proporcional al primero. */
export function TopProducts({ products }: { products: TopProduct[] }) {
  const max = Math.max(...products.map((p) => p.units), 1);

  return (
    <ol className="flex flex-col gap-4">
      {products.map((product, i) => (
        <li key={product.key} className="grid grid-cols-[1.75rem_1fr] gap-x-2">
          <span className="font-display text-lg leading-6 font-semibold text-muted tabular-nums">
            {i + 1}
          </span>
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate font-medium">{product.name}</span>
              <span className="shrink-0 font-display font-semibold tabular-nums">
                {formatNumber(product.units)}{" "}
                <span className="font-sans text-sm font-normal text-muted">
                  {product.units === 1 ? "unidad" : "unidades"}
                </span>
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${(product.units / max) * 100}%` }}
                />
              </div>
              <span className="w-24 shrink-0 text-right text-xs text-muted tabular-nums">
                {formatMoney(product.revenue)}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
