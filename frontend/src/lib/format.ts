import { businessConfig } from "@/config/business";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "currency",
    currency: businessConfig.currency,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat(businessConfig.locale, {
    dateStyle: "medium",
  }).format(new Date(date));
}
