/** Dónde se guardan los clientes y proveedores. */
"use client";

import { useSyncExternalStore } from "react";
import { createLocalCollection } from "@/lib/local-collection";
import { demoContacts } from "./demo-data";
import type { Contact } from "./types";

// Por ahora, la primera visita carga contactos de ejemplo para poder probar.
// Cuando el CRM se use con datos reales, quitar la opción `seed`.
export const contactsStore = createLocalCollection<Contact>("crm.contactos", {
  seed: () => demoContacts,
});

/**
 * Hook de React con la lista de clientes y proveedores.
 * La pantalla que lo usa se vuelve a dibujar sola ante cada cambio.
 */
export function useContacts(): Contact[] {
  return useSyncExternalStore(
    contactsStore.subscribe,
    contactsStore.getAll,
    contactsStore.getServerSnapshot,
  );
}

/** Vuelve a cargar los contactos de ejemplo (útil después de borrarlos). */
export function loadDemoContacts() {
  contactsStore.createMany(demoContacts);
}
