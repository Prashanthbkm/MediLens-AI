import { Box, Breadcrumbs, Link as MuiLink, Stack, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { tokens } from "/theme";

export default function PageHeader({
  breadcrumbs = [],
  title,
  subtitle,
  action,
  sx,
}) {
  return (
    <Box sx={{ mb: 3, ...sx }}>
      {breadcrumbs.length > 0 && (
        <Breadcrumbs
          separator={<ChevronRight size={13} color={tokens.inkFaint} />}
          aria-label="breadcrumb"
          sx={{ mb: 1 }}
        >
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return isLast || !item.to ? (
              <Typography
                key={item.label}
                variant="caption"
                sx={{
                  fontWeight: isLast ? 600 : 500,
                  color: isLast ? tokens.tealDark : tokens.inkSoft,
                }}
              >
                {item.label}
              </Typography>
            ) : (
              <MuiLink
                key={item.label}
                component={RouterLink}
                to={item.to}
                underline="hover"
                variant="caption"
                sx={{ color: tokens.inkSoft, fontWeight: 500 }}
              >
                {item.label}
              </MuiLink>
            );
          })}
        </Breadcrumbs>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        useFlexGap
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          width: "100%",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily: tokens.fontDisplay,
              fontWeight: 600,
              color: tokens.navyDeep,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: tokens.inkMuted, mt: 0.4, maxWidth: 680 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {action && (
          <Box className="no-print" sx={{ flexShrink: 0 }}>
            {action}
          </Box>
        )}
      </Stack>
    </Box>
  );
}
