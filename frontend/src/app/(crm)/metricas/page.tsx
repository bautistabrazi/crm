/**
 * Página /metricas: indicadores del negocio.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/metricas`.
 */
import type { Metadata } from "next";
import { MetricasView } from "@/modules/metricas";

/** Título de la pestaña: "Métricas | CRM". */
export const metadata: Metadata = { title: "Métricas" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <MetricasView />;
}
