import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";
import type { TransactionType } from "@/types/domain";

export function mapTransactionType(object: Parse.Object): TransactionType {
  return {
    id: object.id ?? "",
    name: object.get("name"),
    description: object.get("description"),
    code: object.get("code"),
    tag: object.get("tag") ?? [],
    action: object.get("action") ?? "add",
    allowNegative: object.get("allowNegative") ?? false,
  };
}

export async function listTransactionTypes(): Promise<TransactionType[]> {
  try {
    const query = new Parse.Query("TransactionType");
    query.ascending("name");
    const results = await query.find();
    return results.map(mapTransactionType);
  } catch (error) {
    throw normalizeParseError(error);
  }
}
