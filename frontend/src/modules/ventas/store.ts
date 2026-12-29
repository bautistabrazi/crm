/**
 * Dónde se guardan las ventas. Además de guardar, mantiene el stock de
 * Productos al día: crear, editar o eliminar una venta suma o resta unidades.
 */
"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection, type NewEntity } from "@/lib/local-collection";
import { contactsStore } from "@/modules/contactos";
import { productsStore } from "@/modules/productos";
import type { ID } from "@/types/common";
import { stockUsage } from "./calc";
import { buildDemoSales } from "./demo-data";
import type { Sale } from "./types";

// Por ahora, la primera visita carga ventas de ejemplo para poder probar.
// Las de ejemplo no descuentan stock. Quitar `seed` al usar datos reales.
const collection = createLocalCollection<Sale>("crm.ventas", {
  seed: () => buildDemoSales(productsStore.getAll(), contactsStore.getAll()),
});

/** Datos de una venta tal como los carga el formulario (el número lo pone el store). */
export type SaleInput = Omit<NewEntity<Sale>, "number">;

/**
 * Ajusta el stock de los productos según cómo cambia una venta.
 * `before` es la venta como estaba y `after` como queda (undefined = no existe).
 * Solo se mueve la diferencia: si una venta pasa de 2 a 3 tazas, se descuenta 1.
 */
function syncStock(before: Sale | NewEntity<Sale> | undefined, after: SaleInput | undefined) {
  const previous = stockUsage(before);
  const next = stockUsage(after);
  const ids = new Set<ID>([...previous.keys(), ...next.keys()]);

  for (const id of ids) {
    const delta = (next.get(id) ?? 0) - (previous.get(id) ?? 0);
    if (delta === 0) continue;
    const product = productsStore.getAll().find((p) => p.id === id);
    if (product) productsStore.update(id, { stock: product.stock - delta });
  }
}

/** Ventas guardadas. Al crear, editar o eliminar, el stock de productos se actualiza. */
export const salesStore = {
  // Lectura y aviso de cambios: iguales a los de cualquier colección.
  getAll: collection.getAll,
  getServerSnapshot: collection.getServerSnapshot,
  subscribe: collection.subscribe,

  /** Registra una venta nueva con el número siguiente y descuenta su stock. */
  create(data: SaleInput): Sale {
    const number = Math.max(0, ...collection.getAll().map((s) => s.number)) + 1;
    syncStock(undefined, data);
    return collection.create({ ...data, number });
  },

  /** Reemplaza los datos de una venta y ajusta el stock por la diferencia. */
  update(id: ID, data: SaleInput) {
    const current = collection.getAll().find((s) => s.id === id);
    if (!current) return;
    syncStock(current, data);
    collection.update(id, data);
  },

  /** Completa la comisión calculada en ventas ya cargadas. No toca el stock. */
  applyFees(updates: { id: ID; fees: number }[]) {
    for (const { id, fees } of updates) collection.update(id, { fees, feesAuto: true });
  },

  /** Elimina la venta y devuelve al stock lo que había descontado. */
  remove(id: ID) {
    const current = collection.getAll().find((s) => s.id === id);
    if (!current) return;
    syncStock(current, undefined);
    collection.remove(id);
  },
};

/**
 * Hook de React con la lista de ventas.
 * La pantalla que lo usa se vuelve a dibujar sola ante cada cambio.
 */
export function useSales(): Sale[] {
  return useSyncExternalStore(
    salesStore.subscribe,
    salesStore.getAll,
    salesStore.getServerSnapshot,
  );
}

/** Vuelve a cargar las ventas de ejemplo (no tocan el stock), numeradas después de la última. */
export function loadDemoSales() {
  const start = Math.max(0, ...collection.getAll().map((s) => s.number));
  const demo = buildDemoSales(productsStore.getAll(), contactsStore.getAll())
    .toSorted((a, b) => a.number - b.number)
    .map((sale, index) => ({ ...sale, number: start + index + 1 }));
  collection.createMany(demo);
}
