/**
 * Página /facturacion: calculadora de IVA e ingresos brutos.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/facturacion`.
 */
import type { Metadata } from "next";
import { FacturacionView } from "@/modules/facturacion";

/** Título de la pestaña: "Facturación | CRM". */
export const metadata: Metadata = { title: "Facturación" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <FacturacionView />;
}
