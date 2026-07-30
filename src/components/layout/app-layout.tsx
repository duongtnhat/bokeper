import { Box, Stack } from "@mui/material";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <AppSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, overflow: "auto" }}>
        <Stack spacing={2} sx={{ alignItems: "center", mx: { xs: 2, sm: 3 }, pb: 5 }}>
          <AppHeader onMenuClick={() => setMobileOpen(true)} />
          <Box sx={{ width: "100%", maxWidth: 1700 }}>
            <Outlet />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
