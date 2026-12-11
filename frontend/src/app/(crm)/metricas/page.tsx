import type { Metadata } from "next";
import { MetricasView } from "@/modules/metricas";

export const metadata: Metadata = { title: "Métricas" };

export default function Page() {
  return <MetricasView />;
}
