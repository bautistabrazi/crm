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
}

export const modules: ModuleDefinition[] = [
  {
    id: "ventas",
    label: "Ventas",
    href: "/ventas",
    description: "Registro de ventas de todos tus canales: local, Mercado Libre, Tiendanube y más.",
  },
  {
    id: "contactos",
    label: "Clientes y proveedores",
    href: "/contactos",
    description: "Tu cartera de clientes y proveedores, con sus datos e historial.",
  },
  {
    id: "productos",
    label: "Productos",
    href: "/productos",
    description: "Catálogo, precios, costos y control de stock.",
  },
  {
    id: "metricas",
    label: "Métricas",
    href: "/metricas",
    description: "Indicadores del negocio: facturación, márgenes, productos más vendidos.",
  },
  {
    id: "contabilidad",
    label: "Contabilidad",
    href: "/contabilidad",
    description: "Ingresos, egresos, caja y resultados del período.",
  },
];
