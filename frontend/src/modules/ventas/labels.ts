import type { SaleStatus } from "./types";

export const saleStatusLabels: Record<SaleStatus, string> = {
  pendiente: "Pendiente de pago",
  pagada: "Pagada",
  enviada: "Enviada",
  entregada: "Entregada",
  cancelada: "Cancelada",
};

export const saleStatuses = Object.keys(saleStatusLabels) as SaleStatus[];
