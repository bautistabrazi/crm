import type { BaseEntity } from "@/types/common";

export type ContactKind = "cliente" | "proveedor";

export interface Contact extends BaseEntity {
  kind: ContactKind;
  name: string;
  /** Razón social, si es empresa. */
  businessName?: string;
  /** CUIT / DNI u otro documento fiscal. */
  taxId?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  notes?: string;
  tags: string[];
}
