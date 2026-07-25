import { Parse } from "@/lib/parse";
import { normalizeParseError } from "@/lib/parse-errors";
import type { Transaction } from "@/types/domain";
import { mapAccount } from "@/features/accounts/account-api";

export interface CreateTransactionInput {
  accountId: string;
  transactionTypeId: string;
  originalAmount: number;
  baseAmount: number;
  originalCurrency: string;
  baseCurrency: string;
  source?: string;
  RRN?: string;
  trans_detail?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

export function mapTransaction(object: Parse.Object): Transaction {
  const accountObject = object.get("account") as Parse.Object | undefined;
  const transactionTypeObject = object.get("transactionType") as Parse.Object | undefined;

  return {
    id: object.id ?? "",
    account: accountObject ? mapAccount(accountObject) : (undefined as never),
    transactionType: {
      id: transactionTypeObject?.id ?? "",
      name: transactionTypeObject?.get("name") ?? "",
      code: transactionTypeObject?.get("code") ?? "",
      action: transactionTypeObject?.get("action") ?? "add",
      allowNegative: transactionTypeObject?.get("allowNegative") ?? false,
    },
    originalAmount: object.get("originalAmount") ?? 0,
    baseAmount: object.get("baseAmount") ?? 0,
    trans_detail: object.get("trans_detail"),
    originalCurrency: object.get("originalCurrency"),
    baseCurrency: object.get("baseCurrency"),
    source: object.get("source"),
    RRN: object.get("RRN"),
    amount_before: object.get("amount_before") ?? 0,
    amount_after: object.get("amount_after") ?? 0,
    metadata: object.get("metadata"),
    isDeleted: object.get("isDeleted"),
    createdAt: object.createdAt,
    updatedAt: object.updatedAt,
  };
}

export async function listTransactions(): Promise<Transaction[]> {
  try {
    const activeQuery = new Parse.Query("Transaction");
    activeQuery.equalTo("isDeleted", false);
    const legacyQuery = new Parse.Query("Transaction");
    legacyQuery.doesNotExist("isDeleted");
    const query = Parse.Query.or(activeQuery, legacyQuery);
    query.include("account");
    query.include("transactionType");
    query.descending("createdAt");
    query.limit(50);
    const results = await query.find();
    return results.map(mapTransaction);
  } catch (error) {
    throw normalizeParseError(error);
  }
}

export async function createTransaction(input: CreateTransactionInput) {
  try {
    return await Parse.Cloud.run("createTransaction", input);
  } catch (error) {
    throw normalizeParseError(error);
  }
}
