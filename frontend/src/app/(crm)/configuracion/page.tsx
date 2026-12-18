import type { Metadata } from "next";
import { ConfiguracionView } from "@/modules/configuracion";

export const metadata: Metadata = { title: "Configuración" };

export default function Page() {
  return <ConfiguracionView />;
}
