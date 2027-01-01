import { useState } from "react";
import { Box, Chip, Divider, Grid, Stack, Typography } from "@mui/material";
import {
  CheckCircle2,
  Cpu,
  Database,
  FileSearch,
  LockKeyhole,
  ScanText,
  Scale,
  TrendingUp,
} from "lucide-react";
import { tokens } from "/theme";

const STAGES = [
  {
    id: "intake",
    step: "01",
    title: "Consent & File Validation",
    layer: "Frontend + Spring Boot",
    icon: LockKeyhole,
    summary:
      "Uploads require explicit user consent before processing. Files are validated by type, size, and ownership strictly against the authenticated JWT principal.",
    guarantees: [
      "PDF validation (size limit & empty-file check)",
      "User-scoped storage isolation",
      "JWT & Google OAuth 2.0 authorization",
    ],
    boundary: "React never stores secrets or calls LLM providers directly.",
  },
  {
    id: "ocr",
    step: "02",
    title: "PDFBox & OCR Extraction",
    layer: "Document Pipeline",
    icon: ScanText,
    summary:
      "Digital PDFs are parsed directly with Apache PDFBox. When text is absent or scanned, Tesseract OCR extracts readable content while tracking stage status.",
    guarantees: [
      "Per-stage status tracking (Text / OCR / Structured)",
      "Raw source text preserved for verification",
      "Skipped automatically when OCR isn't needed",
    ],
    boundary: "Original PDF bytes remain untouched alongside extracted text.",
  },
  {
    id: "extract",
    step: "03",
    title: "Structured Parameter Extraction",
    layer: "Backend Service",
    icon: FileSearch,
    summary:
      "Transforms raw laboratory text into structured test records containing test name, numeric or text value, unit, and the report's own reference interval.",
    guarantees: [
      "Separates numeric vs. qualitative text values",
      "Preserves original extracted fields",
      "Human review & correction workflow included",
    ],
    boundary: "Manual edits mark rows as reviewed without erasing originals.",
  },
  {
    id: "rules",
    step: "04",
    title: "Deterministic Range Engine",
    layer: "Java Rule Logic",
    icon: Scale,
    summary:
      "Status flags (Normal, Borderline, Abnormal, Critical, Unclassified) are computed by deterministic backend logic—never guessed by an LLM.",
    guarantees: [
      "Compares against the report's printed interval",
      "Missing ranges remain visibly unclassified",
      "Accessible icon + label badges (color + text)",
    ],
    boundary: "Zero disease diagnoses or severity inferences from flags.",
  },
  {
    id: "rag",
    step: "05",
    title: "RAG Context & AI Explanations",
    layer: "FastAPI + pgvector + Groq",
    icon: Cpu,
    summary:
      "Report text is chunked, embedded with FastEmbed, and indexed in PostgreSQL pgvector so follow-up questions retrieve grounded report context with citations.",
    guarantees: [
      "Similarity-ranked supporting context snippets",
      "Plain-language educational explanations",
      "Persistent disclaimers on every AI response",
    ],
    boundary: "AI output is treated strictly as educational information.",
  },
  {
    id: "trends",
    step: "06",
    title: "History, Trends & Export",
    layer: "PostgreSQL + Recharts",
    icon: TrendingUp,
    summary:
      "Historical reports are organized with filters, search, CSV/PDF export, printable summaries, and unit-safe longitudinal trend charts.",
    guarantees: [
      "Groups trends strictly by test name + unit",
      "Not-assessed points shown with open markers",
      "Clean print view & permanent report deletion",
    ],
    boundary: "Descriptive differences only — never clinical trend verdicts.",
  },
];

export default function PipelineExplorer() {
  const [selectedId, setSelectedId] = useState(STAGES[0].id);
  const active = STAGES.find((s) => s.id === selectedId) || STAGES[0];
  const ActiveIcon = active.icon;

  return (
    <Box
      sx={{
        borderRadius: 5,
        overflow: "hidden",
        border: "1px solid rgba(184, 150, 90, 0.24)",
        background: `linear-gradient(155deg, ${tokens.navyDeep} 0%, ${tokens.navy} 62%, #0D3542 100%)`,
        boxShadow: tokens.shadowLg,
        position: "relative",
      }}
    >
      {/* Subtle aura */}
      <Box
        sx={{
          position: "absolute",
          top: -90,
          right: -60,
          width: 340,
          height: 340,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(20,163,155,0.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Grid container sx={{ position: "relative", zIndex: 1 }}>
        {/* Left interactive stage rail */}
        <Grid
          size={{ xs: 12, md: 5 }}
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            borderRight: { md: "1px solid rgba(255,255,255,0.08)" },
            borderBottom: { xs: "1px solid rgba(255,255,255,0.08)", md: "none" },
          }}
        >
          <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", mb: 2 }}>
            <Database size={14} color={tokens.goldSoft} />
            <Typography
              variant="overline"
              sx={{ color: tokens.goldSoft, fontSize: "0.7rem", letterSpacing: "0.14em" }}
            >
              Interactive Architecture
            </Typography>
          </Stack>

          <Stack spacing={1}>
            {STAGES.map((stage) => {
              const Icon = stage.icon;
              const isSelected = stage.id === active.id;

              return (
                <Box
                  key={stage.id}
                  component="button"
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  aria-pressed={isSelected}
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: 2.5,
                    border: isSelected
                      ? "1px solid rgba(20,163,155,0.52)"
                      : "1px solid rgba(255,255,255,0.06)",
                    background: isSelected
                      ? "linear-gradient(90deg, rgba(20,163,155,0.22) 0%, rgba(20,163,155,0.06) 100%)"
                      : "rgba(255,255,255,0.02)",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: tokens.fontBody,
                    transition: `all ${tokens.motionFast}ms ${tokens.easeLuxury}`,
                    "&:hover": {
                      background: isSelected
                        ? "linear-gradient(90deg, rgba(20,163,155,0.26) 0%, rgba(20,163,155,0.08) 100%)"
                        : "rgba(255,255,255,0.06)",
                      transform: "translateX(3px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: isSelected ? tokens.teal : "rgba(255,255,255,0.07)",
                      color: isSelected ? "#FFFFFF" : "rgba(255,255,255,0.68)",
                      flexShrink: 0,
                      transition: `all ${tokens.motionFast}ms ease`,
                    }}
                  >
                    <Icon size={16} />
                  </Box>

                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Typography
                      noWrap
                      sx={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: isSelected ? "#FFFFFF" : "rgba(255,255,255,0.8)",
                      }}
                    >
                      {stage.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      noWrap
                      sx={{
                        color: isSelected ? "#7CE0D8" : "rgba(255,255,255,0.46)",
                        display: "block",
                      }}
                    >
                      {stage.layer}
                    </Typography>
                  </Box>

                  <Typography
                    className="tabular-nums"
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: isSelected ? tokens.goldSoft : "rgba(255,255,255,0.3)",
                      flexShrink: 0,
                    }}
                  >
                    {stage.step}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Grid>

        {/* Right detail panel */}
        <Grid
          size={{ xs: 12, md: 7 }}
          sx={{
            p: { xs: 3, sm: 4.5, md: 5 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Box key={active.id} className="panel-swap">
            <Stack
              direction="row"
              spacing={1.25}
              useFlexGap
              sx={{ alignItems: "center", flexWrap: "wrap", mb: 2.5 }}
            >
              <Chip
                size="small"
                label={`STAGE ${active.step} OF 06`}
                sx={{
                  bgcolor: "rgba(184,150,90,0.16)",
                  color: tokens.goldSoft,
                  border: "1px solid rgba(184,150,90,0.34)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.08em",
                }}
              />
              <Chip
                size="small"
                label={active.layer}
                sx={{
                  bgcolor: "rgba(20,163,155,0.16)",
                  color: "#7CE0D8",
                  border: "1px solid rgba(20,163,155,0.3)",
                  fontSize: "0.7rem",
                }}
              />
            </Stack>

            <Stack direction="row" spacing={1.75} useFlexGap sx={{ alignItems: "center", mb: 2 }}>
              <Box
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: 3,
                  bgcolor: "rgba(20,163,155,0.18)",
                  border: "1px solid rgba(20,163,155,0.35)",
                  color: tokens.tealBright,
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <ActiveIcon size={24} />
              </Box>

              <Typography
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontSize: { xs: 24, sm: 30 },
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: 1.15,
                }}
              >
                {active.title}
              </Typography>
            </Stack>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.78)",
                fontSize: { xs: 14.75, sm: 15.75 },
                lineHeight: 1.78,
                maxWidth: 560,
              }}
            >
              {active.summary}
            </Typography>

            <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.1)" }} />

            <Typography
              variant="overline"
              sx={{ color: "rgba(255,255,255,0.48)", letterSpacing: "0.12em", fontSize: "0.68rem" }}
            >
              Engineering guarantees
            </Typography>

            <Stack spacing={1.35} sx={{ mt: 1.5 }}>
              {active.guarantees.map((item) => (
                <Stack key={item} direction="row" spacing={1.25} useFlexGap sx={{ alignItems: "center" }}>
                  <CheckCircle2 size={16} color={tokens.tealBright} />
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.86)" }}>
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Box
              sx={{
                mt: 3.5,
                p: 2,
                borderRadius: 2.5,
                bgcolor: "rgba(255,255,255,0.05)",
                borderLeft: `3px solid ${tokens.goldSoft}`,
              }}
            >
              <Typography variant="caption" sx={{ color: tokens.goldSoft, fontWeight: 700, display: "block", mb: 0.35 }}>
                Architecture Boundary
              </Typography>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.78)" }}>
                {active.boundary}
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
