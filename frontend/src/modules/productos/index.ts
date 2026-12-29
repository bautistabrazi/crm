/**
 * Puerta de entrada del módulo Productos: lo único que otras partes del CRM
 * pueden importar desde acá (por ejemplo, Ventas descuenta stock con `productsStore`).
 * Lo que no está en esta lista es un detalle interno del módulo.
 */
export { ProductosView } from "./components/productos-view";
export { loadDemoProducts, productsStore, useProducts } from "./store";
export type * from "./types";
