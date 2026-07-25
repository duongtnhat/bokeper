import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { ProtectedRoute } from "@/features/auth/protected-route";
import { LoginPage } from "@/features/auth/login-page";
import { RegisterPage } from "@/features/auth/register-page";
import { AccountFormPage } from "@/features/accounts/account-form-page";
import { AccountListPage } from "@/features/accounts/account-list-page";
import { DashboardPage } from "@/features/dashboard/dashboard-page";
import { HomePage } from "@/features/home/home-page";
import { SettingsPage } from "@/features/settings/settings-page";
import { TransactionFormPage } from "@/features/transactions/transaction-form-page";
import { TransactionListPage } from "@/features/transactions/transaction-list-page";
import { NotFoundPage } from "@/features/not-found/not-found-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "accounts", element: <AccountListPage /> },
      { path: "accounts/new", element: <AccountFormPage /> },
      { path: "transactions", element: <TransactionListPage /> },
      { path: "transactions/new", element: <TransactionFormPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    path: "/accounts",
    element: <Navigate to="/app/accounts" replace />,
  },
  {
    path: "/transactions",
    element: <Navigate to="/app/transactions" replace />,
  },
  {
    path: "/settings",
    element: <Navigate to="/app/settings" replace />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
