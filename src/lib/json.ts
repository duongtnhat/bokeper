export function parseOptionalJsonObject(value?: string) {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;

  const parsed = JSON.parse(trimmed) as unknown;
  if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
    throw new Error("JSON phải là object, ví dụ {\"key\":\"value\"}");
  }

  return parsed as Record<string, unknown>;
}
