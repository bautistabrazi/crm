import type { Metadata } from "next";
import { ProductosConVentas } from "./productos-con-ventas";

export const metadata: Metadata = { title: "Productos" };

export default function Page() {
  return <ProductosConVentas />;
}
