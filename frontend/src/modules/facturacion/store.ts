/** Dónde se guardan las facturas de la calculadora y las provincias de ingresos brutos. */
"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Invoice, Jurisdiction } from "./types";

/** Facturas cargadas en la calculadora de IVA. */
export const invoicesStore = createLocalCollection<Invoice>("crm.facturacion");

/**
 * Hook de React con las facturas cargadas en la calculadora.
 * La pantalla que lo usa se vuelve a dibujar sola ante cada cambio.
 */
export function useInvoices(): Invoice[] {
  return useSyncExternalStore(
    invoicesStore.subscribe,
    invoicesStore.getAll,
    invoicesStore.getServerSnapshot,
  );
}

/** Provincias de ingresos brutos; la primera es la principal. */
export const jurisdictionsStore = createLocalCollection<Jurisdiction>("crm.facturacion.iibb");

/** Hook de React con las provincias de ingresos brutos (la primera es la principal). */
export function useJurisdictions(): Jurisdiction[] {
  return useSyncExternalStore(
    jurisdictionsStore.subscribe,
    jurisdictionsStore.getAll,
    jurisdictionsStore.getServerSnapshot,
  );
}
