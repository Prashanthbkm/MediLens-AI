import { NavLink } from "react-router-dom";

import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
  Divider,
} from "@mui/material";

import {
  LayoutDashboard,
  UploadCloud,
  FileText,
  TrendingUp,
  Settings,
  HeartPulse,
  Bot,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import BrandMark from "../common/BrandMark";
import { tokens } from "/theme";

const EXPANDED_WIDTH = tokens.sidebarWidth;
const COLLAPSED_WIDTH = 82;

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Upload Report", path: "/upload", icon: UploadCloud },
  { label: "Processing", path: "/processing", icon: Clock },
  { label: "My Reports", path: "/reports", icon: FileText },
  { label: "Ask AI", path: "/chat", icon: Bot },
  { label: "Trends", path: "/trends", icon: TrendingUp },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({
  isDesktop,
  open,
  onClose,
  collapsed = false,
  onToggleCollapse,
}) {
  const isSlim = isDesktop && collapsed;
  const width = isDesktop ? (isSlim ? COLLAPSED_WIDTH : EXPANDED_WIDTH) : EXPANDED_WIDTH;

  return (
    <Drawer
      variant={isDesktop ? "permanent" : "temporary"}
      open={isDesktop || open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: isDesktop ? width : 0,
        flexShrink: 0,
        transition: `width ${tokens.motionBase}ms ${tokens.easeLuxury}`,
        "& .MuiDrawer-paper": {
          width,
          boxSizing: "border-box",
          overflowX: "hidden",
          border: "none",
          color: "#FFFFFF",
          backgroundImage: `radial-gradient(circle at 12% 4%, rgba(20,163,155,0.18), transparent 45%), linear-gradient(180deg, ${tokens.navyDeep} 0%, ${tokens.navy} 100%)`,
          borderRight: "1px solid rgba(255,255,255,0.06)",
          transition: `width ${tokens.motionBase}ms ${tokens.easeLuxury}`,
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Brand + desktop collapse control */}
        <Box
          sx={{
            px: isSlim ? 0 : 2.25,
            py: 2.25,
            display: "flex",
            alignItems: "center",
            justifyContent: isSlim ? "center" : "space-between",
            gap: 1,
          }}
        >
          {isSlim ? (
            <Tooltip title="MediLens AI — Expand sidebar" placement="right">
              <IconButton
                onClick={onToggleCollapse}
                aria-label="Expand sidebar"
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2.5,
                  background: `linear-gradient(135deg, ${tokens.tealBright} 0%, ${tokens.teal} 55%, ${tokens.navyDeep} 100%)`,
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "0 6px 18px rgba(15,138,131,0.35)",
                  "&:hover": { opacity: 0.92 },
                }}
              >
                <HeartPulse size={21} strokeWidth={2.2} />
              </IconButton>
            </Tooltip>
          ) : (
            <>
              <BrandMark to="/dashboard" inverted subtitle="Healthcare Intelligence" compact />
              {isDesktop && (
                <Tooltip title="Collapse sidebar" placement="right">
                  <IconButton
                    onClick={onToggleCollapse}
                    size="small"
                    aria-label="Collapse sidebar"
                    sx={{
                      color: "rgba(255,255,255,0.5)",
                      "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255,255,255,0.08)" },
                    }}
                  >
                    <PanelLeftClose size={17} />
                  </IconButton>
                </Tooltip>
              )}
            </>
          )}
        </Box>

        <Box className="gold-rule" sx={{ mx: isSlim ? 2 : 2.5, opacity: 0.45 }} />

        {/* Section label */}
        {!isSlim && (
          <Box sx={{ px: 2.5, pt: 2.75, pb: 0.5 }}>
            <Typography
              variant="overline"
              sx={{
                color: "rgba(255,255,255,0.42)",
                px: 1,
                letterSpacing: "0.14em",
                fontSize: 10.5,
              }}
            >
              Workspace
            </Typography>
          </Box>
        )}

        {/* Navigation */}
        <List sx={{ px: isSlim ? 1.25 : 1.5, pt: isSlim ? 2 : 0.5 }}>
          {navItems.map((item) => {
            const Icon = item.icon;

            const btn = (
              <ListItemButton
                key={item.path}
                component={NavLink}
                to={item.path}
                end={
                  item.path === "/dashboard" ||
                  item.path === "/reports" ||
                  item.path === "/chat" ||
                  item.path === "/processing"
                }
                onClick={!isDesktop ? onClose : undefined}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.5,
                  minHeight: 44,
                  px: isSlim ? 0 : 1.5,
                  justifyContent: isSlim ? "center" : "flex-start",
                  color: "rgba(255,255,255,0.72)",
                  transition: `background-color ${tokens.motionFast}ms ease, color ${tokens.motionFast}ms ease, transform ${tokens.motionFast}ms ${tokens.easeLuxury}`,

                  "&.active": {
                    background:
                      "linear-gradient(90deg, rgba(20,163,155,0.24) 0%, rgba(20,163,155,0.06) 100%)",
                    color: "#FFFFFF",
                    boxShadow: isSlim
                      ? `inset 0 0 0 1px rgba(20,163,155,0.45)`
                      : `inset 3px 0 0 ${tokens.tealBright}`,
                    "& .MuiListItemIcon-root": { color: tokens.tealBright },
                    "& .MuiTypography-root": { fontWeight: 600 },
                  },

                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.07)",
                    color: "#FFFFFF",
                    transform: isSlim ? "none" : "translateX(2px)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    minWidth: isSlim ? 0 : 36,
                    justifyContent: "center",
                    transition: `color ${tokens.motionFast}ms ease`,
                  }}
                >
                  <Icon size={18} />
                </ListItemIcon>

                {!isSlim && (
                  <ListItemText
                    primary={
                      <Typography sx={{ fontSize: 13.75, fontWeight: 500 }} noWrap>
                        {item.label}
                      </Typography>
                    }
                  />
                )}
              </ListItemButton>
            );

            return isSlim ? (
              <Tooltip key={item.path} title={item.label} placement="right">
                {btn}
              </Tooltip>
            ) : (
              btn
            );
          })}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        {/* Expand button when slim */}
        {isSlim && (
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
            <Tooltip title="Expand sidebar" placement="right">
              <IconButton
                onClick={onToggleCollapse}
                size="small"
                aria-label="Expand sidebar"
                sx={{
                  color: "rgba(255,255,255,0.6)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  "&:hover": { color: "#FFFFFF", bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                <PanelLeftOpen size={16} />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {/* Refined info card (expanded only) */}
        {!isSlim && (
          <Box
            sx={{
              mx: 2,
              mb: 2,
              p: 2.25,
              borderRadius: 3,
              background:
                "linear-gradient(155deg, rgba(20,163,155,0.13) 0%, rgba(255,255,255,0.04) 100%)",
              border: "1px solid rgba(184,150,90,0.22)",
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 2,
                bgcolor: "rgba(20,163,155,0.18)",
                color: tokens.tealBright,
                display: "grid",
                placeItems: "center",
              }}
            >
              <HeartPulse size={17} />
            </Box>

            <Typography sx={{ mt: 1.25, color: "#FFFFFF", fontWeight: 600 }} variant="body2">
              Your health, simplified
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 0.5,
                color: "rgba(255,255,255,0.62)",
                lineHeight: 1.55,
              }}
            >
              Educational insights grounded in your uploaded lab reports.
            </Typography>
          </Box>
        )}

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

        {!isSlim && (
          <Box sx={{ px: 2.5, py: 2 }}>
            <Typography
              variant="caption"
              sx={{
                color: "rgba(255,255,255,0.46)",
                lineHeight: 1.6,
                fontSize: 11,
              }}
            >
              Educational use only. Not a substitute for professional medical advice.
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
