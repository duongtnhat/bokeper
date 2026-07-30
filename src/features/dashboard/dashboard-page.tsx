import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";
import { useAccounts } from "@/features/accounts/account-queries";
import { useTransactions } from "@/features/transactions/transaction-queries";
import { formatMoney } from "@/lib/money";

interface StatCardProps {
  icon: ReactNode;
  interval: string;
  title: string;
  trend: "success" | "error" | "default";
  trendLabel: string;
  value: string;
}

function StatCard({ icon, interval, title, trend, trendLabel, value }: StatCardProps) {
  return (
    <Card variant="outlined" sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={1.25}>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Typography color="text.secondary" component="h2" variant="subtitle2">
              {title}
            </Typography>
            <Box sx={{ color: "text.secondary", display: "flex" }}>{icon}</Box>
          </Stack>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Typography component="p" variant="h4">
              {value}
            </Typography>
            <Chip color={trend} label={trendLabel} size="small" />
          </Stack>
          <Typography color="text.secondary" variant="caption">
            {interval}
          </Typography>
          <Box
            sx={(theme) => ({
              background:
                trend === "success"
                  ? `linear-gradient(90deg, ${theme.palette.success.light}, transparent)`
                  : `linear-gradient(90deg, ${theme.palette.grey[300]}, transparent)`,
              borderRadius: 1,
              height: 44,
              opacity: 0.35,
            })}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const accounts = useAccounts();
  const transactions = useTransactions();

  if (accounts.isLoading || transactions.isLoading) return <LoadingState />;
  if (accounts.error) return <ErrorState message={accounts.error instanceof Error ? accounts.error.message : "Khong the tai dashboard"} />;
  if (transactions.error) return <ErrorState message={transactions.error instanceof Error ? transactions.error.message : "Khong the tai dashboard"} />;

  const accountList = accounts.data ?? [];
  const transactionList = transactions.data ?? [];
  const totalByCurrency = new Map<string, number>();

  for (const account of accountList) {
    totalByCurrency.set(account.currency, (totalByCurrency.get(account.currency) ?? 0) + account.amount);
  }

  const primaryBalance = Array.from(totalByCurrency.entries())[0];
  const income = transactionList
    .filter((transaction) => transaction.transactionType?.action === "add")
    .reduce((sum, transaction) => sum + transaction.baseAmount, 0);
  const spending = transactionList
    .filter((transaction) => transaction.transactionType?.action === "sub")
    .reduce((sum, transaction) => sum + transaction.baseAmount, 0);
  const primaryCurrency = primaryBalance?.[0] ?? accountList[0]?.currency ?? "704";
  const recentTransactions = transactionList.slice(0, 8);

  return (
    <Box sx={{ width: "100%" }}>
      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Overview
      </Typography>
      <Grid container spacing={2} columns={12} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<AccountBalanceWalletRoundedIcon fontSize="small" />}
            interval="Current workspace"
            title="Accounts"
            trend="success"
            trendLabel={`${accountList.length}`}
            value={String(accountList.length)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<ReceiptLongRoundedIcon fontSize="small" />}
            interval="Recent records"
            title="Transactions"
            trend="default"
            trendLabel={`${transactionList.length}`}
            value={String(transactionList.length)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<PaymentsRoundedIcon fontSize="small" />}
            interval="Primary currency"
            title="Balance"
            trend="success"
            trendLabel={primaryCurrency}
            value={primaryBalance ? formatMoney(primaryBalance[1], primaryBalance[0]) : "0"}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={<AddCircleRoundedIcon fontSize="small" />}
            interval="Add minus sub transactions"
            title="Net flow"
            trend={income >= spending ? "success" : "error"}
            trendLabel={income >= spending ? "Positive" : "Negative"}
            value={formatMoney(income - spending, primaryCurrency)}
          />
        </Grid>
      </Grid>

      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Details
      </Typography>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card variant="outlined">
            <CardContent>
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                <Typography component="h3" variant="subtitle1">
                  Recent transactions
                </Typography>
                <Chip label={`${recentTransactions.length} shown`} size="small" />
              </Stack>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Account</TableCell>
                    <TableCell>Source</TableCell>
                    <TableCell align="right">Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentTransactions.length ? (
                    recentTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{transaction.transactionType?.name || "Transaction"}</TableCell>
                        <TableCell>{transaction.account?.name || "-"}</TableCell>
                        <TableCell>{transaction.source || "manual"}</TableCell>
                        <TableCell align="right">
                          {formatMoney(transaction.baseAmount, transaction.baseCurrency)}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4}>
                        <Typography color="text.secondary" variant="body2">
                          No transactions yet.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={2}>
            <Card variant="outlined">
              <CardContent>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 2 }}>
                  Balances by currency
                </Typography>
                <Stack spacing={1.5}>
                  {Array.from(totalByCurrency.entries()).length ? (
                    Array.from(totalByCurrency.entries()).map(([currency, amount]) => (
                      <Stack key={currency} direction="row" sx={{ justifyContent: "space-between" }}>
                        <Typography color="text.secondary" variant="body2">
                          {currency}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {formatMoney(amount, currency)}
                        </Typography>
                      </Stack>
                    ))
                  ) : (
                    <Typography color="text.secondary" variant="body2">
                      No account balances yet.
                    </Typography>
                  )}
                </Stack>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 2 }}>
                  Account mix
                </Typography>
                <Stack spacing={1}>
                  {accountList.slice(0, 5).map((account) => (
                    <Stack key={account.id} direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                      <Typography noWrap variant="body2">
                        {account.name}
                      </Typography>
                      <Chip label={account.accountType?.name ?? "No type"} size="small" />
                    </Stack>
                  ))}
                  {!accountList.length ? (
                    <Typography color="text.secondary" variant="body2">
                      No accounts yet.
                    </Typography>
                  ) : null}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
