import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoGraphRoundedIcon from "@mui/icons-material/AutoGraphRounded";
import CreditScoreRoundedIcon from "@mui/icons-material/CreditScoreRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import SavingsRoundedIcon from "@mui/icons-material/SavingsRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import SyncRoundedIcon from "@mui/icons-material/SyncRounded";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/features/auth/auth-provider";

const trustItems = [
  { icon: <LockRoundedIcon />, label: "Secured data" },
  { icon: <SyncRoundedIcon />, label: "Realtime sync" },
  { icon: <StarRoundedIcon />, label: "Personal finance" },
  { icon: <DevicesRoundedIcon />, label: "Multi-device ready" },
];

const mainFeatures = [
  {
    icon: <CreditScoreRoundedIcon />,
    title: "Simple money tracker",
    description: "Record income and expenses in seconds, then keep every transaction tied to the right account.",
  },
  {
    icon: <SavingsRoundedIcon />,
    title: "Painless budgeting",
    description: "Follow balances by currency, account type, and transaction action without spreadsheet work.",
  },
  {
    icon: <AutoGraphRoundedIcon />,
    title: "The whole picture",
    description: "See cash flow, balances, and recent activity in one clean dashboard built for daily use.",
  },
];

const lovedFeatures = [
  "Multiple accounts",
  "ISO currency support",
  "Transaction history",
  "Balance preview",
  "Secure Parse backend",
  "Admin-ready config",
];

function PhoneMockup() {
  return (
    <Box
      sx={{
        mx: "auto",
        position: "relative",
        width: { xs: 280, sm: 340, md: 390 },
      }}
    >
      <Paper
        elevation={10}
        sx={{
          bgcolor: "#101827",
          border: "10px solid #111827",
          borderRadius: 8,
          overflow: "hidden",
          p: 2,
        }}
      >
        <Stack spacing={2}>
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Typography color="grey.100" variant="subtitle2">
              Bokeper
            </Typography>
            <Chip color="success" label="Live" size="small" />
          </Stack>
          <Paper sx={{ bgcolor: "primary.main", color: "primary.contrastText", p: 2.25 }}>
            <Typography variant="body2" sx={{ opacity: 0.85 }}>
              Total balance
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              24,850,000 VND
            </Typography>
          </Paper>
          <Grid container spacing={1.25}>
            {["Cash", "Bank", "Savings", "Card"].map((name, index) => (
              <Grid key={name} size={6}>
                <Paper sx={{ bgcolor: "#172033", color: "grey.100", p: 1.5 }}>
                  <Typography color="grey.400" variant="caption">
                    {name}
                  </Typography>
                  <Typography variant="subtitle2">
                    {index % 2 ? "8.4M" : "4.8M"}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Paper sx={{ bgcolor: "#172033", p: 1.5 }}>
            <Stack spacing={1.25}>
              {["Coffee", "Salary", "Groceries"].map((name, index) => (
                <Stack key={name} direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                  <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                    <Box
                      sx={{
                        bgcolor: index === 1 ? "success.main" : "secondary.main",
                        borderRadius: "50%",
                        height: 32,
                        width: 32,
                      }}
                    />
                    <Typography color="grey.100" variant="body2">
                      {name}
                    </Typography>
                  </Stack>
                  <Typography color={index === 1 ? "success.light" : "grey.300"} variant="body2">
                    {index === 1 ? "+18M" : "-120K"}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Stack>
      </Paper>
      <Paper
        elevation={6}
        sx={{
          bottom: 34,
          display: { xs: "none", sm: "block" },
          left: -34,
          p: 1.5,
          position: "absolute",
          width: 150,
        }}
      >
        <Typography color="text.secondary" variant="caption">
          This month
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          +12.5%
        </Typography>
      </Paper>
    </Box>
  );
}

export function HomePage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <Box sx={{ bgcolor: "background.default", color: "text.primary" }}>
      <Box component="header" sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "background.paper" }}>
        <Container maxWidth="lg">
          <Stack direction="row" sx={{ alignItems: "center", height: 72, justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  alignItems: "center",
                  bgcolor: "primary.main",
                  borderRadius: "50%",
                  color: "primary.contrastText",
                  display: "flex",
                  height: 36,
                  justifyContent: "center",
                  width: 36,
                }}
              >
                <AccountBalanceWalletRoundedIcon fontSize="small" />
              </Box>
              <Typography component={Link} to="/" variant="h6" sx={{ color: "inherit", textDecoration: "none" }}>
                Bokeper
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Button component={Link} to="/login" variant="text">
                Login
              </Button>
              <Button component={Link} to="/register" variant="contained">
                Start free
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Box component="main">
        <Container maxWidth="lg">
          <Grid
            container
            spacing={{ xs: 6, md: 8 }}
            sx={{ alignItems: "center", minHeight: { xs: "auto", md: "calc(100vh - 104px)" }, py: { xs: 7, md: 8 } }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={3} sx={{ alignItems: { xs: "center", md: "flex-start" }, textAlign: { xs: "center", md: "left" } }}>
                <Chip color="primary" label="Personal finance manager" variant="outlined" />
                <Box>
                  <Typography component="h1" variant="h2" sx={{ fontWeight: 800, letterSpacing: 0, mb: 1 }}>
                    Bokeper
                  </Typography>
                  <Typography component="p" variant="h3" sx={{ fontWeight: 700, letterSpacing: 0 }}>
                    Simple way to manage personal finances
                  </Typography>
                </Box>
                <Typography color="text.secondary" variant="h6" sx={{ maxWidth: 560 }}>
                  Track accounts, record transactions, and understand where money comes and goes from one clean dashboard.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                  <Button
                    component={Link}
                    endIcon={<ArrowForwardRoundedIcon />}
                    size="large"
                    to="/register"
                    variant="contained"
                  >
                    Get started
                  </Button>
                  <Button component={Link} size="large" to="/login" variant="outlined">
                    Login
                  </Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <PhoneMockup />
            </Grid>
          </Grid>
        </Container>

        <Box sx={{ bgcolor: "background.paper", borderBlock: 1, borderColor: "divider", py: 2 }}>
          <Container maxWidth="lg">
            <Grid container spacing={2}>
              {trustItems.map((item) => (
                <Grid key={item.label} size={{ xs: 6, md: 3 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "center" }}>
                    <Box sx={{ color: "primary.main", display: "flex" }}>{item.icon}</Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.label}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
          <Grid container spacing={3}>
            {mainFeatures.map((feature) => (
              <Grid key={feature.title} size={{ xs: 12, md: 4 }}>
                <Paper variant="outlined" sx={{ height: "100%", p: 3 }}>
                  <Stack spacing={2}>
                    <Box sx={{ color: "primary.main", display: "flex" }}>{feature.icon}</Box>
                    <Typography component="h2" variant="h6">
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">{feature.description}</Typography>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Box sx={{ bgcolor: "background.paper", py: { xs: 7, md: 10 } }}>
          <Container maxWidth="lg">
            <Stack spacing={4}>
              <Box sx={{ textAlign: "center" }}>
                <Typography component="h2" variant="h4" sx={{ fontWeight: 700 }}>
                  Features users love
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Built for everyday tracking first, ready for richer financial workflows later.
                </Typography>
              </Box>
              <Grid container spacing={2}>
                {lovedFeatures.map((feature) => (
                  <Grid key={feature} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                        <StarRoundedIcon color="secondary" fontSize="small" />
                        <Typography sx={{ fontWeight: 600 }}>{feature}</Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ py: { xs: 7, md: 10 }, textAlign: "center" }}>
          <Stack spacing={3} sx={{ alignItems: "center" }}>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 700 }}>
              Take your finances to the next level
            </Typography>
            <Typography color="text.secondary" variant="h6">
              Start with accounts and transactions today. Add richer budgets, saving plans, and admin-managed categories as the product grows.
            </Typography>
            <Button component={Link} endIcon={<ArrowForwardRoundedIcon />} size="large" to="/register" variant="contained">
              Create account
            </Button>
          </Stack>
        </Container>
      </Box>

      <Divider />
      <Container component="footer" maxWidth="lg" sx={{ py: 3 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between" }}>
          <Typography color="text.secondary" variant="body2">
            © 2026 Bokeper. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            <MuiLink color="text.secondary" component={Link} to="/login" underline="hover">
              Login
            </MuiLink>
            <MuiLink color="text.secondary" component={Link} to="/register" underline="hover">
              Register
            </MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
