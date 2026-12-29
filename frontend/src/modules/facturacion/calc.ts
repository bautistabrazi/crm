/**
 * Cuentas de Facturación: IVA (débito, crédito y saldo), manejo de meses e
 * ingresos brutos estimados. Funciones puras, sin guardar nada.
 */
import { businessConfig } from "@/config/business";
import type { Invoice, Jurisdiction, VatRate } from "./types";

/** Alícuotas de IVA del desplegable, en orden (la más común primero). */
export const vatRates: VatRate[] = [21, 10.5, 27, 0];

/** Redondea a centavos (2 decimales). */
const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Separa un importe en neto, IVA y total, según si se escribió con o sin IVA.
 * Ej: $ 1.210 con IVA al 21 % → neto $ 1.000, IVA $ 210.
 *
 * @param amount Monto escrito.
 * @param rate Alícuota de IVA en porcentaje.
 * @param includesVat true si el monto ya trae el IVA incluido.
 */
export function splitAmount(amount: number, rate: VatRate, includesVat: boolean) {
  const net = includesVat ? round2(amount / (1 + rate / 100)) : round2(amount);
  const vat = includesVat ? round2(amount - net) : round2((net * rate) / 100);
  return { net, vat, total: round2(net + vat) };
}

/** IVA de una factura: neto × alícuota. */
export function invoiceVat(invoice: Pick<Invoice, "net" | "rate">): number {
  return round2((invoice.net * invoice.rate) / 100);
}

/** Total de una factura: neto + IVA. */
export function invoiceTotal(invoice: Pick<Invoice, "net" | "rate">): number {
  return round2(invoice.net + invoiceVat(invoice));
}

/** Resumen de IVA del mes. */
export interface VatSummary {
  /** Total facturado con IVA. */
  billed: number;
  /** IVA de lo que facturaste. */
  debit: number;
  /** Total que te facturaron con IVA. */
  received: number;
  /** IVA de lo que te facturaron. */
  credit: number;
  /** Positivo = IVA a pagar; negativo = saldo a favor. */
  balance: number;
}

/**
 * Suma las facturas del mes: lo facturado, lo que te facturaron y el IVA de cada lado.
 *
 * @param invoices Facturas del mes (emitidas y recibidas).
 */
export function summarize(invoices: Invoice[]): VatSummary {
  const s = { billed: 0, debit: 0, received: 0, credit: 0 };
  for (const invoice of invoices) {
    const vat = invoiceVat(invoice);
    const total = invoiceTotal(invoice);
    if (invoice.kind === "emitida") {
      s.billed += total;
      s.debit += vat;
    } else {
      s.received += total;
      s.credit += vat;
    }
  }
  return {
    billed: round2(s.billed),
    debit: round2(s.debit),
    received: round2(s.received),
    credit: round2(s.credit),
    balance: round2(s.debit - s.credit),
  };
}

/** Agrega un cero adelante a los números de un dígito (7 → "07"). */
const pad = (n: number) => String(n).padStart(2, "0");

/** Mes actual como "AAAA-MM". */
export function currentPeriod(date = new Date()): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

/** Mueve un "AAAA-MM" la cantidad de meses indicada (puede ser negativa). */
export function shiftPeriod(period: string, months: number): string {
  const [year, month] = period.split("-").map(Number);
  return currentPeriod(new Date(year, month - 1 + months, 1));
}

/** "2026-12" → "diciembre de 2026". */
export function periodLabel(period: string): string {
  const [year, month] = period.split("-").map(Number);
  return new Intl.DateTimeFormat(businessConfig.locale, { month: "long", year: "numeric" }).format(
    new Date(year, month - 1, 1),
  );
}

/** Un renglón de la tabla de ingresos brutos. */
export interface GrossIncomeRow {
  jurisdiction: Jurisdiction;
  /** Neto sin IVA de lo facturado en esa provincia. */
  base: number;
  /** Impuesto estimado: base × alícuota. */
  tax: number;
}

/**
 * Ingresos brutos estimados: neto facturado en cada provincia × su alícuota.
 * Las facturas sin provincia (o de una que ya no está cargada) van a la principal.
 *
 * @param invoices Facturas del mes (solo cuentan las emitidas).
 * @param jurisdictions Provincias cargadas; la primera es la principal.
 * @returns Un renglón por provincia y el total.
 */
export function grossIncome(invoices: Invoice[], jurisdictions: Jurisdiction[]) {
  const main = jurisdictions[0];
  const bases = new Map<string, number>();
  for (const invoice of invoices) {
    if (invoice.kind !== "emitida" || !main) continue;
    const province = jurisdictions.some((j) => j.province === invoice.province)
      ? invoice.province!
      : main.province;
    bases.set(province, (bases.get(province) ?? 0) + invoice.net);
  }
  const rows: GrossIncomeRow[] = jurisdictions.map((jurisdiction) => {
    const base = round2(bases.get(jurisdiction.province) ?? 0);
    return { jurisdiction, base, tax: round2((base * jurisdiction.rate) / 100) };
  });
  return { rows, total: round2(rows.reduce((sum, row) => sum + row.tax, 0)) };
}
