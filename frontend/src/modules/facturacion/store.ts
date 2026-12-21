"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Invoice } from "./types";

export const invoicesStore = createLocalCollection<Invoice>("crm.facturacion");

/** Facturas cargadas en la calculadora; se actualiza sola ante cada cambio. */
export function useInvoices(): Invoice[] {
  return useSyncExternalStore(
    invoicesStore.subscribe,
    invoicesStore.getAll,
    invoicesStore.getServerSnapshot,
  );
}
