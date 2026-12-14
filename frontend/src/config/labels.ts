import type { PaymentMethod, SalesChannel } from "@/types/common";

/** Nombres para mostrar de los valores compartidos entre módulos. */

export const channelLabels: Record<SalesChannel, string> = {
  local: "Local",
  mercadolibre: "Mercado Libre",
  tiendanube: "Tiendanube",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  otro: "Otro",
};

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  efectivo: "Efectivo",
  transferencia: "Transferencia",
  debito: "Débito",
  credito: "Crédito",
  mercadopago: "Mercado Pago",
  otro: "Otro",
};
