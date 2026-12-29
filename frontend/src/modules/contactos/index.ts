/**
 * Puerta de entrada del módulo Clientes y proveedores: lo único que otras partes del CRM
 * pueden importar desde acá (por ejemplo, Ventas usa la lista de clientes).
 * Lo que no está en esta lista es un detalle interno del módulo.
 */
export { ContactosView } from "./components/contactos-view";
export { contactsStore, loadDemoContacts, useContacts } from "./store";
export type * from "./types";
