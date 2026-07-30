import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";

export const navigation = [
  { label: "Dashboard", href: "/app", icon: DashboardRoundedIcon },
  { label: "Accounts", href: "/app/accounts", icon: AccountBalanceWalletRoundedIcon },
  { label: "Transactions", href: "/app/transactions", icon: ReceiptLongRoundedIcon },
  { label: "Settings", href: "/app/settings", icon: SettingsRoundedIcon },
];
