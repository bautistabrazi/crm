import type { ComponentType, SVGProps } from "react";
import { BoxIcon, CartIcon, ChartIcon, LedgerIcon, ReceiptIcon, UsersIcon } from "@/components/ui/icons";

/**
 * Registro central de módulos del CRM.
 * La navegación y la pantalla de inicio se construyen a partir de esta lista:
 * para sumar un módulo nuevo se agrega acá y se crea su carpeta en
 * `src/modules/<id>` y su ruta en `src/app/(crm)/<id>`.
 */
export interface ModuleDefinition {
  id: string;
  label: string;
  href: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const modules: ModuleDefinition[] = [
  {
    id: "ventas",
    label: "Ventas",
    href: "/ventas",
    description:
      "Registrá las ventas de todos tus canales: local, Mercado Libre, Tiendanube y más.",
    icon: CartIcon,
  },
  {
    id: "contactos",
    label: "Clientes y proveedores",
    href: "/contactos",
    description: "Tu cartera de clientes y proveedores, con sus datos e historial.",
    icon: UsersIcon,
  },
  {
    id: "productos",
    label: "Productos",
    href: "/productos",
    description: "Catálogo, precios y control de stock.",
    icon: BoxIcon,
  },
  {
    id: "metricas",
    label: "Métricas",
    href: "/metricas",
    description: "Facturación, márgenes y productos más vendidos.",
    icon: ChartIcon,
  },
  {
    id: "contabilidad",
    label: "Contabilidad",
    href: "/contabilidad",
    description: "Ingresos, egresos y resultados del período.",
    icon: LedgerIcon,
  },
  {
    id: "facturacion",
    label: "Facturación",
    href: "/facturacion",
    description: "Calculá el IVA del mes: lo que facturaste contra lo que te facturaron.",
    icon: ReceiptIcon,
  },
];
