import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { Tooltip, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth-provider";

interface UserMenuProps {
  iconOnly?: boolean;
}

export function UserMenu({ iconOnly = false }: UserMenuProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  if (iconOnly) {
    return (
      <Tooltip title="Dang xuat">
        <span>
          <Button aria-label="Dang xuat" size="icon" variant="ghost" onClick={handleLogout}>
            <LogoutRoundedIcon fontSize="small" />
          </Button>
        </span>
      </Tooltip>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Typography
        color="text.secondary"
        noWrap
        sx={{ display: { xs: "none", sm: "block" }, maxWidth: 192 }}
        variant="body2"
      >
        {user?.get("email") || user?.getUsername()}
      </Typography>
      <Button variant="outline" size="sm" onClick={handleLogout}>
        <LogoutRoundedIcon fontSize="small" />
        Dang xuat
      </Button>
    </div>
  );
}
