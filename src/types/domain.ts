export type CurrencyCode = string;

export interface Account {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
  accountType?: AccountType;
  currency: CurrencyCode;
  amount: number;
  metadata?: Record<string, unknown>;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AccountType {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
}

export type TransactionAction = "add" | "sub" | "set" | "reset";

export interface TransactionType {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
  accountType?: AccountType;
  action: TransactionAction;
  allowNegative: boolean;
}

export interface Transaction {
  id: string;
  account: Account;
  transactionType: TransactionType;
  originalAmount: number;
  baseAmount: number;
  trans_detail?: Record<string, unknown>;
  originalCurrency: CurrencyCode;
  baseCurrency: CurrencyCode;
  source?: string;
  RRN?: string;
  amount_before: number;
  amount_after: number;
  metadata?: Record<string, unknown>;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
