/**
 * Nombres para mostrar de los valores compartidos entre módulos.
 * En los datos se guarda la clave corta (ej: "mercadolibre") y en pantalla
 * se muestra el texto de acá ("Mercado Libre").
 */
import type { PaymentMethod, SalesChannel } from "@/types/common";


/** Nombre de cada canal de venta. */
export const channelLabels: Record<SalesChannel, string> = {
  local: "Local",
  mercadolibre: "Mercado Libre",
  tiendanube: "Tiendanube",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  otro: "Otro",
};

/** Nombre de cada medio de pago. */
export const paymentMethodLabels: Record<PaymentMethod, string> = {
  efectivo: "Efectivo",
  transferencia: "Transferencia",
  debito: "Débito",
  credito: "Crédito",
  mercadopago: "Mercado Pago",
  otro: "Otro",
};
