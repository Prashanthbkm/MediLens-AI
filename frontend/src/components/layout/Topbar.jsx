import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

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
  Chip,
} from "@mui/material";

import { Menu as MenuIcon, LogOut, Search, Settings, ShieldCheck } from "lucide-react";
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

function getWorkspaceLabel(pathname) {
  if (pathname.startsWith("/upload")) return "Upload Report";
  if (pathname.startsWith("/processing") || pathname.includes("/processing")) return "Processing";
  if (pathname.includes("/review")) return "Extraction Review";
  if (pathname.startsWith("/chat") || pathname.includes("/chat")) return "AI Assistant";
  if (pathname.startsWith("/reports/")) return "Report Analysis";
  if (pathname.startsWith("/reports")) return "My Reports";
  if (pathname.startsWith("/trends")) return "Health Trends";
  if (pathname.startsWith("/settings")) return "Settings & Privacy";
  return "Dashboard";
}

export default function Topbar({
  user,
  showMenuButton,
  onMenuClick,
  onOpenPalette,
  onLogout,
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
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
      className="no-print"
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
          gap: { xs: 1, sm: 2 },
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

        {/* Contextual Workspace Breadcrumb */}
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", minWidth: 0, flexShrink: 1 }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: tokens.teal,
              display: { xs: "none", sm: "block" },
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            noWrap
            sx={{
              color: tokens.inkSoft,
              fontWeight: 500,
              display: { xs: "none", md: "inline" },
            }}
          >
            MediLens /
          </Typography>
          <Typography
            variant="body2"
            noWrap
            sx={{
              color: tokens.navyDeep,
              fontWeight: 600,
              letterSpacing: "-0.005em",
            }}
          >
            {getWorkspaceLabel(pathname)}
          </Typography>
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        {/* Command Palette Trigger */}
        <Box
          component="button"
          type="button"
          onClick={onOpenPalette}
          aria-label="Open quick jump command palette"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.25,
            px: { xs: 1.25, sm: 1.75 },
            py: 0.75,
            borderRadius: 2.5,
            border: `1px solid ${tokens.border}`,
            bgcolor: "#F7FAFC",
            color: tokens.inkSoft,
            cursor: "pointer",
            fontFamily: tokens.fontBody,
            fontSize: "0.8125rem",
            minWidth: { xs: "auto", sm: 185, lg: 225 },
            justifyContent: "space-between",
            transition: `all ${tokens.motionFast}ms ${tokens.easeLuxury}`,
            "&:hover": {
              borderColor: tokens.teal,
              bgcolor: tokens.surface,
              color: tokens.navy,
              boxShadow: tokens.shadowXs,
            },
          }}
        >
          <Stack direction="row" spacing={0.9} useFlexGap sx={{ alignItems: "center" }}>
            <Search size={14} />
            <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
              Quick jump…
            </Box>
          </Stack>
          <Box
            component="kbd"
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              px: 0.7,
              py: 0.15,
              borderRadius: 1,
              border: `1px solid ${tokens.border}`,
              bgcolor: tokens.surface,
              color: tokens.inkSoft,
              fontFamily: tokens.fontMono,
              fontSize: "0.66rem",
              fontWeight: 500,
            }}
          >
            Ctrl K
          </Box>
        </Box>

        {/* Subtle safety context badge (desktop wide) */}
        <Chip
          size="small"
          icon={<ShieldCheck size={13} color={tokens.tealDark} />}
          label="Educational"
          sx={{
            display: { xs: "none", lg: "inline-flex" },
            bgcolor: tokens.tealTint,
            color: tokens.tealDark,
            border: "1px solid rgba(15,138,131,0.16)",
            fontSize: "0.7rem",
            height: 26,
          }}
        />

        <Divider orientation="vertical" flexItem sx={{ my: 2, display: { xs: "none", sm: "block" } }} />

        {/* Account identity */}
        <Box
          sx={{
            textAlign: "right",
            display: { xs: "none", sm: "block" },
          }}
        >
          <Typography
            variant="body2"
            noWrap
            sx={{
              fontWeight: 600,
              color: tokens.navy,
              lineHeight: 1.25,
              maxWidth: 160,
            }}
          >
            {user?.fullName || "Account"}
          </Typography>
          <Typography
            variant="caption"
            noWrap
            sx={{ color: tokens.inkSoft, display: "block", maxWidth: 160 }}
          >
            {user?.email || "Personal Account"}
          </Typography>
        </Box>

        <Tooltip title="Account menu">
          <IconButton
            onClick={(event) => setAnchorEl(event.currentTarget)}
            aria-label="Open account menu"
            sx={{ p: 0.35 }}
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
                minWidth: 230,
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
              Settings & Privacy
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
