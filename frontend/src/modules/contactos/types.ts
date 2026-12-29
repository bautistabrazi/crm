/** Tipos del módulo Clientes y proveedores. */
import type { BaseEntity } from "@/types/common";

/** Si el contacto te compra (cliente) o le comprás (proveedor). */
export type ContactKind = "cliente" | "proveedor";

/** Un cliente o proveedor. */
export interface Contact extends BaseEntity {
  kind: ContactKind;
  /** Nombre con el que se lo reconoce (persona o marca). */
  name: string;
  /** Razón social, si es empresa. */
  businessName?: string;
  /** CUIT / DNI u otro documento fiscal. */
  taxId?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  /** Observaciones libres. */
  notes?: string;
  /** Etiquetas para agrupar (previsto, todavía sin pantalla). */
  tags: string[];
}
