import type { Metadata } from "next";
import { FacturacionView } from "@/modules/facturacion";

export const metadata: Metadata = { title: "Facturación" };

export default function Page() {
  return <FacturacionView />;
}
