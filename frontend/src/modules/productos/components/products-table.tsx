import { Button } from "@/components/ui/button";
import { PencilIcon, TrashIcon } from "@/components/ui/icons";
import { formatCurrency } from "@/lib/format";
import type { Product } from "../types";
import { StockBadge } from "./stock-badge";

interface ProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductsTable({ products, onEdit, onDelete }: ProductsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="text-left text-muted">
          <tr className="border-b border-border">
            <th className="px-5 py-3 font-medium">Producto</th>
            <th className="px-5 py-3 text-right font-medium">Precio</th>
            <th className="px-5 py-3 text-right font-medium">Stock</th>
            <th className="relative w-24 px-5 py-3">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-border transition-colors last:border-0 hover:bg-background/70"
            >
              <td className="px-5 py-3.5 font-medium">{product.name}</td>
              <td className="px-5 py-3.5 text-right font-display text-base font-medium tabular-nums">
                {formatCurrency(product.price)}
              </td>
              <td className="px-5 py-3.5 text-right">
                <StockBadge product={product} />
              </td>
              <td className="px-3 py-2">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(product)}
                    aria-label={`Editar ${product.name}`}
                    title="Editar"
                  >
                    <PencilIcon />
                  </Button>
                  <Button
                    variant="danger"
                    size="icon"
                    onClick={() => onDelete(product)}
                    aria-label={`Eliminar ${product.name}`}
                    title="Eliminar"
                  >
                    <TrashIcon />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
