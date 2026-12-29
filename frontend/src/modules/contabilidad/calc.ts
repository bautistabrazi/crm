import { inRange, isCollected, type DateRange } from "@/modules/metricas";
import { saleNet, type Sale } from "@/modules/ventas";
import type { Expense, Movement, MovementsSummary } from "./types";

/**
 * Movimientos del rango, más recientes primero.
 * Ingresos: ventas cobradas (pagadas, enviadas, entregadas), por lo que queda
 * después de la comisión y el envío, que es lo que entra a la cuenta.
 * Egresos: los cargados a mano.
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
