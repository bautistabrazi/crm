/** Pantalla Productos (/productos): resumen de inventario, tabla y formulario. */
"use client";

import { useState } from "react";
import type { ID } from "@/types/common";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { PlusIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/page-header";
import { loadDemoProducts, productsStore, useProducts } from "../store";
import type { Product } from "../types";
import { InventorySummary } from "./inventory-summary";
import { ProductForm, type ProductFormValues } from "./product-form";
import { ProductsTable } from "./products-table";

/** null = cerrado, "new" = creando, Product = editando ese producto. */
type FormState = null | "new" | Product;

interface ProductosViewProps {
  /**
   * Ventas cobradas por producto, calculadas afuera porque Productos no conoce Ventas.
   * Si no se pasa, la tabla no muestra el contador.
   */
  salesByProduct?: ReadonlyMap<ID, { sales: number; units: number }>;
}

/** Pantalla de Productos. */
export function ProductosView({ salesByProduct }: ProductosViewProps) {
  const products = useProducts();
  const [form, setForm] = useState<FormState>(null);

  // El producto que se está editando (si la ventana está abierta en modo edición).
  const editing = form !== null && form !== "new" ? form : undefined;

  /** Guarda lo que devolvió el formulario (crea o edita) y cierra la ventana. */
  function handleSubmit(values: ProductFormValues) {
    if (editing) productsStore.update(editing.id, values);
    else productsStore.create(values);
    setForm(null);
  }

  /** Pide confirmación y, si se acepta, elimina el producto. */
  function handleDelete(product: Product) {
    if (window.confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`)) {
      productsStore.remove(product.id);
    }
  }

  return (
    <>
      <PageHeader
        title="Productos"
        description="Catálogo, precios y stock."
        actions={
          <Button onClick={() => setForm("new")}>
            <PlusIcon />
            Nuevo producto
          </Button>
        }
      />

      {products.length === 0 ? (
        <EmptyState
          message="Todavía no hay productos cargados."
          actions={
            <>
              <Button onClick={() => setForm("new")}>
                <PlusIcon />
                Agregar producto
              </Button>
              <Button variant="secondary" onClick={loadDemoProducts}>
                Cargar productos de ejemplo
              </Button>
            </>
          }
        />
      ) : (
        <>
          <InventorySummary products={products} />
          <ProductsTable
            products={products}
            salesByProduct={salesByProduct}
            onEdit={setForm}
            onDelete={handleDelete}
          />
        </>
      )}

      {form !== null && (
        <Dialog
          title={editing ? "Editar producto" : "Nuevo producto"}
          onClose={() => setForm(null)}
        >
          <ProductForm product={editing} onSubmit={handleSubmit} onCancel={() => setForm(null)} />
        </Dialog>
      )}
    </>
  );
}
