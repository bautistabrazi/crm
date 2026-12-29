/**
 * Página /ventas: registro de ventas.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/ventas`.
 */
import type { Metadata } from "next";
import { VentasView } from "@/modules/ventas";

/** Título de la pestaña: "Ventas | CRM". */
export const metadata: Metadata = { title: "Ventas" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <VentasView />;
}
