# Architecture — OfferGuard AI

## Overview

OfferGuard AI is a multi-layered employment scam detection platform. It
combines deterministic heuristic rules, URL/domain intelligence, and optional
Gemini AI semantic analysis to produce an explainable risk score for job offer
letters and recruiter outreach.

## System Architecture

```
┌────────────────────────────────────────────────────────────┐
│                     User Input                             │
│           (Offer Text / Career Portal URL)                 │
└──────────────────────┬─────────────────────────────────────┘
                       │
                       ▼
┌────────────────────────────────────────────────────────────┐
│          React Frontend (Vite + TypeScript)                │
│  ├── Scanner.tsx — Dual-tab input (text / URL)             │
│  ├── RiskGauge.tsx — Circular threat index                 │
│  ├── EvidenceCard.tsx — Cited red-flag quotes              │
│  └── AIExplanation.tsx — Gemini summary panel              │
└──────────────────────┬─────────────────────────────────────┘
                       │  HTTPS POST /api/scan
                       ▼
┌────────────────────────────────────────────────────────────┐
│       Node.js / Express Security Gateway                   │
│  ├── Helmet (security headers)                             │
│  ├── CORS whitelist (ALLOWED_ORIGINS env var)              │
│  ├── Rate limiter (30 req / 15 min per IP)                 │
│  └── Input validation (15K char text, 2K URL, 256KB body)  │
└──────────────────────┬─────────────────────────────────────┘
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
  ┌──────────┐  ┌──────────┐  ┌──────────┐
  │  Text    │  │   URL    │  │  Gemini  │
  │ Analyzer │  │ Analyzer │  │  AI API  │
  │ (12 rules│  │ + RDAP   │  │ (opt.)   │
  │  regex)  │  │ domain   │  │          │
  └────┬─────┘  └────┬─────┘  └────┬─────┘
       │             │             │
       └──────┬──────┘─────────────┘
              ▼
  ┌────────────────────────────────┐
  │   Deterministic Risk Engine    │
  │   Score = Σ rules + AI (≤25)   │
  │   Clamped to [0, 100]          │
  └────────────┬───────────────────┘
               ▼
  ┌────────────────────────────────┐
  │    Explainable JSON Result     │
  │  score, riskLevel, signals[],  │
  │  domainInfo, aiAnalysis,       │
  │  scoreBreakdown                │
  └────────────────────────────────┘
```

## Component Details

### Text Analyzer (`textAnalyzer.ts`)

12 regex-based signal rules organized into categories:

| Category | Rules | Max Score |
|----------|-------|-----------|
| Payment demands | 5 rules (laptop fee, training fee, generic fee, UPI/crypto, refundable trap) | 150 pts |
| Urgency tactics | 2 rules (deadline, scarcity) | 25 pts |
| Sensitive info harvesting | 2 rules (banking OTP/PIN, identity docs) | 55 pts |
| Impersonation | 2 rules (WhatsApp/Telegram, free webmail) | 35 pts |

Each matched rule produces a `DetectedSignal` with evidence snippet,
explanation, severity, and score contribution.

### URL Analyzer (`urlAnalyzer.ts`)

Structural analysis (no HTTP fetches to user URLs):

1. Raw IP-address hostname detection
2. Suspicious TLD matching (12 high-abuse TLDs)
3. Brand typosquatting pattern detection
4. Excessive subdomain stacking
5. HTTP (unencrypted) protocol flagging

### Domain Service (`domainService.ts`)

RDAP (Registration Data Access Protocol) lookups via `rdap.org`:

- Extracts domain registration date
- Classifies as VERY_NEW (< 30 days), RECENT (< 180 days), or ESTABLISHED
- 3.5-second timeout prevents pipeline stalls
- Graceful fallback if RDAP is unavailable

### Gemini AI Service (`gemini.ts`)

Optional semantic analysis via Google Gemini 2.5 Flash:

- Hardened prompt with `<UNTRUSTED_OFFER_DATA>` isolation tags
- Security directives against prompt injection
- Low temperature (0.1) for deterministic output
- Structured JSON response schema
- Graceful fallback if API key is not configured

### Risk Scoring Engine (`scan.ts` route)

| Component | Max | Description |
|-----------|-----|-------------|
| Rule-based heuristics | 75 pts | Sum of all matched signal scores (capped) |
| Gemini AI assessment | 25 pts | Based on AI risk level (CRITICAL=25, HIGH=18, MEDIUM=10, LOW=0) |
| **Total** | **100 pts** | Clamped to [0, 100] |

### Standalone Skill (`skill/`)

Self-contained CLI scanner that ports all core logic into a zero-dependency
Node.js script. See `skill/README.md` for usage.
