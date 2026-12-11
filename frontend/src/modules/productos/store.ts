"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Product } from "./types";

export const productsStore = createLocalCollection<Product>("crm.productos");

/** Lista de productos; se actualiza sola cuando se crean, editan o eliminan. */
export function useProducts(): Product[] {
  return useSyncExternalStore(
    productsStore.subscribe,
    productsStore.getAll,
    productsStore.getServerSnapshot,
  );
}
