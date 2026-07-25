import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";
import type { AccountType } from "@/types/domain";

export function mapAccountType(object: Parse.Object): AccountType {
  return {
    id: object.id ?? "",
    name: object.get("name"),
    description: object.get("description"),
    code: object.get("code"),
    tag: object.get("tag") ?? [],
  };
}

export async function listAccountTypes(): Promise<AccountType[]> {
  try {
    const query = new Parse.Query("AccountType");
    query.ascending("name");
    const results = await query.find();
    return results.map(mapAccountType);
  } catch (error) {
    throw normalizeParseError(error);
  }
}
