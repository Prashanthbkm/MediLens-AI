import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Dialog,
  Divider,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  ArrowRight,
  Bot,
  Clock,
  FileText,
  LayoutDashboard,
  Printer,
  Search,
  Settings,
  TrendingUp,
  UploadCloud,
} from "lucide-react";
import { tokens } from "/theme";

const BASE_COMMANDS = [
  {
    id: "dashboard",
    label: "Dashboard",
    description: "Overview of reports, analytics, and status",
    group: "Navigate",
    icon: LayoutDashboard,
    path: "/dashboard",
    keywords: "home overview stats analytics kpi",
  },
  {
    id: "upload",
    label: "Upload Medical Report",
    description: "Upload a PDF laboratory report for extraction",
    group: "Actions",
    icon: UploadCloud,
    path: "/upload",
    keywords: "new pdf add scan ocr",
  },
  {
    id: "processing",
    label: "Processing Queue",
    description: "Monitor extraction and OCR jobs in progress",
    group: "Navigate",
    icon: Clock,
    path: "/processing",
    keywords: "jobs queue status ocr progress",
  },
  {
    id: "reports",
    label: "My Reports",
    description: "Browse, open, export, or delete uploaded reports",
    group: "Navigate",
    icon: FileText,
    path: "/reports",
    keywords: "history list files table delete",
  },
  {
    id: "chat",
    label: "Ask AI Assistant",
    description: "Open report-grounded RAG conversation",
    group: "Actions",
    icon: Bot,
    path: "/chat",
    keywords: "assistant rag questions chat explain",
  },
  {
    id: "trends",
    label: "Health Trends",
    description: "Compare matching lab values across reports",
    group: "Navigate",
    icon: TrendingUp,
    path: "/trends",
    keywords: "charts graphs history comparison",
  },
  {
    id: "settings",
    label: "Settings & Privacy",
    description: "Profile, language preference, and data controls",
    group: "Navigate",
    icon: Settings,
    path: "/settings",
    keywords: "profile privacy security language delete account",
  },
  {
    id: "print",
    label: "Print Current View",
    description: "Print a clean summary of the current page",
    group: "Actions",
    icon: Printer,
    action: "print",
    keywords: "export pdf paper summary",
  },
];

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BASE_COMMANDS;
    return BASE_COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.keywords.includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [open]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose?.();
  };

  const execute = (cmd) => {
    if (!cmd) return;
    handleClose();
    if (cmd.action === "print") {
      setTimeout(() => window.print(), 120);
      return;
    }
    if (cmd.path) navigate(cmd.path);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            mt: { xs: 4, sm: 0 },
            border: `1px solid ${tokens.border}`,
            boxShadow: tokens.shadowLg,
          },
        },
        backdrop: {
          sx: {
            backdropFilter: "blur(6px)",
            backgroundColor: "rgba(11, 31, 51, 0.34)",
          },
        },
      }}
    >
      <Box sx={{ p: 2, pb: 1.5 }}>
        <TextField
          inputRef={inputRef}
          fullWidth
          placeholder="Jump to a page or action…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          variant="standard"
          slotProps={{
            input: {
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={18} color={tokens.teal} />
                </InputAdornment>
              ),
              endAdornment: (
                <Box
                  component="kbd"
                  sx={{
                    px: 0.9,
                    py: 0.25,
                    borderRadius: 1.5,
                    border: `1px solid ${tokens.border}`,
                    bgcolor: tokens.bg,
                    color: tokens.inkSoft,
                    fontFamily: tokens.fontMono,
                    fontSize: "0.7rem",
                    flexShrink: 0,
                  }}
                >
                  ESC
                </Box>
              ),
              sx: { fontSize: "0.975rem", py: 0.5 },
            },
          }}
        />
      </Box>

      <Divider />

      <List sx={{ maxHeight: 360, overflowY: "auto", p: 1.25 }}>
        {filtered.length === 0 ? (
          <Box sx={{ py: 5, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: tokens.inkSoft }}>
              No matching pages or actions for &ldquo;{query}&rdquo;.
            </Typography>
          </Box>
        ) : (
          filtered.map((cmd, idx) => {
            const Icon = cmd.icon;
            const active = idx === activeIndex;
            return (
              <ListItemButton
                key={cmd.id}
                selected={active}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(cmd)}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.4,
                  py: 1.1,
                  px: 1.5,
                  transition: `all ${tokens.motionFast}ms ease`,
                  "&.Mui-selected": {
                    bgcolor: tokens.tealTint,
                    "&:hover": { bgcolor: tokens.tealTint },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 38 }}>
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: active ? tokens.teal : tokens.bg,
                      color: active ? "#FFFFFF" : tokens.inkMuted,
                      transition: `all ${tokens.motionFast}ms ease`,
                    }}
                  >
                    <Icon size={15} />
                  </Box>
                </ListItemIcon>

                <ListItemText
                  primary={
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: active ? tokens.navyDeep : tokens.ink,
                      }}
                    >
                      {cmd.label}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
                      {cmd.description}
                    </Typography>
                  }
                />

                {active && <ArrowRight size={15} color={tokens.tealDark} />}
              </ListItemButton>
            );
          })
        )}
      </List>

      <Divider />

      <Stack
        direction="row"
        spacing={2}
        useFlexGap
        sx={{
          px: 2,
          py: 1.25,
          bgcolor: "#F7FAFC",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack direction="row" spacing={1.5} useFlexGap sx={{ alignItems: "center" }}>
          <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
            <strong>↑↓</strong> Navigate
          </Typography>
          <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
            <strong>↵</strong> Open
          </Typography>
        </Stack>
        <Typography variant="caption" sx={{ color: tokens.gold, fontWeight: 600 }}>
          MediLens Quick Jump
        </Typography>
      </Stack>
    </Dialog>
  );
}
