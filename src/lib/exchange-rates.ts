import { getCurrencyAlphaCode, getCurrencyMinorDigits } from "@/lib/currency";

interface ConvertMinorAmountInput {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
}

export interface ConvertedMinorAmount {
  amount: number;
  provider: "frankfurter" | "open-er-api";
  rate: number;
}

async function fetchJsonWithTimeout<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8_000);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error("Không thể lấy tỷ giá ngoại tệ");
    }
    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function convertWithFrankfurter(majorAmount: number, fromAlpha: string, toAlpha: string) {
  const params = new URLSearchParams({
    amount: String(majorAmount),
    from: fromAlpha,
    to: toAlpha,
  });
  const data = await fetchJsonWithTimeout<{ rates?: Record<string, number> }>(
    `https://api.frankfurter.dev/v2/latest?${params}`,
  );
  const convertedMajorAmount = data.rates?.[toAlpha];

  if (typeof convertedMajorAmount !== "number") {
    throw new Error("Không tìm thấy tỷ giá phù hợp");
  }

  return { convertedMajorAmount, provider: "frankfurter" as const };
}

async function convertWithOpenExchangeRate(majorAmount: number, fromAlpha: string, toAlpha: string) {
  const data = await fetchJsonWithTimeout<{ rates?: Record<string, number> }>(
    `https://open.er-api.com/v6/latest/${fromAlpha}`,
  );
  const rate = data.rates?.[toAlpha];

  if (typeof rate !== "number") {
    throw new Error("Không tìm thấy tỷ giá phù hợp");
  }

  return { convertedMajorAmount: majorAmount * rate, provider: "open-er-api" as const };
}

export async function convertMinorAmount({
  amount,
  fromCurrency,
  toCurrency,
}: ConvertMinorAmountInput): Promise<ConvertedMinorAmount> {
  if (fromCurrency === toCurrency) {
    return { amount, provider: "frankfurter", rate: 1 };
  }
  if (amount === 0) {
    return { amount: 0, provider: "frankfurter", rate: 1 };
  }

  const fromMinorDigits = getCurrencyMinorDigits(fromCurrency);
  const toMinorDigits = getCurrencyMinorDigits(toCurrency);
  const majorAmount = amount / 10 ** fromMinorDigits;
  const fromAlpha = getCurrencyAlphaCode(fromCurrency);
  const toAlpha = getCurrencyAlphaCode(toCurrency);
  const { convertedMajorAmount, provider } = await convertWithFrankfurter(
    majorAmount,
    fromAlpha,
    toAlpha,
  ).catch(() => convertWithOpenExchangeRate(majorAmount, fromAlpha, toAlpha));

  return {
    amount: Math.round(convertedMajorAmount * 10 ** toMinorDigits),
    provider,
    rate: convertedMajorAmount / majorAmount,
  };
}
