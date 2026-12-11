import type { Metadata } from "next";
import { ProductosView } from "@/modules/productos";

export const metadata: Metadata = { title: "Productos" };

export default function Page() {
  return <ProductosView />;
}
