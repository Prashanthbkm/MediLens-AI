import { Box, Typography, Chip, Divider, Stack, Button } from "@mui/material";
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  Info,
} from "lucide-react";

import Surface from "../common/Surface";
import ConfidenceIndicator from "./ConfidenceIndicator";
import { tokens } from "/theme";

export default function ReviewResultCard({ result = {}, onReview, onExplain }) {
  const {
    testName = "Unknown Test",
    numericValue,
    textValue,
    unit = "",
    referenceRange = "Not available",
    resultFlag = "",
    confidence,
    manuallyReviewed,
  } = result;

  const flag = String(resultFlag || "").toUpperCase();

  const isCritical = flag.includes("CRITICAL");
  const isAbnormal =
    isCritical ||
    flag.includes("HIGH") ||
    flag.includes("LOW") ||
    flag.includes("ABNORMAL");
  const isNormal = flag.includes("NORMAL");

  const statusColor = isCritical
    ? "error"
    : isAbnormal
      ? "warning"
      : isNormal
        ? "success"
        : "default";

  const StatusIcon = isCritical
    ? AlertCircle
    : isAbnormal
      ? AlertTriangle
      : isNormal
        ? CheckCircle2
        : HelpCircle;

  const criticalChipSx = isCritical
    ? {
        color: tokens.critical,
        borderColor: tokens.critical,
        backgroundColor: tokens.criticalTint,
        "& .MuiChip-icon": { color: tokens.critical },
      }
    : undefined;

  const displayValue =
    numericValue !== null && numericValue !== undefined
      ? `${numericValue} ${unit}`.trim()
      : textValue || "Not available";

  const valueColor = isCritical
    ? tokens.critical
    : isAbnormal
      ? tokens.abnormal
      : tokens.navy;

  return (
    <Surface
      padding={2.5}
      className="hover-lift"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 255,
        borderRadius: 3.5,
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{ justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            noWrap
            title={testName}
            sx={{ fontWeight: 700, color: tokens.navyDeep }}
          >
            {testName}
          </Typography>

          <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
            Medical test result
          </Typography>
        </Box>

        <Chip
          icon={<StatusIcon size={13} />}
          label={resultFlag || "Unclassified"}
          color={statusColor}
          size="small"
          variant="outlined"
          sx={{ flexShrink: 0, ...criticalChipSx }}
        />
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* Value */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
          Result value
        </Typography>

        <Typography
          variant="h5"
          className="tabular-nums"
          sx={{
            fontWeight: 700,
            color: valueColor,
            lineHeight: 1.2,
            mt: 0.5,
            wordBreak: "break-word",
          }}
        >
          {displayValue}
        </Typography>
      </Box>

      {/* Reference range */}
      <Box sx={{ mb: "auto" }}>
        <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
          Reference range
        </Typography>

        <Typography
          variant="body2"
          sx={{ fontWeight: 500, color: tokens.ink, mt: 0.5 }}
        >
          {referenceRange || "—"}
        </Typography>
      </Box>

      {/* Confidence */}
      {confidence !== undefined && confidence !== null && (
        <>
          <Divider sx={{ my: 2 }} />
          <ConfidenceIndicator confidence={confidence} />
        </>
      )}

      {/* Actions Footer */}
      <Divider sx={{ my: 2 }} />
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{ justifyContent: "space-between", alignItems: "center", width: "100%" }}
      >
        {/* LEFT SIDE: Reviewed Chip or Explain Button */}
        <Box>
          {manuallyReviewed ? (
            <Chip
              size="small"
              color="success"
              variant="outlined"
              label="Reviewed"
            />
          ) : (
            onExplain && (
              <Button
                size="small"
                variant="text"
                startIcon={<Info size={14} />}
                onClick={() => onExplain(result)}
                sx={{
                  color: tokens.tealDark,
                  bgcolor: tokens.tealTint,
                  "&:hover": {
                    bgcolor: "rgba(15,138,131,0.16)",
                  },
                }}
              >
                Explain
              </Button>
            )
          )}
        </Box>

        {/* RIGHT SIDE: Review Button */}
        {onReview && (
          <Button
            size="small"
            variant="outlined"
            onClick={() => onReview(result)}
            sx={{
              borderColor: tokens.border,
              color: tokens.navy,
              "&:hover": {
                borderColor: tokens.teal,
                color: tokens.tealDark,
                bgcolor: "transparent",
              },
            }}
          >
            Review
          </Button>
        )}
      </Stack>
    </Surface>
  );
}