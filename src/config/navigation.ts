import { CircleDollarSign, Home, ReceiptText, Settings } from "lucide-react";

export const navigation = [
  { label: "Dashboard", href: "/app", icon: Home },
  { label: "Accounts", href: "/app/accounts", icon: CircleDollarSign },
  { label: "Transactions", href: "/app/transactions", icon: ReceiptText },
  { label: "Settings", href: "/app/settings", icon: Settings },
];
