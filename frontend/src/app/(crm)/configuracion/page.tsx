/**
 * Página /configuracion: nombre, logo, canales, comisiones y apariencia.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/configuracion`.
 */
import type { Metadata } from "next";
import { ConfiguracionView } from "@/modules/configuracion";

/** Título de la pestaña: "Configuración | CRM". */
export const metadata: Metadata = { title: "Configuración" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <ConfiguracionView />;
}
