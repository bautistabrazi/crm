import type { NewEntity } from "@/lib/local-collection";
import type { Product } from "./types";

/**
 * Productos ficticios para probar el CRM.
 * Mezcla rubros a propósito, porque el CRM es para cualquier tipo de negocio.
 */
export const demoProducts: NewEntity<Product>[] = [
  { name: "Remera algodón básica", price: 12500, stock: 34 },
  { name: "Buzo con capucha", price: 38900, stock: 12 },
  { name: "Zapatillas urbanas", price: 89990, stock: 3 },
  { name: "Auriculares bluetooth", price: 24999, stock: 18 },
  { name: "Cargador USB-C 20W", price: 9800, stock: 0 },
  { name: "Funda para celular", price: 4500, stock: 57 },
  { name: "Taza de cerámica", price: 6200, stock: 25 },
  { name: "Set de mates con bombilla", price: 18750, stock: 8 },
  { name: "Café molido 500 g", price: 8900.5, stock: 40 },
  { name: "Vela aromática", price: 5400, stock: 0 },
  { name: "Mochila urbana 20 L", price: 45600, stock: 6 },
  { name: "Botella térmica 1 L", price: 21300, stock: 15 },
];
