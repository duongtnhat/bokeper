import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import type { ChangeEvent } from "react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAccounts } from "@/features/accounts/account-queries";
import { useTransactionTypes } from "@/features/reference-data/transaction-type-queries";
import { useCreateTransaction } from "@/features/transactions/transaction-queries";
import { parseOptionalJsonObject } from "@/lib/json";
import { formatMoney } from "@/lib/money";

const transactionSchema = z.object({
  accountId: z.string().min(1, "Chọn account"),
  transactionTypeId: z.string().min(1, "Chọn transaction type"),
  originalAmount: z.string().min(1, "Nhập original amount").refine((value) => {
    const number = Number(value);
    return Number.isSafeInteger(number) && number >= 0;
  }, "Amount phải là số nguyên không âm"),
  originalCurrency: z.string().regex(/^\d{3}$/, "Currency phải là ISO 4217 numeric"),
  baseAmount: z.string().min(1, "Nhập base amount").refine((value) => {
    const number = Number(value);
    return Number.isSafeInteger(number) && number >= 0;
  }, "Amount phải là số nguyên không âm"),
  baseCurrency: z.string().regex(/^\d{3}$/, "Currency phải là ISO 4217 numeric"),
  source: z.string().optional(),
  RRN: z.string().optional(),
  note: z.string().optional(),
  metadata: z.string().optional(),
});

type TransactionFormValues = z.infer<typeof transactionSchema>;

function computeAmountAfter(action: string, amountBefore: number, baseAmount: number) {
  if (action === "add") return amountBefore + baseAmount;
  if (action === "sub") return amountBefore - baseAmount;
  if (action === "set") return baseAmount;
  if (action === "reset") return 0;
  return amountBefore;
}

export function TransactionFormPage() {
  const navigate = useNavigate();
  const accounts = useAccounts();
  const transactionTypes = useTransactionTypes();
  const createTransaction = useCreateTransaction();
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      accountId: "",
      transactionTypeId: "",
      originalAmount: "0",
      originalCurrency: "704",
      baseAmount: "0",
      baseCurrency: "704",
      source: "manual",
      RRN: "",
      note: "",
      metadata: "",
    },
  });

  const accountId = watch("accountId");
  const transactionTypeId = watch("transactionTypeId");
  const baseAmount = Number(watch("baseAmount") || 0);
  const selectedAccount = accounts.data?.find((account) => account.id === accountId);
  const selectedType = transactionTypes.data?.find((type) => type.id === transactionTypeId);
  const amountAfter = useMemo(
    () => computeAmountAfter(selectedType?.action ?? "add", selectedAccount?.amount ?? 0, baseAmount),
    [baseAmount, selectedAccount?.amount, selectedType?.action],
  );

  const onAccountChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextAccount = accounts.data?.find((account) => account.id === event.target.value);
    setValue("accountId", event.target.value);
    if (nextAccount) {
      setValue("originalCurrency", nextAccount.currency);
      setValue("baseCurrency", nextAccount.currency);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      const metadata = parseOptionalJsonObject(values.metadata);
      await createTransaction.mutateAsync({
        accountId: values.accountId,
        transactionTypeId: values.transactionTypeId,
        originalAmount: Number(values.originalAmount),
        originalCurrency: values.originalCurrency,
        baseAmount: Number(values.baseAmount),
        baseCurrency: values.baseCurrency,
        source: values.source || undefined,
        RRN: values.RRN || undefined,
        trans_detail: values.note ? { note: values.note } : undefined,
        metadata,
      });
      navigate("/app/transactions");
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Không thể tạo transaction",
      });
    }
  });

  if (accounts.isLoading || transactionTypes.isLoading) return <LoadingState />;
  if (accounts.error) return <ErrorState message={accounts.error instanceof Error ? accounts.error.message : "Không thể tải accounts"} />;
  if (transactionTypes.error) return <ErrorState message={transactionTypes.error instanceof Error ? transactionTypes.error.message : "Không thể tải transaction types"} />;
  if (!accounts.data?.length) {
    return (
      <EmptyState
        title="Bạn cần tạo account trước khi tạo transaction."
        action={<Button asChild><Link to="/app/accounts/new">New account</Link></Button>}
      />
    );
  }
  if (!transactionTypes.data?.length) {
    return <EmptyState title="Chưa có TransactionType. Hãy cấu hình bằng admin app trước." />;
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <Button variant="ghost" asChild>
        <Link to="/app/transactions">
          <ArrowLeft className="h-4 w-4" />
          Transactions
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>New transaction</CardTitle>
          <CardDescription>Tạo giao dịch và cập nhật số dư qua backend.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="accountId">Account</Label>
              <select
                id="accountId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("accountId")}
                onChange={onAccountChange}
              >
                <option value="">Chọn account</option>
                {accounts.data.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name} - {formatMoney(account.amount, account.currency)}
                  </option>
                ))}
              </select>
              {errors.accountId ? <p className="text-sm text-destructive">{errors.accountId.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="transactionTypeId">Transaction type</Label>
              <select
                id="transactionTypeId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("transactionTypeId")}
              >
                <option value="">Chọn type</option>
                {transactionTypes.data.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} ({type.action})
                  </option>
                ))}
              </select>
              {errors.transactionTypeId ? <p className="text-sm text-destructive">{errors.transactionTypeId.message}</p> : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="originalAmount">Original amount</Label>
                <Input id="originalAmount" type="number" inputMode="numeric" {...register("originalAmount")} />
                {errors.originalAmount ? <p className="text-sm text-destructive">{errors.originalAmount.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalCurrency">Original currency</Label>
                <Input id="originalCurrency" {...register("originalCurrency")} />
                {errors.originalCurrency ? <p className="text-sm text-destructive">{errors.originalCurrency.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="baseAmount">Base amount</Label>
                <Input id="baseAmount" type="number" inputMode="numeric" {...register("baseAmount")} />
                {errors.baseAmount ? <p className="text-sm text-destructive">{errors.baseAmount.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="baseCurrency">Base currency</Label>
                <Input id="baseCurrency" {...register("baseCurrency")} />
                {errors.baseCurrency ? <p className="text-sm text-destructive">{errors.baseCurrency.message}</p> : null}
              </div>
            </div>

            {selectedAccount ? (
              <div className="rounded-md border bg-muted/50 px-4 py-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span>Before</span>
                  <span className="font-medium">{formatMoney(selectedAccount.amount, selectedAccount.currency)}</span>
                </div>
                <div className="mt-1 flex justify-between gap-3">
                  <span>After preview</span>
                  <span className="font-medium">{formatMoney(amountAfter, selectedAccount.currency)}</span>
                </div>
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="source">Source</Label>
                <Input id="source" {...register("source")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="RRN">RRN</Label>
                <Input id="RRN" {...register("RRN")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Note</Label>
              <Textarea id="note" {...register("note")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="metadata">Metadata JSON</Label>
              <Textarea id="metadata" placeholder='{"raw":"value"}' {...register("metadata")} />
            </div>

            {errors.root ? (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errors.root.message}
              </p>
            ) : null}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" asChild>
                <Link to="/app/transactions">Cancel</Link>
              </Button>
              <Button type="submit" disabled={isSubmitting || createTransaction.isPending}>
                {isSubmitting || createTransaction.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Create transaction
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
