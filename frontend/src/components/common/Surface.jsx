import { Card, CardContent, Box, Typography, Stack } from "@mui/material";
import { tokens } from "/theme";

export default function Surface({
  children,
  padding = 2.5,
  sx,
  contentSx,
  ...rest
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${tokens.border}`,
        borderRadius: 4,
        backgroundColor: tokens.surface,
        boxShadow: tokens.shadowXs,
        ...sx,
      }}
      {...rest}
    >
      <CardContent
        sx={{
          p: padding,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          "&:last-child": { pb: padding },
          ...contentSx,
        }}
      >
        {children}
      </CardContent>
    </Card>
  );
}

export function SectionHeader({ title, subtitle, action, sx }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      useFlexGap
      sx={{
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        mb: 2.25,
        width: "100%",
        ...sx,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: tokens.navy,
            letterSpacing: "-0.015em",
            lineHeight: 1.25,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.35, lineHeight: 1.5 }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
    </Stack>
  );
}
