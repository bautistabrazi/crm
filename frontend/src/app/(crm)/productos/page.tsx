/**
 * Página /productos: catálogo y stock.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/productos`.
 */
import type { Metadata } from "next";
import { ProductosConVentas } from "./productos-con-ventas";

/** Título de la pestaña: "Productos | CRM". */
export const metadata: Metadata = { title: "Productos" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <ProductosConVentas />;
}
