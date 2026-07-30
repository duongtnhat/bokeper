import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router-dom";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTransactions } from "@/features/transactions/transaction-queries";
import { formatMoney } from "@/lib/money";

export function TransactionListPage() {
  const { data: transactions, isLoading, error } = useTransactions();

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error instanceof Error ? error.message : "Không thể tải transactions"} />;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">Transactions</h1>
          <p className="text-sm text-muted-foreground">Lịch sử giao dịch gần đây.</p>
        </div>
        <Button asChild>
          <Link to="/app/transactions/new">
            <AddRoundedIcon fontSize="small" />
            New transaction
          </Link>
        </Button>
      </div>

      {!transactions?.length ? (
        <EmptyState
          title="Chưa có transaction nào."
          action={<Button asChild><Link to="/app/transactions/new">New transaction</Link></Button>}
        />
      ) : (
        <div className="grid gap-3">
          {transactions.map((transaction) => (
            <Card key={transaction.id}>
              <CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{transaction.transactionType.name || transaction.source || "Transaction"}</p>
                  <p className="text-sm text-muted-foreground">{transaction.account?.name}</p>
                </div>
                <span className="font-medium">
                  {formatMoney(transaction.baseAmount, transaction.baseCurrency)}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
