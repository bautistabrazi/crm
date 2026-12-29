/** Dónde se guardan los productos. */
"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import { demoProducts } from "./demo-data";
import type { Product } from "./types";

// Por ahora, la primera visita carga productos de ejemplo para poder probar.
// Cuando el CRM se use con datos reales, quitar la opción `seed`.
export const productsStore = createLocalCollection<Product>("crm.productos", {
  seed: () => demoProducts,
});

/**
 * Hook de React con la lista de productos.
 * La pantalla que lo usa se vuelve a dibujar sola cuando se crean, editan o eliminan.
 */
export function useProducts(): Product[] {
  return useSyncExternalStore(
    productsStore.subscribe,
    productsStore.getAll,
    productsStore.getServerSnapshot,
  );
}

/** Vuelve a cargar los productos de ejemplo (útil después de borrarlos). */
export function loadDemoProducts() {
  productsStore.createMany(demoProducts);
}
