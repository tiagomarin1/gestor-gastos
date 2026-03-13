import { Currency } from "../types/finance";

export function formatCurrency(amount: number, currency: Currency): string {
  const localeMap: Record<Currency, string> = {
    ARS: "es-AR",
    USD: "en-US",
    EUR: "de-DE",
  };

  const formatter = new Intl.NumberFormat(localeMap[currency], {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat("es-AR").format(amount);
}