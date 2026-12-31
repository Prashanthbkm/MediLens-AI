import { Box, Stack, Typography } from "@mui/material";
import { HeartPulse } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "/theme";

export default function BrandMark({
  to = "/",
  inverted = false,
  subtitle = "Medical report intelligence",
  compact = false,
}) {
  const inner = (
    <Stack direction="row" spacing={1.25} useFlexGap sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: compact ? 38 : 42,
          height: compact ? 38 : 42,
          borderRadius: 2.5,
          background: `linear-gradient(135deg, ${tokens.tealBright} 0%, ${tokens.teal} 55%, ${tokens.navyDeep} 100%)`,
          color: "#FFFFFF",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          position: "relative",
          boxShadow: inverted
            ? "0 6px 18px rgba(15, 138, 131, 0.35), inset 0 1px 0 rgba(255,255,255,0.28)"
            : "0 8px 20px -4px rgba(15, 138, 131, 0.38), inset 0 1px 0 rgba(255,255,255,0.28)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <HeartPulse size={compact ? 20 : 22} strokeWidth={2.2} />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: compact ? 18 : 20,
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            color: inverted ? "#FFFFFF" : tokens.navy,
            whiteSpace: "nowrap",
          }}
        >
          MediLens{" "}
          <Box
            component="span"
            sx={{ color: inverted ? tokens.tealBright : tokens.teal }}
          >
            AI
          </Box>
        </Typography>
        {subtitle && (
          <Typography
            variant="caption"
            sx={{
              display: "block",
              fontWeight: 500,
              fontSize: "0.7rem",
              letterSpacing: "0.02em",
              color: inverted ? "rgba(255,255,255,0.62)" : tokens.inkSoft,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Stack>
  );

  if (!to) return inner;

  return (
    <Box
      component={RouterLink}
      to={to}
      aria-label="MediLens AI Home"
      sx={{
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 2,
        transition: `opacity ${tokens.motionFast}ms ease`,
        "&:hover": { opacity: 0.9 },
      }}
    >
      {inner}
    </Box>
  );
}
