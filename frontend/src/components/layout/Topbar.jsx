import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Divider,
  ListItemIcon,
  Tooltip,
  Stack,
} from "@mui/material";

import { Menu as MenuIcon, LogOut, Settings } from "lucide-react";
import { tokens } from "/theme";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U"
  );
}

export default function Topbar({
  user,
  showMenuButton,
  onMenuClick,
  onLogout,
}) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    onLogout();
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255,255,255,0.88)",
        backdropFilter: "saturate(180%) blur(12px)",
        color: tokens.ink,
        borderBottom: `1px solid ${tokens.borderSubtle}`,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "68px !important",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {showMenuButton && (
          <IconButton
            edge="start"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            sx={{ color: tokens.navy }}
          >
            <MenuIcon size={22} />
          </IconButton>
        )}

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexGrow: 1, alignItems: "center" }}>
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: tokens.teal,
              display: { xs: "none", sm: "block" },
            }}
          />
          <Typography
            variant="body2"
            sx={{ color: tokens.inkMuted, fontWeight: 500, letterSpacing: "0.01em" }}
          >
            MediLens Workspace
          </Typography>
        </Stack>

        <Box
          sx={{
            textAlign: "right",
            display: { xs: "none", sm: "block" },
            mr: 0.5,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: tokens.navy,
              lineHeight: 1.25,
            }}
          >
            {user?.fullName || "Account"}
          </Typography>
          <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
            {user?.email || "Personal Account"}
          </Typography>
        </Box>

        <Tooltip title="Account menu">
          <IconButton
            onClick={(event) => setAnchorEl(event.currentTarget)}
            aria-label="Open account menu"
            sx={{ p: 0.4 }}
          >
            <Avatar
              sx={{
                width: 38,
                height: 38,
                background: `linear-gradient(135deg, ${tokens.tealBright}, ${tokens.tealDark})`,
                color: "#FFFFFF",
                fontSize: 13.5,
                fontWeight: 700,
                boxShadow: "0 4px 12px rgba(15,138,131,0.28)",
              }}
            >
              {getInitials(user?.fullName)}
            </Avatar>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              sx: {
                mt: 1,
                minWidth: 224,
                borderRadius: 3,
                border: `1px solid ${tokens.border}`,
                boxShadow: tokens.shadowMd,
              },
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.25 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: tokens.navy }}>
              {user?.fullName || "Account"}
            </Typography>
            <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
              {user?.email || ""}
            </Typography>
          </Box>

          <Divider />

          <MenuItem
            onClick={() => {
              handleMenuClose();
              navigate("/settings");
            }}
            sx={{ py: 1, gap: 1.25 }}
          >
            <ListItemIcon sx={{ minWidth: 0, color: tokens.inkMuted }}>
              <Settings size={16} />
            </ListItemIcon>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              Settings
            </Typography>
          </MenuItem>

          <MenuItem onClick={handleLogout} sx={{ py: 1, gap: 1.25, color: tokens.abnormal }}>
            <ListItemIcon sx={{ minWidth: 0, color: tokens.abnormal }}>
              <LogOut size={16} />
            </ListItemIcon>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              Log out
            </Typography>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
