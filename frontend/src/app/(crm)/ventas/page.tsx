import type { Metadata } from "next";
import { VentasView } from "@/modules/ventas";

export const metadata: Metadata = { title: "Ventas" };

export default function Page() {
  return <VentasView />;
}
