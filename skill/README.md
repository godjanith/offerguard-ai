# OfferGuard AI — Skill Package

Standalone, headless CLI scanner for detecting employment phishing, fake job-offer scams, and recruiter fraud. Extracted from the OfferGuard AI web application as a reusable agent skill.

## Folder Structure

```
skill/
├── SKILL.md              # Agent instructions (YAML frontmatter + analysis guide)
├── README.md             # This file — developer documentation
├── package.json          # Metadata + optional Gemini AI dependency
└── scripts/
    └── scanOffer.js      # Headless CLI scanner (zero required dependencies)
```

## Quick Start

The scanner is a **zero-dependency** Node.js script (≥ 18). It works out of the box without `npm install`.

```bash
cd skill/

# 1. Inline text
node scripts/scanOffer.js "Pay ₹12,000 for a laptop deposit before joining. Offer expires today!"

# 2. JSON via stdin (structured input)
echo '{"offerText":"...","senderEmail":"hr@google-careers.xyz","companyName":"Google","roleTitle":"SDE"}' \
  | node scripts/scanOffer.js --stdin

# 3. File input
node scripts/scanOffer.js --file ../samples/scam-offer.txt

# 4. Pre-built npm test scripts
npm run test:scam    # Sample scam offer (expect HIGH/CRITICAL)
npm run test:legit   # Sample legitimate offer (expect LOW)
```

## Input Formats

### JSON Input (via `--stdin` or `--file`)

```json
{
  "offerText": "Full offer letter or recruiter message text",
  "senderEmail": "recruiter@example.com",
  "companyName": "Claimed Company Name",
  "roleTitle": "Claimed Job Title",
  "url": "https://careers-portal.example.xyz/apply"
}
```

All fields are optional — provide at least one of `offerText`, `senderEmail`, or `url`.

### Plain Text Input

Pass the offer text as a positional CLI argument or pipe a `.txt` file:

```bash
cat offer-letter.txt | node scripts/scanOffer.js --stdin
```

## Output Format

The scanner outputs clean JSON to `stdout`:

```json
{
  "scanId": "scan_1732783200000",
  "timestamp": "2026-11-28T12:00:00.000Z",
  "riskScore": 85,
  "riskLevel": "CRITICAL",
  "verdict": "This offer displays 2 critical fraud indicator(s) across 3 categories. Near-certain employment scam — cease all engagement immediately.",
  "redFlags": [
    {
      "flag": "Upfront Laptop / Equipment Fee Demand",
      "severity": "critical",
      "category": "payment",
      "evidence": "...Pay ₹12,000 for laptop deposit...",
      "explanation": "Legitimate employers supply necessary work equipment at their own expense...",
      "scoreContribution": 40
    }
  ],
  "signals": [ /* ... full signal objects ... */ ],
  "aiAnalysis": {
    "summary": "...",
    "aiRiskLevel": "MEDIUM",
    "socialEngineeringTactics": [],
    "suspiciousPhrases": []
  },
  "recommendation": [
    "Do NOT send any money...",
    "Verify the recruiter by contacting the company directly..."
  ],
  "scoreBreakdown": {
    "ruleBasedScore": 75,
    "aiAssistedScore": 10,
    "totalScore": 85
  }
}
```

## Risk Scoring

| Score | Level | Meaning |
|-------|-------|---------|
| 0–29 | LOW | No significant fraud indicators |
| 30–59 | MEDIUM | Some suspicious patterns; verify independently |
| 60–79 | HIGH | Strong fraud indicators; do not proceed |
| 80–100 | CRITICAL | Near-certain scam; cease engagement |

### Score Components

- **Rule-based heuristics** (up to 75 pts): 12 regex-pattern rules across payment demands, urgency tactics, sensitive-info harvesting, impersonation, and URL structure.
- **Gemini AI semantic layer** (up to 25 pts): Optional contextual analysis (requires `GEMINI_API_KEY` env var).
- **Domain age signals** (embedded in URL/domain rules): Flags very new (< 30 days) or recent (< 180 days) domains via RDAP.

## Optional AI Enhancement

Set the `GEMINI_API_KEY` environment variable to enable Gemini AI semantic analysis:

```bash
GEMINI_API_KEY=your_key_here node scripts/scanOffer.js "..."
```

The scanner also needs `@google/genai` installed for this feature:

```bash
npm install   # Installs optional @google/genai dependency
```

Without the API key or the package, the scanner still runs fully using the deterministic heuristic engine.

## Code Provenance

The scanner logic is **ported** (not imported) from the main OfferGuard AI backend to keep the skill directory self-contained and independent:

| Skill module | Source in backend |
|---|---|
| Text analysis rules (12 rules) | `backend/src/services/textAnalyzer.ts` |
| URL structure analysis | `backend/src/services/urlAnalyzer.ts` |
| Gemini AI analysis | `backend/src/services/gemini.ts` |
| Risk scoring engine | `backend/src/routes/scan.ts` |
| Type definitions | `backend/src/types/scan.ts` |

The skill adds:
- **Sender-email analysis** — domain-mismatch and free-webmail detection from the email address field
- **Verdict generation** — human-readable summary derived from risk level and signal composition
- **Context-aware recommendations** — dynamic safety advice based on which signal categories were triggered
- **CLI entrypoint** — `--file`, `--stdin`, and positional argument parsing
