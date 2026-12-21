"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Invoice, Jurisdiction } from "./types";

export const invoicesStore = createLocalCollection<Invoice>("crm.facturacion");

/** Facturas cargadas en la calculadora; se actualiza sola ante cada cambio. */
export function useInvoices(): Invoice[] {
  return useSyncExternalStore(
    invoicesStore.subscribe,
    invoicesStore.getAll,
    invoicesStore.getServerSnapshot,
  );
}

/** Provincias de ingresos brutos; la primera es la principal. */
export const jurisdictionsStore = createLocalCollection<Jurisdiction>("crm.facturacion.iibb");

export function useJurisdictions(): Jurisdiction[] {
  return useSyncExternalStore(
    jurisdictionsStore.subscribe,
    jurisdictionsStore.getAll,
    jurisdictionsStore.getServerSnapshot,
  );
}
