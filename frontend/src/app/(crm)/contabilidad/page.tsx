import type { Metadata } from "next";
import { ContabilidadView } from "@/modules/contabilidad";

export const metadata: Metadata = { title: "Contabilidad" };

export default function Page() {
  return <ContabilidadView />;
}
