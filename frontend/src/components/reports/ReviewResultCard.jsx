import { Box, Typography, Chip, Divider, Stack, Button, Tooltip } from "@mui/material";
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  Info,
  PencilLine,
  FileSearch,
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
    originalNumericValue,
    originalTextValue,
    originalUnit,
    originalReferenceRange,
  } = result;

  const flag = String(resultFlag || "").toUpperCase();

  const isCritical = flag.includes("CRITICAL");
  const isBorderline = flag.includes("BORDERLINE");
  const isAbnormal =
    isCritical ||
    flag.includes("HIGH") ||
    flag.includes("LOW") ||
    flag.includes("ABNORMAL");
  const isNormal = flag.includes("NORMAL");

  const statusColor = isCritical
    ? "error"
    : isBorderline || isAbnormal
      ? "warning"
      : isNormal
        ? "success"
        : "default";

  const StatusIcon = isCritical
    ? AlertCircle
    : isBorderline || isAbnormal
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

  const originalDisplay =
    originalNumericValue !== null && originalNumericValue !== undefined
      ? `${originalNumericValue} ${originalUnit || unit || ""}`.trim()
      : originalTextValue || "";

  const valueChanged =
    Boolean(manuallyReviewed) &&
    Boolean(originalDisplay) &&
    originalDisplay !== displayValue;

  const rangeChanged =
    Boolean(manuallyReviewed) &&
    Boolean(originalReferenceRange) &&
    originalReferenceRange !== referenceRange;

  const valueColor = isCritical
    ? tokens.critical
    : isAbnormal
      ? tokens.abnormal
      : isBorderline
        ? tokens.borderline
        : tokens.navyDeep;

  return (
    <Surface
      padding={2.5}
      className="hover-lift"
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 270,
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

          {/* Origin chip distinguishing extracted fact vs user-corrected value (Blueprint §13) */}
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ alignItems: "center", mt: 0.4 }}>
            {manuallyReviewed ? (
              <Tooltip
                title={
                  valueChanged
                    ? `Original extracted value: ${originalDisplay}`
                    : "Verified by user review"
                }
              >
                <Chip
                  size="small"
                  icon={<PencilLine size={11} />}
                  label="User-reviewed"
                  sx={{
                    height: 19,
                    fontSize: "0.66rem",
                    bgcolor: tokens.normalTint,
                    color: tokens.normal,
                    "& .MuiChip-icon": { color: tokens.normal, ml: 0.6 },
                  }}
                />
              </Tooltip>
            ) : (
              <Chip
                size="small"
                icon={<FileSearch size={11} />}
                label="Extracted"
                sx={{
                  height: 19,
                  fontSize: "0.66rem",
                  bgcolor: tokens.bg,
                  color: tokens.inkSoft,
                  "& .MuiChip-icon": { color: tokens.inkSoft, ml: 0.6 },
                }}
              />
            )}
          </Stack>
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
      <Box sx={{ mb: 1.75 }}>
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

        {valueChanged && (
          <Typography
            variant="caption"
            sx={{ color: tokens.inkSoft, display: "block", mt: 0.4 }}
          >
            Original:{" "}
            <Box component="span" sx={{ textDecoration: "line-through" }}>
              {originalDisplay}
            </Box>
          </Typography>
        )}
      </Box>

      {/* Reference range */}
      <Box sx={{ mb: "auto" }}>
        <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
          Reference range
        </Typography>

        <Typography
          variant="body2"
          sx={{ fontWeight: 500, color: tokens.ink, mt: 0.35 }}
        >
          {referenceRange || "Not provided"}
        </Typography>

        {rangeChanged && (
          <Typography variant="caption" sx={{ color: tokens.inkSoft, display: "block", mt: 0.25 }}>
            Original range: {originalReferenceRange}
          </Typography>
        )}
      </Box>

      {/* Confidence */}
      {confidence !== undefined && confidence !== null && (
        <>
          <Divider sx={{ my: 2 }} />
          <ConfidenceIndicator confidence={confidence} />
        </>
      )}

      {/* Actions Footer — keep Explain available even after manual review */}
      <Divider sx={{ my: 2 }} />
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        className="no-print"
        sx={{ justifyContent: "space-between", alignItems: "center", width: "100%" }}
      >
        <Box>
          {onExplain && (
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
          )}
        </Box>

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
            {manuallyReviewed ? "Edit" : "Review"}
          </Button>
        )}
      </Stack>
    </Surface>
  );
}
