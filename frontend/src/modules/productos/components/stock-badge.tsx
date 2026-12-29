/** Indicador de stock de un producto para la tabla. */
import { cn } from "@/lib/cn";
import { getStockLevel } from "../stock";
import type { Product } from "../types";

/** Cantidad en stock, con aviso cuando no queda o queda poco. */
export function StockBadge({ product }: { product: Product }) {
  const level = getStockLevel(product);

  return (
    <span className="inline-flex items-center justify-end gap-2">
      {level !== "ok" && (
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
            level === "sin-stock" ? "bg-danger-soft text-danger" : "bg-warning-soft text-warning",
          )}
        >
          {level === "sin-stock" ? "Sin stock" : "Poco stock"}
        </span>
      )}
      <span className={cn("tabular-nums", level === "sin-stock" && "text-muted")}>
        {product.stock}
      </span>
    </span>
  );
}
