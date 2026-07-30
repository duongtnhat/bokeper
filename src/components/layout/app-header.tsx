import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  AppBar,
  Box,
  Breadcrumbs,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/layout/user-menu";
import { navigation } from "@/config/navigation";

interface AppHeaderProps {
  onMenuClick: () => void;
}

function currentTitle(pathname: string) {
  return navigation.find((item) => item.href === pathname)?.label ?? "Dashboard";
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const location = useLocation();
  const title = currentTitle(location.pathname);

  return (
    <AppBar
      color="transparent"
      elevation={0}
      position="sticky"
      sx={{
        bgcolor: "background.default",
        borderBottom: { xs: 1, md: 0 },
        borderColor: "divider",
        py: { xs: 0.5, md: 1.5 },
        width: "100%",
      }}
    >
      <Toolbar disableGutters sx={{ justifyContent: "space-between", maxWidth: 1700, width: "100%" }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", minWidth: 0 }}>
          <IconButton
            aria-label="Open navigation"
            onClick={onMenuClick}
            sx={{ display: { xs: "inline-flex", md: "none" } }}
          >
            <MenuRoundedIcon />
          </IconButton>
          <Box sx={{ minWidth: 0 }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ display: { xs: "none", md: "block" } }}>
              <Typography color="text.secondary" component={RouterLink} to="/app" sx={{ textDecoration: "none" }}>
                Bokeper
              </Typography>
              <Typography color="text.primary">{title}</Typography>
            </Breadcrumbs>
            <Typography component="h1" noWrap variant="h5" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          </Box>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <TextField
            placeholder="Search"
            size="small"
            sx={{ display: { xs: "none", sm: "block" }, width: 240 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button aria-label="Notifications" size="icon" variant="outline">
            <NotificationsRoundedIcon fontSize="small" />
          </Button>
          <UserMenu />
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
