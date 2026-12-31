import { NavLink } from "react-router-dom";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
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
} from "lucide-react";

import BrandMark from "../common/BrandMark";
import { tokens } from "/theme";

export const DRAWER_WIDTH = tokens.sidebarWidth;

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Upload Report", path: "/upload", icon: UploadCloud },
  { label: "Processing", path: "/processing", icon: Clock },
  { label: "My Reports", path: "/reports", icon: FileText },
  { label: "Ask AI", path: "/chat", icon: Bot },
  { label: "Trends", path: "/trends", icon: TrendingUp },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ isDesktop, open, onClose }) {
  return (
    <Drawer
      variant={isDesktop ? "permanent" : "temporary"}
      open={isDesktop || open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: isDesktop ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          border: "none",
          background: `linear-gradient(180deg, ${tokens.navyDeep} 0%, ${tokens.navy} 65%, #0D2D42 100%)`,
          color: "#FFFFFF",
          backgroundImage: `radial-gradient(circle at 12% 4%, rgba(20,163,155,0.18), transparent 45%), linear-gradient(180deg, ${tokens.navyDeep} 0%, ${tokens.navy} 100%)`,
          borderRight: "1px solid rgba(255,255,255,0.06)",
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Brand */}
        <Box sx={{ px: 2.5, py: 2.5 }}>
          <BrandMark to="/dashboard" inverted subtitle="Healthcare Intelligence" compact />
        </Box>

        <Box className="gold-rule" sx={{ mx: 2.5, opacity: 0.45 }} />

        {/* Section label */}
        <Box sx={{ px: 2.5, pt: 3, pb: 0.5 }}>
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

        {/* Navigation */}
        <List sx={{ px: 1.5, pt: 0.5 }}>
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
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
                onClick={onClose}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.5,
                  minHeight: 44,
                  px: 1.5,
                  color: "rgba(255,255,255,0.7)",
                  transition: `background-color ${tokens.motionFast}ms ease, color ${tokens.motionFast}ms ease, transform ${tokens.motionFast}ms ${tokens.easeLuxury}`,

                  "&.active": {
                    background: "linear-gradient(90deg, rgba(20,163,155,0.22) 0%, rgba(20,163,155,0.06) 100%)",
                    color: "#FFFFFF",
                    boxShadow: `inset 3px 0 0 ${tokens.tealBright}`,
                    "& .MuiListItemIcon-root": { color: tokens.tealBright },
                    "& .MuiTypography-root": { fontWeight: 600 },
                  },

                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.06)",
                    color: "#FFFFFF",
                    transform: "translateX(2px)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    minWidth: 36,
                    transition: `color ${tokens.motionFast}ms ease`,
                  }}
                >
                  <Icon size={18} />
                </ListItemIcon>

                <ListItemText
                  primary={
                    <Typography sx={{ fontSize: 13.75, fontWeight: 500 }}>
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            );
          })}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        {/* Refined info card */}
        <Box
          sx={{
            mx: 2,
            mb: 2,
            p: 2.25,
            borderRadius: 3,
            background: "linear-gradient(155deg, rgba(20,163,155,0.12) 0%, rgba(255,255,255,0.04) 100%)",
            border: "1px solid rgba(184,150,90,0.2)",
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

          <Typography
            sx={{ mt: 1.25, color: "#FFFFFF", fontWeight: 600 }}
            variant="body2"
          >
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

        <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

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
      </Box>
    </Drawer>
  );
}
