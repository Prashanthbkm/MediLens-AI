import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import { ChevronDown } from "lucide-react";
import { tokens } from "/theme";

const FAQS = [
  {
    q: "Is MediLens AI a medical diagnostic tool?",
    a: "No. MediLens AI is strictly an educational medical report intelligence platform. It organizes laboratory values, highlights printed reference-range flags, and provides plain-language explanations—it never diagnoses conditions, prescribes medications, or replaces a qualified healthcare professional.",
  },
  {
    q: "How does it handle both digital and scanned PDF lab reports?",
    a: "Digital PDFs are processed directly using Apache PDFBox for fast, clean text extraction. When a report lacks embedded text or contains scanned pages, Tesseract OCR acts as the fallback stage while keeping the raw extracted text visible for user verification.",
  },
  {
    q: "Does the AI decide whether my test value is normal or abnormal?",
    a: "No. Status classification is calculated by deterministic backend logic using the report's own reference interval whenever available. If a reference range is missing or cannot be assessed safely, the result stays visibly unclassified rather than guessed.",
  },
  {
    q: "What happens if OCR or extraction misreads a value?",
    a: "You stay in control. The Extraction Review screen lets you manually correct any extracted name, value, unit, or reference interval. Corrections are saved cleanly and marked as manually reviewed while preserving original extracted values for auditability.",
  },
  {
    q: "How does the report-based AI chat stay grounded?",
    a: "Each report is chunked, embedded with FastEmbed, and stored in PostgreSQL with pgvector. When you ask a question, only the most relevant passages from your own authorized report are retrieved as context, and supporting snippets are shown alongside the answer.",
  },
  {
    q: "Can other users access my uploaded medical reports?",
    a: "No. Every report, result, summary, and chat request is protected by Spring Security with JWT or Google OAuth 2.0 authentication and scoped strictly to the authenticated account owner. You can permanently delete any report anytime.",
  },
];

export default function LandingFaq() {
  const [expanded, setExpanded] = useState("faq-0");

  return (
    <Box sx={{ maxWidth: 820, mx: "auto", width: "100%" }}>
      {FAQS.map((item, idx) => {
        const panelId = `faq-${idx}`;
        const isOpen = expanded === panelId;

        return (
          <Accordion
            key={panelId}
            expanded={isOpen}
            onChange={(_, next) => setExpanded(next ? panelId : false)}
            disableGutters
            elevation={0}
            sx={{
              mb: 1.5,
              borderRadius: "14px !important",
              border: `1px solid ${isOpen ? "rgba(15,138,131,0.38)" : tokens.border}`,
              bgcolor: isOpen ? "#FAFDFE" : tokens.surface,
              boxShadow: isOpen ? tokens.shadowSm : tokens.shadowXs,
              overflow: "hidden",
              transition: `all ${tokens.motionFast}ms ${tokens.easeLuxury}`,
              "&::before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: isOpen ? tokens.tealTint : tokens.bg,
                    color: isOpen ? tokens.tealDark : tokens.inkMuted,
                    transition: `all ${tokens.motionFast}ms ease`,
                  }}
                >
                  <ChevronDown size={16} />
                </Box>
              }
              sx={{ px: { xs: 2.25, sm: 3 }, py: 1.25 }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: 15, sm: 16 },
                  color: tokens.navyDeep,
                  pr: 2,
                }}
              >
                {item.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 2.25, sm: 3 }, pb: 2.75, pt: 0 }}>
              <Typography
                variant="body2"
                sx={{ color: tokens.inkMuted, lineHeight: 1.78, fontSize: 14.5 }}
              >
                {item.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
