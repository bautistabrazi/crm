import type { ComponentType, SVGProps } from "react";
import { BoxIcon, CartIcon, ChartIcon, LedgerIcon, ReceiptIcon, UsersIcon } from "@/components/ui/icons";

/**
 * Registro central de módulos del CRM.
 * La navegación y la pantalla de inicio se construyen a partir de esta lista:
 * para sumar un módulo nuevo se agrega acá y se crea su carpeta en
 * `src/modules/<id>` y su ruta en `src/app/(crm)/<id>`.
 */
export interface ModuleDefinition {
  /** Identificador interno; coincide con el nombre de la carpeta del módulo. */
  id: string;
  /** Nombre que se muestra en el menú. */
  label: string;
  /** Dirección de la pantalla (ej: "/ventas"). */
  href: string;
  /** Texto de la tarjeta en la pantalla de inicio. */
  description: string;
  /** Ícono del menú y de la tarjeta. */
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

/** Los módulos, en el orden en que aparecen en el menú. */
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
    description: "Calculá el IVA y los ingresos brutos del mes.",
    icon: ReceiptIcon,
  },
];
