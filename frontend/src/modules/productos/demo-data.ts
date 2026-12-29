/** Datos de ejemplo del módulo Productos. */
import type { NewEntity } from "@/lib/local-collection";
import type { Product } from "./types";

/**
 * Productos ficticios para probar el CRM.
 * Mezcla rubros a propósito, porque el CRM es para cualquier tipo de negocio.
 * La funda para celular no tiene costo a propósito, para probar métricas con costos faltantes.
 */
export const demoProducts: NewEntity<Product>[] = [
  { name: "Remera algodón básica", price: 12500, cost: 6200, stock: 34 },
  { name: "Buzo con capucha", price: 38900, cost: 21500, stock: 12 },
  {
    name: "Zapatillas urbanas",
    price: 89990,
    cost: 52000,
    stock: 3,
    notes: "Quedan talles 40, 41 y 43. Reponer antes de fin de mes.",
  },
  { name: "Auriculares bluetooth", price: 24999, cost: 13800, stock: 18 },
  {
    name: "Cargador USB-C 20W",
    price: 9800,
    cost: 4900,
    stock: 0,
    notes: "Pedido hecho a Tecno Sur, llega la semana que viene.",
  },
  { name: "Funda para celular", price: 4500, stock: 57 },
  { name: "Taza de cerámica", price: 6200, cost: 2900, stock: 25 },
  { name: "Set de mates con bombilla", price: 18750, cost: 9800, stock: 8 },
  { name: "Café molido 500 g", price: 8900.5, cost: 5300, stock: 40 },
  { name: "Vela aromática", price: 5400, cost: 2300, stock: 0 },
  { name: "Mochila urbana 20 L", price: 45600, cost: 27400, stock: 6 },
  { name: "Botella térmica 1 L", price: 21300, cost: 11900, stock: 15 },
];
