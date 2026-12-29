/** Textos para mostrar del módulo Ventas. */
import type { SaleStatus } from "./types";

/** Nombre de cada estado de venta. */
export const saleStatusLabels: Record<SaleStatus, string> = {
  pendiente: "Pendiente de pago",
  pagada: "Pagada",
  enviada: "Enviada",
  entregada: "Entregada",
  cancelada: "Cancelada",
};

/** Lista de estados, en el orden del desplegable. */
export const saleStatuses = Object.keys(saleStatusLabels) as SaleStatus[];
