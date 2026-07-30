import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CircularProgress from "@mui/material/CircularProgress";
import { Alert } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import type { ChangeEvent } from "react";
import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { CurrencySelect } from "@/components/shared/currency-select";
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
import { convertMinorAmount } from "@/lib/exchange-rates";
import { formatMoney, majorToMinorAmount } from "@/lib/money";

const transactionSchema = z.object({
  accountId: z.string().min(1, "Chọn account"),
  transactionTypeId: z.string().min(1, "Chọn transaction type"),
  currency: z.string().regex(/^\d{3}$/, "Chọn currency"),
  amount: z.string().min(1, "Nhập amount").refine((value) => {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0;
  }, "Amount phải là số không âm"),
  note: z.string().optional(),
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
    control,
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
      currency: "704",
      amount: "0",
      note: "",
    },
  });

  const accountId = watch("accountId");
  const transactionTypeId = watch("transactionTypeId");
  const currency = watch("currency");
  const amountInput = Number(watch("amount") || 0);
  const originalAmount = Number.isFinite(amountInput) ? majorToMinorAmount(amountInput, currency) : 0;
  const isValidAmount = Number.isFinite(amountInput) && amountInput >= 0;
  const selectedAccount = accounts.data?.find((account) => account.id === accountId);
  const filteredTransactionTypes = useMemo(() => {
    if (!selectedAccount?.accountType?.id) return [];
    return (transactionTypes.data ?? []).filter(
      (type) => type.accountType?.id === selectedAccount.accountType?.id,
    );
  }, [selectedAccount?.accountType?.id, transactionTypes.data]);
  const selectedType = filteredTransactionTypes.find((type) => type.id === transactionTypeId);
  const needsConversion = Boolean(
    selectedAccount && currency && selectedAccount.currency !== currency && isValidAmount && originalAmount > 0,
  );
  const convertedAmount = useQuery({
    queryKey: ["currencyConversion", originalAmount, currency, selectedAccount?.currency],
    queryFn: () =>
      convertMinorAmount({
        amount: originalAmount,
        fromCurrency: currency,
        toCurrency: selectedAccount?.currency ?? currency,
      }),
    enabled: needsConversion,
    staleTime: 60 * 60 * 1000,
  });
  const baseAmount = needsConversion ? convertedAmount.data?.amount : originalAmount;
  const amountAfter =
    selectedAccount && typeof baseAmount === "number"
      ? computeAmountAfter(selectedType?.action ?? "add", selectedAccount.amount, baseAmount)
      : undefined;

  useEffect(() => {
    if (transactionTypeId && !filteredTransactionTypes.some((type) => type.id === transactionTypeId)) {
      setValue("transactionTypeId", "");
    }
  }, [filteredTransactionTypes, setValue, transactionTypeId]);

  const onAccountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextAccount = accounts.data?.find((account) => account.id === event.target.value);
    setValue("accountId", event.target.value);
    setValue("transactionTypeId", "");
    if (nextAccount) {
      setValue("currency", nextAccount.currency);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      if (!selectedAccount) {
        setError("accountId", { message: "Chọn account" });
        return;
      }
      if (!filteredTransactionTypes.some((type) => type.id === values.transactionTypeId)) {
        setError("transactionTypeId", {
          message: "Transaction type không phù hợp với account type đã chọn",
        });
        return;
      }

      const originalAmount = majorToMinorAmount(Number(values.amount), values.currency);
      const finalBaseAmount =
        values.currency === selectedAccount.currency
          ? originalAmount
          : (
              await convertMinorAmount({
                amount: originalAmount,
                fromCurrency: values.currency,
                toCurrency: selectedAccount.currency,
              })
            ).amount;

      await createTransaction.mutateAsync({
        accountId: values.accountId,
        transactionTypeId: values.transactionTypeId,
        originalAmount,
        originalCurrency: values.currency,
        baseAmount: finalBaseAmount,
        baseCurrency: selectedAccount.currency,
        source: "manual",
        trans_detail: values.note ? { note: values.note } : undefined,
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
          <ArrowBackRoundedIcon fontSize="small" />
          Transactions
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>New transaction</CardTitle>
          <CardDescription>Chọn account, type, currency và amount. Base amount sẽ tự convert theo currency của account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="accountId">Account</Label>
              <Input
                id="accountId"
                select
                slotProps={{ select: { native: true } }}
                {...register("accountId")}
                onChange={onAccountChange}
              >
                <option value="">Chọn account</option>
                {accounts.data.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name} - {formatMoney(account.amount, account.currency)}
                  </option>
                ))}
              </Input>
              {errors.accountId ? <p className="text-sm text-destructive">{errors.accountId.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="transactionTypeId">Transaction type</Label>
              <Input
                disabled={!selectedAccount}
                id="transactionTypeId"
                select
                slotProps={{ select: { native: true } }}
                {...register("transactionTypeId")}
              >
                <option value="">Chọn type</option>
                {filteredTransactionTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} ({type.action})
                  </option>
                ))}
              </Input>
              {errors.transactionTypeId ? <p className="text-sm text-destructive">{errors.transactionTypeId.message}</p> : null}
              {selectedAccount && !filteredTransactionTypes.length ? (
                <p className="text-sm text-muted-foreground">
                  Chưa có transaction type phù hợp với account type {selectedAccount.accountType?.name ?? "này"}.
                </p>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" inputMode="numeric" {...register("amount")} />
                {errors.amount ? <p className="text-sm text-destructive">{errors.amount.message}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Controller
                  control={control}
                  name="currency"
                  render={({ field }) => (
                    <CurrencySelect
                      error={Boolean(errors.currency)}
                      helperText={errors.currency?.message}
                      id="currency"
                      onChange={field.onChange}
                      value={field.value}
                    />
                  )}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Note</Label>
              <Textarea id="note" {...register("note")} />
            </div>

            {selectedAccount ? (
              <div className="rounded-md border bg-muted/50 px-4 py-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span>Original amount</span>
                  <span className="font-medium">{formatMoney(originalAmount, currency)}</span>
                </div>
                <div className="mt-1 flex justify-between gap-3">
                  <span>Base amount</span>
                  <span className="font-medium">
                    {convertedAmount.isFetching ? (
                      <CircularProgress size={14} />
                    ) : typeof baseAmount === "number" ? (
                      formatMoney(baseAmount, selectedAccount.currency)
                    ) : (
                      "-"
                    )}
                  </span>
                </div>
                {typeof amountAfter === "number" ? (
                  <div className="mt-1 flex justify-between gap-3">
                    <span>After preview</span>
                    <span className="font-medium">{formatMoney(amountAfter, selectedAccount.currency)}</span>
                  </div>
                ) : null}
              </div>
            ) : null}

            {convertedAmount.error ? (
              <Alert severity="error">
                {convertedAmount.error instanceof Error ? convertedAmount.error.message : "Không thể convert currency"}
              </Alert>
            ) : null}

            {errors.root ? (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errors.root.message}
              </p>
            ) : null}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" asChild>
                <Link to="/app/transactions">Cancel</Link>
              </Button>
              <Button
                type="submit"
                disabled={
                  isSubmitting ||
                  createTransaction.isPending ||
                  convertedAmount.isFetching ||
                  Boolean(convertedAmount.error)
                }
              >
                {isSubmitting || createTransaction.isPending ? <CircularProgress color="inherit" size={16} /> : null}
                Create transaction
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
