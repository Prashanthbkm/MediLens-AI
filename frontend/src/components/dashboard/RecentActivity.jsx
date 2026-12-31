import {
  Box,
  Typography,
  Stack,
  Chip,
  Button,
  Paper,
} from "@mui/material";
import {
  FileText,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Activity,
} from "lucide-react";

import Surface, { SectionHeader } from "../common/Surface";
import { tokens } from "/theme";

const formatDate = (date) => {
  if (!date) return "Date unavailable";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusData = (status) => {
  const val = String(status || "").toUpperCase();
  if (val.includes("FAIL") || val.includes("ERROR")) {
    return { color: tokens.abnormal, tint: tokens.abnormalTint, icon: AlertCircle, label: "Failed" };
  }
  if (val.includes("COMPLETE") || val.includes("SUCCESS") || val.includes("PROCESSED") || val.includes("EXTRACT")) {
    return { color: tokens.normal, tint: tokens.normalTint, icon: CheckCircle2, label: "Processed" };
  }
  if (val.includes("PROCESS")) {
    return { color: tokens.info, tint: tokens.infoTint, icon: Activity, label: "Processing" };
  }
  return { color: tokens.borderline, tint: tokens.borderlineTint, icon: Clock, label: "Pending" };
};

const RecentActivity = ({ reports = [], onViewAll, onReportClick }) => {
  const recentReports = [...reports]
    .sort((a, b) => new Date(b.uploadedAt || 0) - new Date(a.uploadedAt || 0))
    .slice(0, 5);

  return (
    <Surface padding={3}>
      <SectionHeader
        title="Recent activity"
        subtitle="A timeline of your latest medical report uploads."
        action={
          <Button
            size="small"
            endIcon={<ArrowRight size={15} />}
            onClick={onViewAll}
            sx={{
              fontWeight: 600,
              color: tokens.navy,
              "&:hover": { color: tokens.teal, bgcolor: tokens.tealTint },
            }}
          >
            View all reports
          </Button>
        }
      />

      {recentReports.length === 0 ? (
        <Box sx={{ py: 5, textAlign: "center", color: tokens.inkSoft }}>
          <FileText size={38} style={{ opacity: 0.35, marginBottom: 8 }} />
          <Typography sx={{ fontWeight: 600, color: tokens.inkMuted }}>
            No recent activity
          </Typography>
          <Typography variant="body2">
            Upload your first report to see your timeline here.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ position: "relative", mt: 2, ml: { xs: 0.5, sm: 1.5 }, mr: 0.5 }}>
          <Box
            sx={{
              position: "absolute",
              top: 12,
              bottom: 20,
              left: 15,
              width: 2,
              bgcolor: tokens.borderSubtle,
              zIndex: 0,
            }}
          />

          <Stack spacing={2}>
            {recentReports.map((report, idx) => {
              const status = getStatusData(report.processingStatus);
              const StatusIcon = status.icon;

              return (
                <Box
                  key={report.id}
                  className="stagger-item"
                  style={{ "--i": idx }}
                  sx={{ position: "relative", zIndex: 1, display: "flex", gap: 2 }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      flexShrink: 0,
                      borderRadius: "50%",
                      bgcolor: status.tint,
                      color: status.color,
                      display: "grid",
                      placeItems: "center",
                      border: `2px solid ${tokens.surface}`,
                      boxShadow: `0 0 0 1px ${tokens.border}`,
                      mt: 0.75,
                    }}
                  >
                    <StatusIcon size={15} />
                  </Box>

                  <Paper
                    variant="outlined"
                    onClick={() => onReportClick?.(report)}
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      p: 2,
                      borderRadius: 3,
                      borderColor: tokens.borderSubtle,
                      cursor: onReportClick ? "pointer" : "default",
                      transition: `all ${tokens.motionFast}ms ${tokens.easeLuxury}`,
                      "&:hover": onReportClick
                        ? {
                            borderColor: "rgba(15,138,131,0.34)",
                            bgcolor: "#FAFCFD",
                            transform: "translateX(4px)",
                            boxShadow: tokens.shadowXs,
                          }
                        : {},
                    }}
                  >
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1}
                      useFlexGap
                      sx={{
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                        width: "100%",
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          noWrap
                          title={report.originalFilename}
                          sx={{ fontWeight: 600, color: tokens.navy }}
                        >
                          {report.originalFilename || "Untitled report"}
                        </Typography>

                        <Stack direction="row" spacing={0.75} useFlexGap sx={{ alignItems: "center", mt: 0.4 }}>
                          <Clock size={12} color={tokens.inkSoft} />
                          <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
                            {formatDate(report.uploadedAt)}
                          </Typography>
                        </Stack>
                      </Box>

                      <Chip
                        size="small"
                        label={status.label}
                        sx={{
                          bgcolor: status.tint,
                          color: status.color,
                          fontWeight: 600,
                          border: "none",
                          flexShrink: 0,
                        }}
                      />
                    </Stack>
                  </Paper>
                </Box>
              );
            })}
          </Stack>
        </Box>
      )}
    </Surface>
  );
};

export default RecentActivity;
