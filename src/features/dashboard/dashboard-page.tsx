import { CircleDollarSign, ReceiptText } from "lucide-react";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAccounts } from "@/features/accounts/account-queries";
import { useTransactions } from "@/features/transactions/transaction-queries";
import { formatMoney } from "@/lib/money";

export function DashboardPage() {
  const accounts = useAccounts();
  const transactions = useTransactions();

  if (accounts.isLoading || transactions.isLoading) return <LoadingState />;
  if (accounts.error) return <ErrorState message={accounts.error instanceof Error ? accounts.error.message : "Không thể tải dashboard"} />;
  if (transactions.error) return <ErrorState message={transactions.error instanceof Error ? transactions.error.message : "Không thể tải dashboard"} />;

  const totalByCurrency = new Map<string, number>();
  for (const account of accounts.data ?? []) {
    totalByCurrency.set(account.currency, (totalByCurrency.get(account.currency) ?? 0) + account.amount);
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Tổng quan dữ liệu hiện tại.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accounts</CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{accounts.data?.length ?? 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <ReceiptText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{transactions.data?.length ?? 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {Array.from(totalByCurrency.entries()).length ? (
              Array.from(totalByCurrency.entries()).map(([currency, amount]) => (
                <div key={currency} className="text-lg font-semibold">
                  {formatMoney(amount, currency)}
                </div>
              ))
            ) : (
              <div className="text-sm text-muted-foreground">0</div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
