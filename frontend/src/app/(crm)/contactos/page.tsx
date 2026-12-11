import type { Metadata } from "next";
import { ContactosView } from "@/modules/contactos";

export const metadata: Metadata = { title: "Clientes y proveedores" };

export default function Page() {
  return <ContactosView />;
}
