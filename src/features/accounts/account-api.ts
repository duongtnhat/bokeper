import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";
import { createUuid } from "@/lib/ids";
import type { Account } from "@/types/domain";
import { mapAccountType } from "@/features/reference-data/account-type-api";

export interface CreateAccountInput {
  name: string;
  description?: string;
  accountTypeId: string;
  currency: string;
  amount: number;
  tag?: string[];
}

export function mapAccount(object: Parse.Object): Account {
  const accountTypeObject = object.get("accountType") as Parse.Object | undefined;

  return {
    id: object.id ?? "",
    name: object.get("name"),
    description: object.get("description"),
    code: object.get("code"),
    tag: object.get("tag") ?? [],
    accountType: accountTypeObject ? mapAccountType(accountTypeObject) : undefined,
    currency: object.get("currency"),
    amount: object.get("amount") ?? 0,
    metadata: object.get("metadata"),
    isDeleted: object.get("isDeleted"),
    createdAt: object.createdAt,
    updatedAt: object.updatedAt,
  };
}

export async function listAccounts(): Promise<Account[]> {
  try {
    const activeQuery = new Parse.Query("Account");
    activeQuery.equalTo("isDeleted", false);
    const legacyQuery = new Parse.Query("Account");
    legacyQuery.doesNotExist("isDeleted");
    const query = Parse.Query.or(activeQuery, legacyQuery);
    query.include("accountType");
    query.descending("updatedAt");
    const results = await query.find();
    return results.map(mapAccount);
  } catch (error) {
    throw normalizeParseError(error);
  }
}

export async function createAccount(input: CreateAccountInput): Promise<Account> {
  try {
    const account = new Parse.Object("Account");
    account.set("name", input.name);
    account.set("description", input.description);
    account.set("code", createUuid());
    account.set("accountType", Parse.Object.extend("AccountType").createWithoutData(input.accountTypeId));
    account.set("currency", input.currency);
    account.set("amount", input.amount);
    account.set("tag", input.tag ?? []);

    const saved = await account.save();
    return mapAccount(saved);
  } catch (error) {
    throw normalizeParseError(error);
  }
}
