/** Tabla con la lista de productos. */
import { RowActions } from "@/components/ui/row-actions";
import { Tooltip } from "@/components/ui/tooltip";
import { formatCurrency } from "@/lib/format";
import type { ID } from "@/types/common";
import type { Product } from "../types";
import { StockBadge } from "./stock-badge";

interface ProductsTableProps {
  /** Productos a mostrar. */
  products: Product[];
  /** Ventas cobradas por producto. Si no se pasa, no se muestra el contador. */
  salesByProduct?: ReadonlyMap<ID, { sales: number; units: number }>;
  /** Se llama al tocar el lápiz de una fila. */
  onEdit: (product: Product) => void;
  /** Se llama al tocar el tacho de una fila. */
  onDelete: (product: Product) => void;
}

/** "1 unidad" o "N unidades". */
const unitsLabel = (units: number) => (units === 1 ? "1 unidad" : `${units} unidades`);

/** Dibuja la tabla: nombre (con unidades vendidas), precio, stock y acciones. */
export function ProductsTable({ products, salesByProduct, onEdit, onDelete }: ProductsTableProps) {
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
              <td className="px-5 py-3.5 font-medium">
                {product.name}
                {salesByProduct && <SalesCount summary={salesByProduct.get(product.id)} />}
              </td>
              <td className="px-5 py-3.5 text-right font-display text-base font-medium tabular-nums">
                {formatCurrency(product.price)}
              </td>
              <td className="px-5 py-3.5 text-right">
                <StockBadge product={product} />
              </td>
              <td className="px-3 py-2">
                <RowActions
                  name={product.name}
                  onEdit={() => onEdit(product)}
                  onDelete={() => onDelete(product)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Número gris "(N)" al lado del nombre: unidades vendidas, con explicación al pasar el mouse. */
function SalesCount({ summary }: { summary?: { units: number } }) {
  const units = summary?.units ?? 0;

  return (
    <span className="ml-1.5 align-middle">
      <Tooltip content={`Cantidad de ventas: ${unitsLabel(units)}`}>
        <span className="text-sm font-normal text-muted tabular-nums">({units})</span>
      </Tooltip>
    </span>
  );
}
