/** Ventas de ejemplo para probar el CRM sin cargar datos reales. */
import type { Contact } from "@/modules/contactos";
import type { Product } from "@/modules/productos";
import type { NewEntity } from "@/lib/local-collection";
import type { PaymentMethod, SalesChannel } from "@/types/common";
import { itemsSubtotal } from "./calc";
import type { Sale, SaleStatus } from "./types";

/** Una venta de ejemplo escrita de forma cómoda; `buildDemoSales` la convierte en una venta real. */
interface DemoSale {
  /** Hace cuántos días fue (0 = hoy), para que siempre caigan en fechas recientes. */
  daysAgo: number;
  channel: SalesChannel;
  /** Nombre de un cliente de los contactos de ejemplo. */
  customer?: string;
  /** Cliente ocasional, que no está guardado en Clientes y proveedores. */
  customerName?: string;
  /** Pares [nombre del producto de ejemplo, cantidad]. */
  items: [productName: string, quantity: number][];
  discount?: number;
  /** Porcentaje del total que se lleva el canal o el medio de pago. */
  feePercent?: number;
  shippingCost?: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  notes?: string;
}

/** Ventas ficticias. Clientes y productos se buscan por nombre en los datos de ejemplo. */
const demoSales: DemoSale[] = [
  { daysAgo: 0, channel: "mercadolibre", customer: "Joaquín Pereyra", items: [["Auriculares bluetooth", 1]], feePercent: 14, shippingCost: 4200, status: "pagada", paymentMethod: "mercadopago" },
  { daysAgo: 0, channel: "local", items: [["Café molido 500 g", 2], ["Taza de cerámica", 1]], status: "entregada", paymentMethod: "efectivo" },
  { daysAgo: 1, channel: "whatsapp", customer: "Sofía Romero", items: [["Set de mates con bombilla", 1]], discount: 1750, status: "pendiente", paymentMethod: "transferencia", notes: "Retira el sábado por el local." },
  { daysAgo: 2, channel: "tiendanube", customer: "Lucía Fernández", items: [["Buzo con capucha", 1], ["Remera algodón básica", 2]], feePercent: 4, shippingCost: 5800, status: "enviada", paymentMethod: "credito" },
  { daysAgo: 3, channel: "local", customer: "Café del Puerto", items: [["Taza de cerámica", 12], ["Café molido 500 g", 10]], discount: 15000, status: "pagada", paymentMethod: "transferencia", notes: "Pedido mensual mayorista." },
  { daysAgo: 4, channel: "mercadolibre", customer: "Martín Gómez", items: [["Zapatillas urbanas", 1]], feePercent: 14, shippingCost: 6500, status: "entregada", paymentMethod: "mercadopago" },
  { daysAgo: 6, channel: "whatsapp", customer: "Valentina Acosta", items: [["Mochila urbana 20 L", 1], ["Botella térmica 1 L", 1]], status: "entregada", paymentMethod: "transferencia" },
  { daysAgo: 8, channel: "local", customerName: "Marcos Díaz", items: [["Funda para celular", 2]], status: "entregada", paymentMethod: "debito" },
  { daysAgo: 9, channel: "tiendanube", customer: "Tomás Herrera", items: [["Vela aromática", 3]], feePercent: 4, shippingCost: 3900, status: "cancelada", paymentMethod: "credito", notes: "Canceló: no había stock." },
  { daysAgo: 12, channel: "mercadolibre", customer: "Lucía Fernández", items: [["Cargador USB-C 20W", 2]], feePercent: 14, shippingCost: 4200, status: "entregada", paymentMethod: "mercadopago" },
];

/**
 * Convierte las ventas de ejemplo en ventas listas para guardar: busca cada
 * producto y cliente por nombre, calcula fechas, totales y comisiones.
 *
 * @param products Productos guardados (para tomar id, precio y costo).
 * @param contacts Contactos guardados (para tomar el id del cliente).
 */
export function buildDemoSales(products: Product[], contacts: Contact[]): NewEntity<Sale>[] {
  const today = new Date();

  return demoSales.map((demo, index) => {
    const items = demo.items.map(([name, quantity]) => {
      const product = products.find((p) => p.name === name);
      return {
        productId: product?.id,
        description: name,
        quantity,
        unitPrice: product?.price ?? 0,
        unitCost: product?.cost,
      };
    });
    const total = itemsSubtotal(items) - (demo.discount ?? 0);
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - demo.daysAgo, 12);

    return {
      number: demoSales.length - index,
      date: date.toISOString(),
      channel: demo.channel,
      customerId: contacts.find((c) => c.name === demo.customer)?.id,
      customerName: demo.customerName,
      items,
      discount: demo.discount ?? 0,
      fees: Math.round((total * (demo.feePercent ?? 0)) / 100),
      shippingCost: demo.shippingCost ?? 0,
      total,
      status: demo.status,
      paymentMethod: demo.paymentMethod,
      notes: demo.notes,
    };
  });
}
