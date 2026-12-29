/**
 * Cuentas de Métricas: facturación, ganancia, productos más vendidos, canales.
 * Métricas no guarda datos: todo se calcula al vuelo a partir de las ventas.
 * Son funciones puras, así se pueden mover al backend más adelante.
 */
import type { Product } from "@/modules/productos";
import type { Sale, SaleItem } from "@/modules/ventas";
import type { ID, SalesChannel } from "@/types/common";
import { addDays, inRange, rangeDays, startOfDay } from "./period";
import type {
  ChannelRow,
  DailyPoint,
  DateRange,
  ProductSales,
  Summary,
  TopProduct,
} from "./types";

/**
 * Regla de Métricas: solo cuentan las ventas cobradas.
 * Las pendientes (todavía no se cobraron) y las canceladas quedan fuera.
 */
export const isCollected = (sale: Pick<Sale, "status">) =>
  sale.status === "pagada" || sale.status === "enviada" || sale.status === "entregada";

/**
 * Ventas cobradas dentro del rango.
 *
 * @param sales Todas las ventas.
 * @param range Período (desde, hasta).
 */
export const collectedIn = (sales: Sale[], range: DateRange) =>
  sales.filter((sale) => isCollected(sale) && inRange(sale.date, range));

/**
 * Por cada producto: en cuántas ventas cobradas aparece y cuántas unidades se vendieron.
 * Una venta con 12 tazas suma 1 venta y 12 unidades.
 *
 * @param sales Todas las ventas (acá se descartan las no cobradas).
 * @returns Diccionario id de producto → ventas y unidades.
 */
export function salesByProduct(sales: Sale[]): Map<ID, ProductSales> {
  const result = new Map<ID, ProductSales>();
  for (const sale of sales) {
    if (!isCollected(sale)) continue;
    const seen = new Set<ID>();
    for (const item of sale.items) {
      if (!item.productId) continue;
      const current = result.get(item.productId) ?? { sales: 0, units: 0 };
      result.set(item.productId, {
        // Si el mismo producto está en dos renglones de la venta, cuenta como una sola venta.
        sales: current.sales + (seen.has(item.productId) ? 0 : 1),
        units: current.units + item.quantity,
      });
      seen.add(item.productId);
    }
  }
  return result;
}

/** Un renglón de venta con su parte del descuento, la comisión y el envío. */
interface ItemShare {
  item: SaleItem;
  /** Parte del total cobrado (con el descuento repartido). */
  revenue: number;
  /** Parte de la comisión. */
  fees: number;
  /** Parte del envío. */
  shipping: number;
  /** undefined si el producto no tenía costo cargado al venderse. */
  cost?: number;
}

/**
 * Reparte el total, la comisión y el envío de la venta entre sus renglones,
 * según el peso de cada uno en el subtotal. Así se puede saber cuánto dejó cada producto.
 * Ej: si una taza es el 25 % del subtotal, se lleva el 25 % de la comisión.
 */
export function itemShares(sale: Sale): ItemShare[] {
  const subtotals = sale.items.map((item) => item.quantity * item.unitPrice);
  const subtotal = subtotals.reduce((a, b) => a + b, 0);
  return sale.items.map((item, i) => {
    const weight = subtotal > 0 ? subtotals[i] / subtotal : 1 / sale.items.length;
    return {
      item,
      revenue: sale.total * weight,
      fees: sale.fees * weight,
      shipping: sale.shippingCost * weight,
      cost: item.unitCost === undefined ? undefined : item.quantity * item.unitCost,
    };
  });
}

/**
 * Números principales: facturación, neto, costo, ganancia, margen, ticket promedio.
 * La ganancia solo cuenta productos con costo cargado; los demás se informan aparte.
 *
 * @param sales Ventas ya filtradas (cobradas y del período, ver `collectedIn`).
 */
export function summarize(sales: Sale[]): Summary {
  const s: Summary = {
    salesCount: sales.length,
    units: 0,
    revenue: 0,
    fees: 0,
    shipping: 0,
    net: 0,
    goodsCost: 0,
    netWithoutCost: 0,
    profit: 0,
    margin: null,
    costCoverage: 0,
    averageTicket: 0,
    missingCost: [],
  };
  // Facturación de los productos con costo: base para calcular el margen.
  let coveredRevenue = 0;
  // Nombres de los productos vendidos sin costo cargado.
  const missing = new Set<string>();

  for (const sale of sales) {
    s.revenue += sale.total;
    s.fees += sale.fees;
    s.shipping += sale.shippingCost;
    for (const share of itemShares(sale)) {
      s.units += share.item.quantity;
      const net = share.revenue - share.fees - share.shipping;
      if (share.cost === undefined) {
        s.netWithoutCost += net;
        missing.add(share.item.description);
      } else {
        s.goodsCost += share.cost;
        s.profit += net - share.cost;
        coveredRevenue += share.revenue;
      }
    }
  }

  s.net = s.revenue - s.fees - s.shipping;
  s.margin = coveredRevenue > 0 ? s.profit / coveredRevenue : null;
  s.costCoverage = s.revenue > 0 ? coveredRevenue / s.revenue : 0;
  s.averageTicket = s.salesCount > 0 ? s.revenue / s.salesCount : 0;
  s.missingCost = [...missing].toSorted((a, b) => a.localeCompare(b, "es"));
  return s;
}

/**
 * Variación porcentual (0,12 = +12 %). null si antes no hubo nada con qué comparar.
 *
 * @param current Valor del período actual.
 * @param previous Valor del período anterior.
 */
export function change(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return (current - previous) / Math.abs(previous);
}

/**
 * Facturación por día dentro del rango (incluye los días sin ventas).
 * Si el rango es más largo que dos meses, agrupa por mes.
 *
 * @param sales Ventas ya filtradas.
 * @param range Período del gráfico.
 * @returns Un punto (barra) por día o por mes, en orden.
 */
export function revenueOverTime(sales: Sale[], range: DateRange): DailyPoint[] {
  const byMonth = rangeDays(range) > 62;
  const points: DailyPoint[] = [];
  const index = new Map<string, DailyPoint>();
  // Clave para agrupar: el mes o el día de la fecha.
  const keyOf = (d: Date) => (byMonth ? `${d.getFullYear()}-${d.getMonth()}` : d.toDateString());

  // Primero se crea una barra vacía por cada día (o mes) del rango…
  let cursor = startOfDay(range.start);
  while (cursor < range.end) {
    const point = { date: cursor, revenue: 0, salesCount: 0 };
    points.push(point);
    index.set(keyOf(cursor), point);
    cursor = byMonth
      ? new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)
      : addDays(cursor, 1);
  }

  // …y después cada venta suma a la barra de su fecha.
  for (const sale of sales) {
    const point = index.get(keyOf(new Date(sale.date)));
    if (!point) continue;
    point.revenue += sale.total;
    point.salesCount += 1;
  }
  return points;
}

/**
 * Los productos más vendidos por unidades (a igual cantidad, el que más facturó).
 *
 * @param sales Ventas ya filtradas.
 * @param products Catálogo, para mostrar el nombre actual de cada producto.
 * @param limit Cuántos devolver (por defecto 5).
 */
export function topProducts(sales: Sale[], products: Product[], limit = 5): TopProduct[] {
  const names = new Map(products.map((p) => [p.id, p.name]));
  const rows = new Map<string, TopProduct>();

  for (const sale of sales) {
    for (const share of itemShares(sale)) {
      const { item } = share;
      // Sin producto del catálogo, se agrupa por la descripción.
      const key = item.productId ?? `desc:${item.description}`;
      const row = rows.get(key) ?? {
        key,
        name: (item.productId && names.get(item.productId)) || item.description,
        units: 0,
        revenue: 0,
      };
      row.units += item.quantity;
      row.revenue += share.revenue;
      rows.set(key, row);
    }
  }

  return [...rows.values()]
    .toSorted((a, b) => b.units - a.units || b.revenue - a.revenue)
    .slice(0, limit);
}

/**
 * Facturación, gastos y ganancia por canal, de mayor a menor facturación.
 *
 * @param sales Ventas ya filtradas.
 */
export function byChannel(sales: Sale[]): ChannelRow[] {
  const groups = new Map<SalesChannel, Sale[]>();
  for (const sale of sales) groups.set(sale.channel, [...(groups.get(sale.channel) ?? []), sale]);

  return [...groups.entries()]
    .map(([channel, channelSales]) => {
      const s = summarize(channelSales);
      return {
        channel,
        salesCount: s.salesCount,
        revenue: s.revenue,
        costs: s.fees + s.shipping,
        profit: s.profit,
        margin: s.margin,
      };
    })
    .toSorted((a, b) => b.revenue - a.revenue);
}
