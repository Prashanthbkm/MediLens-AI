# MediLens AI — Architecture & Safety Overview

This document summarizes the implemented MediLens AI architecture and how it aligns with the Project Blueprint.

> **Disclaimer:** MediLens AI is an educational tool only. It does not diagnose medical conditions, prescribe treatments, or replace professional medical advice.

## High-Level Flow

```mermaid
flowchart LR
    U[User Browser] -->|HTTPS / REST + JWT| FE[React + Vite + MUI v9 Frontend]
    FE -->|REST API| BE[Spring Boot Backend]
    FE -.->|OAuth2 Redirect| BE
    BE -->|Google OAuth 2.0| G[Google Accounts]
    BE -->|JPA + Flyway| DB[(PostgreSQL)]
    BE -->|Apache PDFBox| PDF[Digital PDF Text]
    BE -->|Tesseract OCR| OCR[Scanned PDF Fallback]
    BE -->|Internal HTTP| AI[FastAPI AI Service]
    AI -->|FastEmbed + pgvector| VEC[(report_chunks Vector Store)]
    AI -->|LLM Inference| LLM[Groq API]
```

## Architecture Boundaries

1. **No direct browser-to-LLM calls:** All provider keys (`GROQ_API_KEY`, `GOOGLE_CLIENT_SECRET`, `JWT_SECRET`, database credentials) stay exclusively on the backend.
2. **Deterministic range classification:** Normal / Borderline / Abnormal / Critical / Unclassified flags are computed in Java backend logic using the report's printed reference interval—never guessed by the LLM.
3. **Human-in-the-loop review:** Manual corrections preserve original extracted fields (`original_*` columns from Flyway `V5__add_test_result_review.sql`) and display an explicit `User-reviewed` vs. `Extracted` origin indicator.
4. **Grounded RAG chat:** Report text is chunked, embedded with FastEmbed (384-dim vectors), and queried strictly scoped by `report_id` and `user_id` via PostgreSQL `pgvector`.
5. **Owner-scoped authorization:** Every report, result, summary, and chat request validates the authenticated JWT principal.

## Key UI & SaaS Design Rules Implemented

- **Accessible status signaling:** Every medical flag and report status badge combines icon + text label + calm clinical tint (never red/green color alone).
- **Origin clarity:** Extracted facts, user-reviewed corrections (with strikethrough original diff), and AI-generated educational content are visually distinguished.
- **Exact intervals shown:** Reference intervals appear next to values and flags across cards, dialogs, and historical trend records.
- **Unit-safe trends:** Longitudinal charts group measurements strictly by `testName + unit`; values without usable reference ranges display as `Not assessed` with open chart markers.
- **Print-ready summaries:** `@media print` hides navigation chrome and formats report analyses cleanly for printing/PDF export.
- **Error resilience:** Global React `ErrorBoundary`, inline validation, and `Ctrl+K` quick-jump command palette keep the workspace resilient and responsive.
- **Motion discipline:** All animations use calm, hardware-accelerated CSS transitions and strictly honor `prefers-reduced-motion`.

## Environment Configuration

Copy the placeholder templates before running locally (never commit real `.env` files):

- `frontend/.env.example` → `frontend/.env`
- `backend/.env.example` → export in your shell or cloud dashboard
- `backend/medilens-ai-service/.env.example` → `backend/medilens-ai-service/.env`

## Production Deployment Checklist

- **Frontend (Vercel):** Set `VITE_API_URL=https://<backend-host>/api` and keep `frontend/vercel.json` for SPA route rewrites.
- **Backend (Render/Docker):** Set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FRONTEND_URL=https://<frontend-host>`, and `AI_SERVICE_URL`.
- **Google Cloud Console:** Register `https://<backend-host>/login/oauth2/code/google` under Authorized redirect URIs.
