export const currencies = {
  "704": { alpha: "VND", name: "Vietnamese dong", minorDigits: 0 },
  "840": { alpha: "USD", name: "US dollar", minorDigits: 2 },
  "978": { alpha: "EUR", name: "Euro", minorDigits: 2 },
} as const;

export const currencyOptions = Object.entries(currencies).map(([code, currency]) => ({
  code,
  ...currency,
}));

export function getCurrencyAlphaCode(currencyCode: string) {
  return currencies[currencyCode as keyof typeof currencies]?.alpha ?? currencyCode;
}

export function getCurrencyMinorDigits(currencyCode: string) {
  return currencies[currencyCode as keyof typeof currencies]?.minorDigits ?? 2;
}
