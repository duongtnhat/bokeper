import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import type { PropsWithChildren } from "react";
import { AuthProvider } from "@/features/auth/auth-provider";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#178f83",
    },
    secondary: {
      main: "#f2b52b",
    },
    background: {
      default: "#f7f9fb",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider queryClient={queryClient}>{children}</AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
