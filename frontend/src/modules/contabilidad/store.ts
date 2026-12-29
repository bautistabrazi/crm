"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import type { Expense } from "./types";

/** Egresos cargados a mano. Las ventas no se guardan acá: se leen de Ventas. */
export const expensesStore = createLocalCollection<Expense>("crm.contabilidad.egresos");

export function useExpenses(): Expense[] {
  return useSyncExternalStore(
    expensesStore.subscribe,
    expensesStore.getAll,
    expensesStore.getServerSnapshot,
  );
}
