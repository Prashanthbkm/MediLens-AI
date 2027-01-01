import { useEffect, useRef, useState } from "react";
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Grid,
  Chip,
  Divider,
} from "@mui/material";

import {
  Activity,
  ArrowRight,
  FileText,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  MessageCircle,
  UploadCloud,
  CheckCircle2,
  LockKeyhole,
  ChevronRight,
  ScanSearch,
  BookOpenCheck,
  Layers,
} from "lucide-react";

import { Link as RouterLink } from "react-router-dom";
import BrandMark from "../components/common/BrandMark";
import Surface from "../components/common/Surface";
import PipelineExplorer from "../components/landing/PipelineExplorer";
import LandingFaq from "../components/landing/LandingFaq";
import useScrollReveal from "../hooks/useScrollReveal";
import { wakeBackend } from "../services/config";
import { tokens } from "/theme";

/* ---------- content ---------- */

const capabilities = [
  { icon: ScanSearch, label: "PDF & OCR Extraction", detail: "Digital & scanned lab reports" },
  { icon: Layers, label: "Reference-Range Logic", detail: "Deterministic classification" },
  { icon: BookOpenCheck, label: "RAG Citations", detail: "Grounded in report context" },
  { icon: ShieldCheck, label: "Human Review First", detail: "Original values preserved" },
];

const features = [
  {
    icon: FileText,
    index: "01",
    title: "Smart report extraction",
    description:
      "Upload PDF laboratory reports and organize test names, numeric values, units, and reference intervals cleanly in one view.",
  },
  {
    icon: Sparkles,
    index: "02",
    title: "AI-powered explanations",
    description:
      "Translate dense clinical terminology into calm, plain-language educational explanations designed for genuine clarity.",
  },
  {
    icon: TrendingUp,
    index: "03",
    title: "Health trends",
    description:
      "Compare compatible test results with matching units across uploaded reports to explore changes over time.",
  },
  {
    icon: MessageCircle,
    index: "04",
    title: "Report-based AI chat",
    description:
      "Ask focused follow-up questions about any uploaded report using retrieval-augmented generation with supporting context.",
  },
  {
    icon: ShieldCheck,
    index: "05",
    title: "User-controlled review",
    description:
      "Verify and manually correct uncertain OCR fields while keeping original extracted values clearly distinguishable.",
  },
  {
    icon: LockKeyhole,
    index: "06",
    title: "Privacy-focused design",
    description:
      "JWT and Google OAuth 2.0 authentication keep every report strictly scoped to your personal account.",
  },
];

const steps = [
  {
    number: "01",
    icon: UploadCloud,
    title: "Upload your report",
    description: "Securely upload a digital or scanned PDF laboratory report to your private workspace.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Extract and review",
    description: "Inspect structured test parameters and refine any uncertain values with full audit clarity.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Understand results",
    description: "Read educational summaries, test explanations, and supporting source citations.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Track your history",
    description: "Organize every report and compare compatible measurements over time.",
  },
];

const sampleResults = [
  {
    name: "Hemoglobin",
    value: "14.2",
    unit: "g/dL",
    range: "13.0 – 17.0",
    status: "Normal",
    tone: tokens.normal,
    tint: tokens.normalTint,
    pct: 58,
  },
  {
    name: "Fasting Glucose",
    value: "96",
    unit: "mg/dL",
    range: "70 – 99",
    status: "Normal",
    tone: tokens.normal,
    tint: tokens.normalTint,
    pct: 72,
  },
  {
    name: "Vitamin D (25-OH)",
    value: "28",
    unit: "ng/mL",
    range: "30 – 100",
    status: "Borderline",
    tone: tokens.borderline,
    tint: tokens.borderlineTint,
    pct: 22,
  },
];

/* ---------- interactive hero preview card ---------- */

function HeroPreviewCard() {
  const [tab, setTab] = useState("results");

  const tabs = [
    { id: "results", label: "Extracted" },
    { id: "insight", label: "AI Insight" },
    { id: "trend", label: "Trend" },
  ];

  return (
    <Box sx={{ position: "relative", maxWidth: 460, mx: "auto", width: "100%" }}>
      {/* Soft layered halo behind preview */}
      <Box
        sx={{
          position: "absolute",
          inset: -18,
          borderRadius: 8,
          background: `radial-gradient(circle at 30% 20%, rgba(15,138,131,0.18), transparent 62%),
                       radial-gradient(circle at 80% 85%, rgba(184,150,90,0.14), transparent 55%)`,
          filter: "blur(26px)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Offset architectural frame */}
      <Box
        sx={{
          position: "absolute",
          top: 14,
          right: -12,
          bottom: -12,
          left: 14,
          borderRadius: 5,
          border: "1px solid rgba(184, 150, 90, 0.28)",
          background: "linear-gradient(145deg, rgba(229,243,242,0.45), rgba(247,242,231,0.35))",
          zIndex: 0,
          display: { xs: "none", sm: "block" },
        }}
      />

      <Box
        className="float-gentle"
        sx={{
          position: "relative",
          zIndex: 1,
          borderRadius: 5,
          bgcolor: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(16px)",
          border: `1px solid ${tokens.border}`,
          boxShadow: tokens.shadowLg,
          overflow: "hidden",
        }}
      >
        {/* Subtle gold-teal top accent hairline */}
        <Box
          sx={{
            height: 3,
            background: `linear-gradient(90deg, ${tokens.navy} 0%, ${tokens.teal} 58%, ${tokens.goldSoft} 100%)`,
          }}
        />

        <Box sx={{ p: { xs: 2.5, sm: 3.25 } }}>
          {/* Card Header */}
          <Stack
            direction="row"
            spacing={1.5}
            useFlexGap
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Stack direction="row" spacing={1.25} useFlexGap sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2.5,
                  bgcolor: tokens.tealTint,
                  color: tokens.teal,
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                <Activity size={20} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700, color: tokens.navy, fontSize: 15, lineHeight: 1.2 }}>
                  Comprehensive Lab Panel
                </Typography>
                <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
                  Interactive interface preview
                </Typography>
              </Box>
            </Stack>

            <Chip
              size="small"
              label="Sample"
              sx={{
                bgcolor: tokens.goldTint,
                color: "#8A6D3B",
                border: "1px solid rgba(184,150,90,0.35)",
                fontSize: "0.7rem",
                height: 22,
              }}
            />
          </Stack>

          {/* Interactive pill switcher */}
          <Box
            role="tablist"
            aria-label="Preview modes"
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 0.5,
              p: 0.5,
              mt: 2.5,
              borderRadius: 2.5,
              bgcolor: tokens.bg,
              border: `1px solid ${tokens.borderSubtle}`,
            }}
          >
            {tabs.map((item) => {
              const active = tab === item.id;
              return (
                <Box
                  key={item.id}
                  component="button"
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  sx={{
                    border: "none",
                    cursor: "pointer",
                    py: 0.8,
                    px: 1,
                    borderRadius: 2,
                    fontFamily: tokens.fontBody,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: active ? tokens.navy : tokens.inkSoft,
                    bgcolor: active ? tokens.surface : "transparent",
                    boxShadow: active ? tokens.shadowXs : "none",
                    transition: `all ${tokens.motionFast}ms ${tokens.easeLuxury}`,
                    "&:hover": { color: tokens.navy },
                  }}
                >
                  {item.label}
                </Box>
              );
            })}
          </Box>

          {/* Panel content */}
          <Box sx={{ mt: 2.25, minHeight: 248 }}>
            {tab === "results" && (
              <Stack spacing={1.5} className="panel-swap">
                {sampleResults.map((row, idx) => (
                  <Box
                    key={row.name}
                    sx={{
                      p: 1.75,
                      borderRadius: 3,
                      border: `1px solid ${tokens.borderSubtle}`,
                      bgcolor: "#FAFCFD",
                      transition: `border-color ${tokens.motionFast}ms ease, background-color ${tokens.motionFast}ms ease`,
                      "&:hover": {
                        borderColor: "rgba(15,138,131,0.32)",
                        bgcolor: tokens.surface,
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      sx={{ justifyContent: "space-between", alignItems: "center" }}
                    >
                      <Typography sx={{ fontWeight: 600, fontSize: 13.5, color: tokens.navy }}>
                        {row.name}
                      </Typography>
                      <Chip
                        size="small"
                        label={row.status}
                        sx={{
                          bgcolor: row.tint,
                          color: row.tone,
                          height: 20,
                          fontSize: "0.68rem",
                          fontWeight: 600,
                        }}
                      />
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      sx={{ justifyContent: "space-between", alignItems: "baseline", mt: 0.75 }}
                    >
                      <Typography
                        className="tabular-nums"
                        sx={{ fontWeight: 700, fontSize: 18, color: tokens.navy }}
                      >
                        {row.value}{" "}
                        <Box component="span" sx={{ fontSize: 12, fontWeight: 500, color: tokens.inkSoft }}>
                          {row.unit}
                        </Box>
                      </Typography>
                      <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
                        Ref: {row.range}
                      </Typography>
                    </Stack>

                    {/* Range bar */}
                    <Box
                      sx={{
                        position: "relative",
                        mt: 1.1,
                        height: 5,
                        borderRadius: 99,
                        bgcolor: tokens.bgSubtle,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        className="range-fill"
                        style={{ "--d": idx }}
                        sx={{
                          height: "100%",
                          width: `${row.pct}%`,
                          borderRadius: 99,
                          bgcolor: row.tone,
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Stack>
            )}

            {tab === "insight" && (
              <Stack spacing={2} className="panel-swap">
                <Box
                  sx={{
                    p: 2.25,
                    borderRadius: 3,
                    bgcolor: tokens.tealTint,
                    border: "1px solid rgba(15,138,131,0.18)",
                  }}
                >
                  <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", mb: 1 }}>
                    <Sparkles size={16} color={tokens.tealDark} />
                    <Typography sx={{ fontWeight: 700, fontSize: 13.5, color: tokens.tealDark }}>
                      Plain-language summary
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: tokens.ink, lineHeight: 1.65 }}>
                    Your illustrative <strong>Hemoglobin (14.2 g/dL)</strong> and{" "}
                    <strong>Fasting Glucose (96 mg/dL)</strong> sit within standard adult
                    reference intervals. <strong>Vitamin D (28 ng/mL)</strong> appears
                    slightly below the typical 30 ng/mL threshold.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 1.75,
                    borderRadius: 3,
                    border: `1px solid ${tokens.borderSubtle}`,
                    bgcolor: "#FAFCFD",
                  }}
                >
                  <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", mb: 0.75 }}>
                    <BookOpenCheck size={15} color={tokens.info} />
                    <Typography sx={{ fontSize: 12, fontWeight: 600, color: tokens.navy }}>
                      Questions to ask your doctor
                    </Typography>
                  </Stack>
                  <Typography variant="caption" sx={{ color: tokens.inkMuted, display: "block", lineHeight: 1.65 }}>
                    • Should I recheck my Vitamin D level in 3 months?
                    <br />• Do diet or sunlight adjustments apply to my situation?
                  </Typography>
                </Box>

                <Chip
                  size="small"
                  icon={<FileText size={12} />}
                  label="Grounded source: Page 1 · Metabolic Panel"
                  variant="outlined"
                  sx={{ alignSelf: "flex-start", borderColor: tokens.border, color: tokens.inkSoft, fontSize: "0.7rem" }}
                />
              </Stack>
            )}

            {tab === "trend" && (
              <Box className="panel-swap">
                <Box
                  sx={{
                    p: 2.25,
                    borderRadius: 3,
                    border: `1px solid ${tokens.borderSubtle}`,
                    bgcolor: "#FAFCFD",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 14, color: tokens.navy }}>
                        Hemoglobin (g/dL)
                      </Typography>
                      <Typography variant="caption" sx={{ color: tokens.inkSoft }}>
                        4 illustrative readings · matching units
                      </Typography>
                    </Box>
                    <Chip
                      size="small"
                      label="Stable"
                      sx={{ bgcolor: tokens.normalTint, color: tokens.normal, fontSize: "0.7rem", height: 22 }}
                    />
                  </Stack>

                  {/* Crisp inline SVG chart */}
                  <Box component="svg" viewBox="0 0 360 130" sx={{ width: "100%", height: 130, display: "block" }}>
                    <defs>
                      <linearGradient id="mlTrendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={tokens.teal} stopOpacity="0.24" />
                        <stop offset="100%" stopColor={tokens.teal} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Subtle reference lines */}
                    {[28, 64, 100].map((y) => (
                      <line
                        key={y}
                        x1="12"
                        y1={y}
                        x2="348"
                        y2={y}
                        stroke={tokens.borderSubtle}
                        strokeDasharray="4 4"
                      />
                    ))}
                    <path
                      d="M 24 84 C 85 78, 110 66, 134 62 C 175 56, 200 70, 238 58 C 275 46, 305 44, 336 40 L 336 116 L 24 116 Z"
                      fill="url(#mlTrendFill)"
                    />
                    <path
                      d="M 24 84 C 85 78, 110 66, 134 62 C 175 56, 200 70, 238 58 C 275 46, 305 44, 336 40"
                      fill="none"
                      stroke={tokens.teal}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {[
                      [24, 84, "13.4"],
                      [134, 62, "13.8"],
                      [238, 58, "13.9"],
                      [336, 40, "14.2"],
                    ].map(([cx, cy, val]) => (
                      <g key={val}>
                        <circle cx={cx} cy={cy} r="5.5" fill="#FFFFFF" stroke={tokens.teal} strokeWidth="2.5" />
                        <text
                          x={cx}
                          y={cy - 12}
                          textAnchor={cx === 24 ? "start" : cx === 336 ? "end" : "middle"}
                          fill={tokens.navy}
                          fontSize="11"
                          fontWeight="600"
                          fontFamily={tokens.fontBody}
                        >
                          {val}
                        </text>
                      </g>
                    ))}
                  </Box>

                  <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", mt: 1, px: 0.5 }}
                  >
                    {["Jan", "Apr", "Jul", "Oct"].map((m) => (
                      <Typography key={m} variant="caption" sx={{ color: tokens.inkSoft, fontSize: "0.7rem" }}>
                        {m}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </Box>
            )}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Typography
            variant="caption"
            sx={{ color: tokens.inkSoft, display: "block", textAlign: "center", fontSize: "0.7rem" }}
          >
            Illustrative sample data only · Educational use, not medical advice
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

/* ---------- eyebrow pill ---------- */

function Eyebrow({ children, dark = false }) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        px: 1.75,
        py: 0.65,
        mb: 2.5,
        borderRadius: 999,
        bgcolor: dark ? "rgba(20, 163, 155, 0.14)" : tokens.tealTint,
        border: dark
          ? "1px solid rgba(20, 163, 155, 0.35)"
          : "1px solid rgba(15, 138, 131, 0.18)",
        color: dark ? "#7CE0D8" : tokens.tealDark,
        fontSize: "0.75rem",
        fontWeight: 600,
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </Box>
  );
}

/* ---------- page ---------- */

export default function LandingPage() {
  const pageRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useScrollReveal(pageRef);

  // Quietly warm up the deployed backend while visitors explore the landing page
  useEffect(() => {
    wakeBackend();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSpotlightMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Box
      ref={pageRef}
      sx={{
        minHeight: "100vh",
        bgcolor: tokens.surface,
        color: tokens.ink,
        fontFamily: tokens.fontBody,
        overflowX: "clip",
      }}
    >
      {/* Top scroll progress hairline */}
      <Box
        className="scroll-progress-bar"
        aria-hidden="true"
        sx={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* ---------- Sticky Luxury Glass Navbar ---------- */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: scrolled ? "rgba(255, 255, 255, 0.88)" : "rgba(255, 255, 255, 0.72)",
          backdropFilter: "saturate(180%) blur(14px)",
          color: tokens.navy,
          borderBottom: `1px solid ${scrolled ? tokens.border : "rgba(216, 226, 232, 0.45)"}`,
          boxShadow: scrolled ? "0 8px 30px -18px rgba(11,31,51,0.18)" : "none",
          transition: `all ${tokens.motionBase}ms ${tokens.easeLuxury}`,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 76 },
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <BrandMark to="/" subtitle="Report intelligence" compact />

            {/* Desktop anchor nav */}
            <Stack
              direction="row"
              spacing={0.5}
              useFlexGap
              sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
            >
              {[
                { label: "Features", href: "#features" },
                { label: "Pipeline", href: "#pipeline" },
                { label: "Workflow", href: "#workflow" },
                { label: "FAQ", href: "#faq" },
              ].map((link) => (
                <Button
                  key={link.href}
                  href={link.href}
                  sx={{
                    color: tokens.inkMuted,
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    px: 1.75,
                    "&:hover": { color: tokens.navy, bgcolor: "rgba(15,138,131,0.06)" },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", flexShrink: 0 }}>
              <Button
                component={RouterLink}
                to="/login"
                sx={{
                  fontWeight: 600,
                  color: tokens.navy,
                  fontSize: { xs: "0.82rem", sm: "0.875rem" },
                  px: { xs: 1.25, sm: 2 },
                  "&:hover": { bgcolor: tokens.bgSubtle },
                }}
              >
                Sign in
              </Button>

              <Button
                component={RouterLink}
                to="/register"
                variant="contained"
                color="secondary"
                className="btn-sheen"
                endIcon={<ArrowRight size={15} />}
                sx={{
                  px: { xs: 1.75, sm: 2.75 },
                  py: 0.9,
                  fontSize: { xs: "0.82rem", sm: "0.875rem" },
                  borderRadius: 2.5,
                }}
              >
                Get started
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ---------- Main content landmark ---------- */}
      <Box component="main" id="main-content" tabIndex={-1} sx={{ outline: "none" }}>
        {/* ---------- Hero ---------- */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            background: `linear-gradient(180deg, #F6FAFB 0%, #FFFFFF 100%)`,
            pt: { xs: 7, sm: 9, md: 12 },
            pb: { xs: 8, sm: 10, md: 13 },
            borderBottom: `1px solid ${tokens.borderSubtle}`,
          }}
        >
          {/* Ambient soft radial aura meshes */}
          <Box
            className="aurora-drift"
            sx={{
              position: "absolute",
              top: "-18%",
              left: "-8%",
              width: { xs: 360, md: 620 },
              height: { xs: 360, md: 620 },
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(15,138,131,0.14) 0%, transparent 68%)",
              pointerEvents: "none",
            }}
          />
          <Box
            className="aurora-drift-slow"
            sx={{
              position: "absolute",
              top: "8%",
              right: "-10%",
              width: { xs: 320, md: 540 },
              height: { xs: 320, md: 540 },
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16,42,67,0.08) 0%, rgba(184,150,90,0.08) 45%, transparent 72%)",
              pointerEvents: "none",
            }}
          />
          {/* Subtle architectural dot pattern */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: "radial-gradient(rgba(16,42,67,0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 100%)",
              pointerEvents: "none",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Grid container spacing={{ xs: 6, md: 6, lg: 8 }} sx={{ alignItems: "center" }}>
              {/* Left: Editorial Copy */}
              <Grid size={{ xs: 12, lg: 7 }}>
                <Box className="hero-enter" style={{ "--d": 0 }}>
                  <Eyebrow>
                    <Box
                      className="status-pulse"
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: tokens.teal,
                        color: tokens.teal,
                        flexShrink: 0,
                      }}
                    />
                    AI-Powered Medical Report Intelligence
                  </Eyebrow>
                </Box>

                <Typography
                  component="h1"
                  className="hero-enter"
                  style={{ "--d": 1 }}
                  sx={{
                    fontFamily: tokens.fontDisplay,
                    fontSize: { xs: 38, sm: 50, md: 60 },
                    fontWeight: 600,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    color: tokens.navyDeep,
                  }}
                >
                  Your medical reports,
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      mt: 0.5,
                      pb: "0.16em",
                      lineHeight: 1.14,
                      fontStyle: "italic",
                      backgroundImage: `linear-gradient(110deg, ${tokens.tealDark} 0%, ${tokens.teal} 45%, ${tokens.navySoft} 100%)`,
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    made effortlessly clear.
                  </Box>
                </Typography>

                <Typography
                  className="hero-enter"
                  style={{ "--d": 2 }}
                  sx={{
                    mt: 3,
                    maxWidth: 550,
                    color: tokens.inkMuted,
                    fontSize: { xs: 15.5, md: 17.5 },
                    lineHeight: 1.75,
                  }}
                >
                  MediLens AI transforms dense laboratory PDFs into structured
                  results, deterministic reference-range reviews, plain-language
                  explanations, and grounded AI conversations.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.75}
                  useFlexGap
                  className="hero-enter"
                  style={{ "--d": 3 }}
                  sx={{ mt: 4.5, alignItems: { xs: "stretch", sm: "center" } }}
                >
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="secondary"
                    size="large"
                    className="btn-sheen"
                    endIcon={<ArrowRight size={18} />}
                    sx={{ px: 3.75, py: 1.5, fontSize: "0.975rem" }}
                  >
                    Start free workspace
                  </Button>

                  <Button
                    component={RouterLink}
                    to="/login"
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 3.5,
                      py: 1.5,
                      fontSize: "0.975rem",
                      borderColor: tokens.borderStrong,
                      color: tokens.navy,
                      bgcolor: "rgba(255,255,255,0.7)",
                      "&:hover": {
                        borderColor: tokens.teal,
                        color: tokens.tealDark,
                        bgcolor: tokens.tealTint,
                      },
                    }}
                  >
                    Sign in to account
                  </Button>
                </Stack>

                <Stack
                  direction="row"
                  spacing={{ xs: 2, sm: 3 }}
                  useFlexGap
                  className="hero-enter"
                  style={{ "--d": 4 }}
                  sx={{
                    mt: 4.5,
                    flexWrap: "wrap",
                    alignItems: "center",
                  }}
                >
                  {["Structured extraction", "RAG source citations", "Private by design"].map(
                    (item) => (
                      <Stack
                        key={item}
                        direction="row"
                        spacing={0.85}
                        useFlexGap
                        sx={{ alignItems: "center" }}
                      >
                        <CheckCircle2 size={16} color={tokens.teal} />
                        <Typography
                          variant="body2"
                          sx={{ color: tokens.inkMuted, fontWeight: 500, fontSize: "0.84rem" }}
                        >
                          {item}
                        </Typography>
                      </Stack>
                    )
                  )}
                </Stack>
              </Grid>

              {/* Right: Interactive Preview */}
              <Grid size={{ xs: 12, lg: 5 }}>
                <Box className="hero-enter" style={{ "--d": 2 }}>
                  <HeroPreviewCard />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ---------- Capabilities Prestige Strip ---------- */}
        <Box
          sx={{
            bgcolor: tokens.navyDeep,
            borderBottom: "1px solid rgba(184, 150, 90, 0.22)",
            py: { xs: 3.5, md: 4 },
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 2.5, md: 3 }}>
              {capabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={cap.label}>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      useFlexGap
                      className="scroll-reveal"
                      style={{ "--d": idx }}
                      sx={{ alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2.5,
                          bgcolor: "rgba(20,163,155,0.14)",
                          border: "1px solid rgba(20,163,155,0.28)",
                          color: tokens.tealBright,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={19} />
                      </Box>
                      <Box>
                        <Typography sx={{ color: "#FFFFFF", fontWeight: 600, fontSize: "0.88rem", lineHeight: 1.25 }}>
                          {cap.label}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.58)" }}>
                          {cap.detail}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>

        {/* ---------- Features Bento ---------- */}
        <Box id="features" sx={{ py: { xs: 9, md: 13 }, bgcolor: tokens.surface }}>
          <Container maxWidth="lg">
            <Box className="scroll-reveal" sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
              <Eyebrow>
                <Sparkles size={13} /> Platform capabilities
              </Eyebrow>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontWeight: 600,
                  color: tokens.navyDeep,
                  fontSize: { xs: 32, md: 44 },
                  letterSpacing: "-0.025em",
                }}
              >
                Everything in one refined workspace
              </Typography>
              <Typography
                sx={{
                  mt: 2,
                  maxWidth: 600,
                  mx: "auto",
                  color: tokens.inkMuted,
                  lineHeight: 1.75,
                  fontSize: { xs: 15.5, md: 16.5 },
                }}
              >
                Thoughtfully engineered to move from raw laboratory PDFs to
                clear, verifiable understanding.
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={feature.title}>
                    <Surface
                      padding={3.5}
                      className="hover-lift spotlight-card scroll-reveal"
                      style={{ "--d": idx % 3 }}
                      onMouseMove={handleSpotlightMove}
                      sx={{
                        borderRadius: 4,
                        border: `1px solid ${tokens.border}`,
                        background: `linear-gradient(180deg, #FFFFFF 0%, #FAFDFE 100%)`,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        useFlexGap
                        sx={{ justifyContent: "space-between", alignItems: "flex-start", mb: 2.75 }}
                      >
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 3,
                            bgcolor: tokens.tealTint,
                            border: "1px solid rgba(15,138,131,0.14)",
                            color: tokens.teal,
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <Icon size={22} />
                        </Box>
                        <Typography
                          className="tabular-nums"
                          sx={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            color: tokens.gold,
                          }}
                        >
                          {feature.index}
                        </Typography>
                      </Stack>

                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: tokens.navyDeep, fontSize: 17.5 }}
                      >
                        {feature.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ mt: 1.25, color: tokens.inkMuted, lineHeight: 1.72, fontSize: 14.5 }}
                      >
                        {feature.description}
                      </Typography>
                    </Surface>
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>

        {/* ---------- Interactive Architecture & AI Pipeline ---------- */}
        <Box
          id="pipeline"
          sx={{
            py: { xs: 9, md: 13 },
            bgcolor: "#F7FAFB",
            borderTop: `1px solid ${tokens.borderSubtle}`,
          }}
        >
          <Container maxWidth="lg">
            <Box className="scroll-reveal" sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
              <Eyebrow>
                <Layers size={13} /> Engineered for trustworthiness
              </Eyebrow>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontWeight: 600,
                  color: tokens.navyDeep,
                  fontSize: { xs: 30, md: 42 },
                  letterSpacing: "-0.025em",
                }}
              >
                Inside the MediLens pipeline
              </Typography>
              <Typography
                sx={{
                  mt: 1.75,
                  maxWidth: 620,
                  mx: "auto",
                  color: tokens.inkMuted,
                  fontSize: { xs: 15, md: 16.5 },
                  lineHeight: 1.72,
                }}
              >
                Explore how every document moves from secure intake to grounded
                educational insights with strict architectural boundaries.
              </Typography>
            </Box>

            <Box className="scroll-reveal">
              <PipelineExplorer />
            </Box>
          </Container>
        </Box>

        {/* ---------- How it Works ---------- */}
        <Box
          id="workflow"
          sx={{
            py: { xs: 9, md: 13 },
            bgcolor: tokens.bg,
            borderTop: `1px solid ${tokens.borderSubtle}`,
            borderBottom: `1px solid ${tokens.borderSubtle}`,
            position: "relative",
          }}
        >
          <Container maxWidth="lg">
            <Box className="scroll-reveal" sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
              <Eyebrow>Simple four-step workflow</Eyebrow>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontWeight: 600,
                  color: tokens.navyDeep,
                  fontSize: { xs: 32, md: 44 },
                  letterSpacing: "-0.025em",
                }}
              >
                How MediLens works
              </Typography>
              <Typography sx={{ mt: 1.75, color: tokens.inkMuted, fontSize: 16.5 }}>
                From document upload to clear, contextualized insights.
              </Typography>
            </Box>

            <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isLast = idx === steps.length - 1;
                return (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 3 }}
                    key={step.number}
                    sx={{ position: "relative" }}
                  >
                    <Surface
                      padding={3.25}
                      className="hover-lift scroll-reveal"
                      style={{ "--d": idx }}
                      sx={{
                        borderRadius: 4,
                        textAlign: "center",
                        bgcolor: tokens.surface,
                        border: `1px solid ${tokens.border}`,
                      }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          mx: "auto",
                          display: "grid",
                          placeItems: "center",
                          background: `linear-gradient(145deg, ${tokens.tealTint}, #F2F9F8)`,
                          border: "1px solid rgba(15,138,131,0.18)",
                          color: tokens.teal,
                          borderRadius: 3.5,
                          mb: 2.5,
                        }}
                      >
                        <Icon size={24} />
                      </Box>

                      <Typography
                        className="tabular-nums"
                        sx={{
                          fontWeight: 700,
                          fontSize: 11.5,
                          letterSpacing: "0.14em",
                          color: tokens.gold,
                          mb: 1,
                        }}
                      >
                        STEP {step.number}
                      </Typography>

                      <Typography sx={{ fontWeight: 700, color: tokens.navyDeep, fontSize: 16.5 }}>
                        {step.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{ mt: 1.25, color: tokens.inkMuted, lineHeight: 1.68 }}
                      >
                        {step.description}
                      </Typography>
                    </Surface>

                    {/* Connecting arrow strictly on desktop 4-column layout */}
                    {!isLast && (
                      <Box
                        aria-hidden="true"
                        sx={{
                          display: { xs: "none", md: "grid" },
                          placeItems: "center",
                          position: "absolute",
                          top: "50%",
                          right: -18,
                          transform: "translateY(-50%)",
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          bgcolor: tokens.surface,
                          border: `1px solid ${tokens.border}`,
                          color: tokens.teal,
                          zIndex: 2,
                          boxShadow: tokens.shadowXs,
                        }}
                      >
                        <ChevronRight size={14} />
                      </Box>
                    )}
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>

        {/* ---------- Privacy & Safety ---------- */}
        <Box id="safety" sx={{ py: { xs: 9, md: 13 }, bgcolor: tokens.surface }}>
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, md: 6 }} className="scroll-reveal">
                <Eyebrow>Privacy & clinical responsibility</Eyebrow>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: tokens.fontDisplay,
                    fontWeight: 600,
                    color: tokens.navyDeep,
                    fontSize: { xs: 30, md: 40 },
                    letterSpacing: "-0.025em",
                    lineHeight: 1.15,
                  }}
                >
                  Your health information deserves utmost care.
                </Typography>
                <Typography
                  sx={{ mt: 2.5, color: tokens.inkMuted, lineHeight: 1.8, fontSize: 16 }}
                >
                  Medical reports carry deeply personal details. MediLens AI is
                  architected around protected access, transparent review, and
                  honest communication about what AI can and cannot do.
                </Typography>

                <Stack spacing={2} sx={{ mt: 4 }}>
                  {[
                    "Protected JWT & Google OAuth 2.0 account access",
                    "Original extracted values preserved alongside corrections",
                    "Clear visibility when a reference range is unavailable",
                    "Educational explanations — never diagnoses or prescriptions",
                  ].map((item) => (
                    <Stack
                      key={item}
                      direction="row"
                      spacing={1.75}
                      useFlexGap
                      sx={{ alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          bgcolor: tokens.tealTint,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        <CheckCircle2 size={15} color={tokens.teal} />
                      </Box>
                      <Typography sx={{ color: tokens.ink, fontSize: 14.75, fontWeight: 500 }}>
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }} className="scroll-reveal" style={{ "--d": 1 }}>
                <Box
                  sx={{
                    p: { xs: 3.5, md: 5 },
                    borderRadius: 5,
                    background: `linear-gradient(155deg, ${tokens.navy} 0%, ${tokens.navyDeep} 100%)`,
                    color: "#FFFFFF",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: tokens.shadowLg,
                    border: "1px solid rgba(184, 150, 90, 0.25)",
                  }}
                >
                  {/* Subtle teal radial aura inside card */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: -70,
                      right: -60,
                      width: 240,
                      height: 240,
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(20,163,155,0.28) 0%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 3,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "rgba(20,163,155,0.16)",
                      border: "1px solid rgba(20,163,155,0.35)",
                      color: tokens.tealBright,
                      mb: 3,
                      position: "relative",
                    }}
                  >
                    <ShieldCheck size={28} />
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: tokens.fontDisplay,
                      fontWeight: 600,
                      fontSize: { xs: 24, md: 28 },
                      color: "#FFFFFF",
                      lineHeight: 1.2,
                      position: "relative",
                    }}
                  >
                    Understand, don't self-diagnose.
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      lineHeight: 1.8,
                      fontSize: 15,
                      color: "rgba(255,255,255,0.74)",
                      position: "relative",
                    }}
                  >
                    MediLens AI provides structured, educational insight into
                    laboratory reports. It does not diagnose medical conditions,
                    prescribe treatments, or replace advice from a qualified
                    healthcare professional.
                  </Typography>

                  <Box className="gold-rule" sx={{ my: 3.25 }} />

                  <Stack
                    direction="row"
                    spacing={1.25}
                    useFlexGap
                    sx={{ alignItems: "center", position: "relative" }}
                  >
                    <LockKeyhole size={17} color={tokens.goldSoft} />
                    <Typography
                      variant="body2"
                      sx={{ color: tokens.goldSoft, fontWeight: 600, letterSpacing: "0.01em" }}
                    >
                      Responsible, privacy-conscious product architecture
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ---------- FAQ ---------- */}
        <Box
          id="faq"
          sx={{
            py: { xs: 9, md: 12 },
            bgcolor: tokens.bg,
            borderTop: `1px solid ${tokens.borderSubtle}`,
          }}
        >
          <Container maxWidth="lg">
            <Box className="scroll-reveal" sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
              <Eyebrow>Common questions</Eyebrow>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontWeight: 600,
                  color: tokens.navyDeep,
                  fontSize: { xs: 30, md: 42 },
                  letterSpacing: "-0.025em",
                }}
              >
                Frequently asked questions
              </Typography>
              <Typography sx={{ mt: 1.5, color: tokens.inkMuted, fontSize: 16 }}>
                Honest answers about safety, extraction, privacy, and how the platform works.
              </Typography>
            </Box>

            <Box className="scroll-reveal">
              <LandingFaq />
            </Box>
          </Container>
        </Box>

        {/* ---------- Executive CTA ---------- */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            py: { xs: 9, md: 12 },
            background: `linear-gradient(135deg, ${tokens.navyDeep} 0%, ${tokens.navy} 55%, #0D3A46 100%)`,
          }}
        >
          <Box
            className="aurora-drift"
            sx={{
              position: "absolute",
              bottom: "-30%",
              left: "20%",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(20,163,155,0.22) 0%, transparent 68%)",
              pointerEvents: "none",
            }}
          />
          <Box className="gold-rule" sx={{ position: "absolute", top: 0, left: 0, right: 0 }} />

          <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
            <Box className="scroll-reveal" sx={{ textAlign: "center" }}>
              <Eyebrow dark>
                <Sparkles size={13} /> Begin in seconds
              </Eyebrow>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: tokens.fontDisplay,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  fontSize: { xs: 32, md: 46 },
                  letterSpacing: "-0.025em",
                  lineHeight: 1.12,
                }}
              >
                Bring clarity to every medical report.
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.72)",
                  mt: 2.5,
                  lineHeight: 1.75,
                  fontSize: { xs: 15.5, md: 17 },
                  maxWidth: 540,
                  mx: "auto",
                }}
              >
                Create your private MediLens AI workspace and explore your
                reports with structured precision.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                useFlexGap
                sx={{ mt: 4.5, justifyContent: "center", alignItems: "center" }}
              >
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  color="secondary"
                  size="large"
                  className="btn-sheen"
                  endIcon={<ArrowRight size={18} />}
                  sx={{ px: 4, py: 1.5, fontSize: "1rem" }}
                >
                  Create your account
                </Button>

                <Button
                  component={RouterLink}
                  to="/login"
                  size="large"
                  sx={{
                    px: 3.5,
                    py: 1.5,
                    color: "rgba(255,255,255,0.88)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.08)",
                      borderColor: "rgba(255,255,255,0.4)",
                    },
                  }}
                >
                  Sign in
                </Button>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>

      {/* ---------- Footer ---------- */}
      <Box
        component="footer"
        sx={{
          bgcolor: tokens.navyDeep,
          py: 5.5,
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2.5}
            useFlexGap
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <BrandMark to="/" inverted subtitle="Medical report intelligence" compact />

            <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
              <Button
                href="#features"
                sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 500, "&:hover": { color: "#FFFFFF" } }}
              >
                Features
              </Button>
              <Button
                component={RouterLink}
                to="/login"
                sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 500, "&:hover": { color: "#FFFFFF" } }}
              >
                Login
              </Button>
              <Button
                component={RouterLink}
                to="/register"
                sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 500, "&:hover": { color: "#FFFFFF" } }}
              >
                Register
              </Button>
            </Stack>
          </Stack>

          <Divider sx={{ my: 3.5, borderColor: "rgba(255,255,255,0.1)" }} />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            useFlexGap
            sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
          >
            <Typography
              variant="caption"
              sx={{ color: "rgba(255,255,255,0.58)", lineHeight: 1.7, maxWidth: 680 }}
            >
              © {new Date().getFullYear()} MediLens AI. For educational purposes
              only. This application does not provide medical diagnoses or replace
              professional medical advice.
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
