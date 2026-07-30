import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link } from "react-router-dom";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAccounts } from "@/features/accounts/account-queries";
import { formatMoney } from "@/lib/money";

export function AccountListPage() {
  const { data: accounts, isLoading, error } = useAccounts();

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error instanceof Error ? error.message : "Không thể tải accounts"} />;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">Accounts</h1>
          <p className="text-sm text-muted-foreground">Danh sách tài khoản của bạn.</p>
        </div>
        <Button asChild>
          <Link to="/app/accounts/new">
            <AddRoundedIcon fontSize="small" />
            New account
          </Link>
        </Button>
      </div>

      {!accounts?.length ? (
        <EmptyState
          title="Chưa có account nào."
          action={<Button asChild><Link to="/app/accounts/new">New account</Link></Button>}
        />
      ) : (
        <div className="grid gap-3">
          {accounts.map((account) => (
            <Card key={account.id}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{account.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="text-muted-foreground">
                  {account.accountType?.name ?? "No type"} · {account.currency}
                </span>
                <span className="font-medium">{formatMoney(account.amount, account.currency)}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
