/** Cálculo de la comisión que cobra cada canal (Mercado Libre, Tiendanube…) por venta. */
import type { Product } from "@/modules/productos";
import type { ChannelFee, ID, SalesChannel } from "@/types/common";
import type { Sale, SaleItem } from "./types";

/** Comisión general de cada canal, como está en Configuración. */
export type ChannelFees = Partial<Record<SalesChannel, ChannelFee>>;

/** Resultado del cálculo de comisión. */
export interface FeeEstimate {
  /** Comisión calculada para la venta. */
  amount: number;
  /** false si ni el canal ni sus productos tienen comisión configurada: no hay nada que calcular. */
  configured: boolean;
}

/** true si la comisión tiene algún monto mayor a 0. */
const hasValue = (fee: Partial<ChannelFee> | undefined) =>
  !!fee && Object.values(fee).some((n) => typeof n === "number" && n > 0);

/**
 * Calcula la comisión de una venta según lo que cobra el canal.
 *
 * Por cada producto: porcentaje sobre lo que pagó el cliente (con el descuento
 * repartido entre los productos) + monto fijo por unidad. Si el producto tiene
 * una comisión propia para ese canal, se usa esa. Al final se suma el monto fijo por venta.
 *
 * @param sale Canal, productos y total de la venta.
 * @param channelFees Comisiones generales por canal (Configuración).
 * @param productById Productos por id, para buscar su comisión propia.
 * @returns El monto (redondeado a centavos) y si había algo configurado.
 */
export function estimateFees(
  sale: Pick<Sale, "channel" | "items" | "total">,
  channelFees: ChannelFees,
  productById: Map<ID, Pick<Product, "channelFees">>,
): FeeEstimate {
  const general = channelFees[sale.channel];
  // Comisión propia del producto de un renglón en este canal (si la tiene).
  const own = (item: SaleItem) =>
    item.productId ? productById.get(item.productId)?.channelFees?.[sale.channel] : undefined;

  const configured = hasValue(general) || sale.items.some((item) => hasValue(own(item)));
  if (!configured) return { amount: 0, configured };

  const subtotal = sale.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  // Las plataformas cobran sobre lo que paga el cliente, o sea, con el descuento aplicado.
  const paidRatio = subtotal > 0 ? sale.total / subtotal : 0;

  let amount = 0;
  for (const item of sale.items) {
    const percent = own(item)?.percent ?? general?.percent ?? 0;
    const perUnit = own(item)?.perUnit ?? general?.perUnit ?? 0;
    amount += (item.quantity * item.unitPrice * paidRatio * percent) / 100 + item.quantity * perUnit;
  }
  if (sale.items.length > 0) amount += general?.perSale ?? 0;

  return { amount: Math.round(amount * 100) / 100, configured };
}

/**
 * Ventas ya cargadas sin comisión que, con la configuración actual, deberían tenerla.
 * Las que ya tienen una comisión escrita no se tocan.
 * La usa el botón "Completar comisiones" de Ventas.
 *
 * @returns Cada venta a completar con la comisión que le corresponde.
 */
export function salesMissingFees(
  sales: Sale[],
  channelFees: ChannelFees,
  productById: Map<ID, Pick<Product, "channelFees">>,
): { sale: Sale; amount: number }[] {
  return sales.flatMap((sale) => {
    // Una venta cancelada no paga comisión.
    if (sale.fees !== 0 || sale.status === "cancelada") return [];
    const { amount } = estimateFees(sale, channelFees, productById);
    return amount > 0 ? [{ sale, amount }] : [];
  });
}
