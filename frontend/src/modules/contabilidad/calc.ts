/**
 * Cuentas de Contabilidad. Son funciones "puras": reciben datos y devuelven
 * un resultado, sin guardar nada ni tocar la pantalla. Por eso se pueden
 * mover tal cual al backend más adelante.
 */
import { inRange, isCollected, type DateRange } from "@/modules/metricas";
import { saleNet, type Sale } from "@/modules/ventas";
import type { Expense, Movement, MovementsSummary } from "./types";

/**
 * Arma la lista de movimientos de un período, más recientes primero.
 * - Ingresos: ventas cobradas (pagadas, enviadas, entregadas), por lo que queda
 *   después de la comisión y el envío, que es lo que entra a la cuenta.
 * - Egresos: los cargados a mano.
 *
 * @param sales Todas las ventas (las pendientes y canceladas se descartan acá).
 * @param expenses Todos los egresos cargados.
 * @param range Período a mostrar (desde, hasta).
 * @returns Ingresos y egresos mezclados y ordenados por fecha.
 */
export function movementsIn(sales: Sale[], expenses: Expense[], range: DateRange): Movement[] {
  const income: Movement[] = sales
    .filter((sale) => isCollected(sale) && inRange(sale.date, range))
    .map((sale) => ({
      type: "ingreso",
      key: `venta-${sale.id}`,
      date: sale.date,
      amount: saleNet(sale),
      paymentMethod: sale.paymentMethod,
      saleId: sale.id,
      saleNumber: sale.number,
      channel: sale.channel,
      total: sale.total,
      fees: sale.fees,
      shipping: sale.shippingCost,
    }));

  const outflows: Movement[] = expenses
    .filter((expense) => inRange(expense.date, range))
    .map((expense) => ({
      type: "egreso",
      key: `egreso-${expense.id}`,
      date: expense.date,
      amount: expense.amount,
      paymentMethod: expense.paymentMethod,
      expense,
    }));

  return [...income, ...outflows].toSorted(
    (a, b) => b.date.localeCompare(a.date) || (a.type === b.type ? 0 : a.type === "ingreso" ? -1 : 1),
  );
}

/**
 * Suma los movimientos para los números de arriba de la pantalla.
 *
 * @param movements Movimientos ya filtrados por período (ver `movementsIn`).
 * @returns Total de ingresos, de egresos, el resultado y cuántos hay de cada uno.
 */
export function summarizeMovements(movements: Movement[]): MovementsSummary {
  let income = 0;
  let expenses = 0;
  let salesCount = 0;
  let expensesCount = 0;
  for (const movement of movements) {
    if (movement.type === "ingreso") {
      income += movement.amount;
      salesCount += 1;
    } else {
      expenses += movement.amount;
      expensesCount += 1;
    }
  }
  return { income, expenses, result: income - expenses, salesCount, expensesCount };
}
