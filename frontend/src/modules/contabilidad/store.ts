/**
 * Dónde se guardan los egresos de Contabilidad.
 * Hoy en el navegador (localStorage); con el backend, en la base de datos.
 */
"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Expense } from "./types";

/** Egresos cargados a mano. Las ventas no se guardan acá: se leen de Ventas. */
export const expensesStore = createLocalCollection<Expense>("crm.contabilidad.egresos");

/**
 * Hook de React que devuelve la lista de egresos guardados.
 * La pantalla que lo usa se vuelve a dibujar sola cada vez que se crea,
 * edita o elimina un egreso.
 *
 * @returns Todos los egresos, en el orden en que se cargaron.
 */
export function useExpenses(): Expense[] {
  return useSyncExternalStore(
    expensesStore.subscribe,
    expensesStore.getAll,
    expensesStore.getServerSnapshot,
  );
}
