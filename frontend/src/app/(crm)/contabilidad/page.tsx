/**
 * Página /contabilidad: ingresos, egresos y resultado del período.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/contabilidad`.
 */
import type { Metadata } from "next";
import { ContabilidadView } from "@/modules/contabilidad";

/** Título de la pestaña: "Contabilidad | CRM". */
export const metadata: Metadata = { title: "Contabilidad" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <ContabilidadView />;
}
