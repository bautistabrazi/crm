/**
 * Página /contactos: la lista de contactos.
 * Solo dice qué pantalla mostrar; todo lo demás está en `modules/contactos`.
 */
import type { Metadata } from "next";
import { ContactosView } from "@/modules/contactos";

/** Título de la pestaña: "Clientes y proveedores | CRM". */
export const metadata: Metadata = { title: "Clientes y proveedores" };

/** Lo que Next.js dibuja en esta dirección. */
export default function Page() {
  return <ContactosView />;
}
