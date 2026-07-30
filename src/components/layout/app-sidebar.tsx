import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import {
  Avatar,
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink, NavLink, useLocation } from "react-router-dom";
import { UserMenu } from "@/components/layout/user-menu";
import { navigation } from "@/config/navigation";

const drawerWidth = 240;

interface AppSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function SidebarContent() {
  const location = useLocation();

  return (
    <>
      <Box
        component={RouterLink}
        to="/app"
        sx={{
          alignItems: "center",
          color: "text.primary",
          display: "flex",
          gap: 1.5,
          height: 64,
          px: 2,
          textDecoration: "none",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            bgcolor: "primary.main",
            borderRadius: "50%",
            color: "primary.contrastText",
            display: "flex",
            height: 32,
            justifyContent: "center",
            width: 32,
          }}
        >
          <AccountBalanceWalletRoundedIcon fontSize="small" />
        </Box>
        <Typography component="span" variant="h6">
          Bokeper
        </Typography>
      </Box>
      <Divider />
      <Stack sx={{ flexGrow: 1, justifyContent: "space-between", minHeight: 0 }}>
        <List dense sx={{ p: 1 }}>
        {navigation.map((item) => (
            <ListItem key={item.href} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                component={NavLink}
                end={item.href === "/app"}
                selected={location.pathname === item.href}
                to={item.href}
                sx={{ borderRadius: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <item.icon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
        ))}
        </List>
        <Box sx={{ p: 2 }}>
          <Stack
            direction="row"
            sx={{ alignItems: "center", borderTop: 1, borderColor: "divider", gap: 1.25, pt: 2 }}
          >
            <Avatar sx={{ height: 36, width: 36 }}>B</Avatar>
            <Box sx={{ minWidth: 0, mr: "auto" }}>
              <Typography noWrap variant="body2" sx={{ fontWeight: 500 }}>
                Personal wallet
              </Typography>
              <Typography noWrap color="text.secondary" variant="caption">
                User workspace
              </Typography>
            </Box>
            <UserMenu iconOnly />
          </Stack>
        </Box>
      </Stack>
    </>
  );
}

export function AppSidebar({ mobileOpen, onMobileClose }: AppSidebarProps) {
  return (
    <>
      <Drawer
        onClose={onMobileClose}
        open={mobileOpen}
        sx={{ display: { xs: "block", md: "none" } }}
        variant="temporary"
        ModalProps={{ keepMounted: true }}
        slotProps={{ paper: { sx: { boxSizing: "border-box", width: drawerWidth } } }}
      >
        <SidebarContent />
      </Drawer>
      <Drawer
        open
        sx={{
          display: { xs: "none", md: "block" },
          flexShrink: 0,
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
          },
        }}
        variant="permanent"
      >
        <SidebarContent />
      </Drawer>
    </>
  );
}
