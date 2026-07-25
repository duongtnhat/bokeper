import { getCurrencyAlphaCode, getCurrencyMinorDigits } from "@/lib/currency";

export function formatMoney(amount: number, currencyCode: string) {
  const alphaCode = getCurrencyAlphaCode(currencyCode);
  const minorDigits = getCurrencyMinorDigits(currencyCode);
  const majorAmount = amount / 10 ** minorDigits;

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: alphaCode,
    maximumFractionDigits: minorDigits,
    minimumFractionDigits: minorDigits,
  }).format(majorAmount);
}
