import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import type { Product } from "../types";

interface ProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductsTable({ products, onEdit, onDelete }: ProductsTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full text-sm">
        <thead className="border-b border-border text-left text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Producto</th>
            <th className="px-4 py-3 text-right font-medium">Precio</th>
            <th className="px-4 py-3 text-right font-medium">Stock</th>
            <th className="px-4 py-3">
              <span className="sr-only">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-medium">{product.name}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(product.price)}</td>
              <td
                className={`px-4 py-3 text-right tabular-nums ${product.stock === 0 ? "text-red-600" : ""}`}
              >
                {product.stock}
              </td>
              <td className="px-4 py-2 text-right whitespace-nowrap">
                <Button variant="ghost" onClick={() => onEdit(product)}>
                  Editar
                </Button>
                <Button variant="danger" onClick={() => onDelete(product)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
