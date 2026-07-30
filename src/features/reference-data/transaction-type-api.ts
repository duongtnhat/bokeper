import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";
import { mapAccountType } from "@/features/reference-data/account-type-api";
import type { TransactionType } from "@/types/domain";

export function mapTransactionType(object: Parse.Object): TransactionType {
  const accountTypeObject = (object.get("accountType") ?? object.get("AccountType")) as Parse.Object | undefined;

  return {
    id: object.id ?? "",
    name: object.get("name"),
    description: object.get("description"),
    code: object.get("code"),
    tag: object.get("tag") ?? [],
    accountType: accountTypeObject ? mapAccountType(accountTypeObject) : undefined,
    action: object.get("action") ?? "add",
    allowNegative: object.get("allowNegative") ?? false,
  };
}

export async function listTransactionTypes(): Promise<TransactionType[]> {
  try {
    const query = new Parse.Query("TransactionType");
    query.include("accountType");
    query.include("AccountType");
    query.ascending("name");
    const results = await query.find();
    return results.map(mapTransactionType);
  } catch (error) {
    throw normalizeParseError(error);
  }
}
