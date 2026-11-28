---
name: offerguard-ai
description: >
  Detects employment phishing, fake job-offer scams, and recruiter fraud.
  Analyzes pasted offer letters, recruiter outreach messages, and employer
  legitimacy by combining deterministic heuristic rules, URL/domain intelligence,
  and optional Gemini AI semantic inspection. Outputs a 0-100 risk score,
  verdict, red-flag evidence, and actionable next steps.
version: 1.0.0
---

# OfferGuard AI — Employment Scam Detection Skill

## When to Trigger

Activate this skill whenever the user shares or asks about **any** of the
following:

| Trigger scenario | Examples |
|---|---|
| **Pasted job-offer letter** | "I got this offer from Google, is it real?" + multi-paragraph email body |
| **Recruiter outreach message** | LinkedIn DM, WhatsApp message, Telegram invite claiming to be from a company's HR team |
| **Upfront payment request** | "They want ₹15,000 for a laptop deposit before joining" / "Pay $200 registration fee (100% refundable)" |
| **Equipment / training / check-deposit fee** | Requests to pay for onboarding kits, training materials, background-check processing |
| **Employer legitimacy check** | "Is *TechCorp Solutions Pvt Ltd* a real company?" / "This domain looks weird" |
| **Suspicious job-posting URL** | Links to `google-careers-apply.xyz` or IP-address-based portals |

> **Do NOT trigger** for general career-advice questions, salary negotiations,
> or resume reviews that contain no offer text or fraud indicators.

---

## Analysis Pipeline

When triggered, follow these steps in order:

### Step 1 — Collect Inputs

Gather whatever the user has provided. At minimum you need **one** of:

- `offerText` — the raw offer letter, email body, or recruiter message
- `senderEmail` — the email address the offer came from
- `companyName` — the claimed employer name
- `roleTitle` — the claimed job title
- `url` — any link to a job portal, onboarding form, or payment page

If the user only pasted plain text, extract any embedded URLs, email addresses,
company names, and role titles from the text automatically.

### Step 2 — Run the Scanner Script

Execute the headless scanner from this skill's `scripts/` directory:

```bash
# Structured JSON input (preferred)
echo '{"offerText":"...","senderEmail":"hr@google-careers.xyz","companyName":"Google","roleTitle":"Software Engineer"}' \
  | node scripts/scanOffer.js --stdin

# Plain-text input via file
node scripts/scanOffer.js --file /path/to/offer-letter.txt

# Quick inline text
node scripts/scanOffer.js "Pay ₹12,000 for laptop. Offer expires in 24 hours."
```

The script runs entirely offline for the heuristic layer. If the environment
variable `GEMINI_API_KEY` is set, it also performs Gemini AI semantic analysis
for deeper social-engineering detection.

### Step 3 — Cross-Reference Company / Domain (When Feasible)

If a company name, domain, or URL was provided, attempt live verification:

1. **Domain age via RDAP** — the scanner does this automatically; domains
   registered < 30 days ago are flagged CRITICAL.
2. **Company search** — when you have web-search access, check:
   - **Google** `"<companyName>" site:linkedin.com/company` — does a real
     LinkedIn company page exist?
   - **Indeed / Google Jobs** `"<roleTitle>" "<companyName>"` — is this role
     publicly listed on major job boards?
   - **Y Combinator / Crunchbase** — is the company in any startup directory?
3. **Email domain** — does the sender's email domain match the company's
   official website? Free-mail addresses (gmail.com, yahoo.com, etc.) from
   claimed corporate recruiters are a strong impersonation signal.

> Cross-referencing is **best-effort**. If network/search is unavailable, the
> heuristic + AI layers still produce a valid risk assessment.

### Step 4 — Format and Present the Verdict

Present the scanner's JSON output to the user in a clear, structured format:

#### Verdict Template

```
## OfferGuard AI — Scan Result

**Risk Score:** <score>/100  (<LOW | MEDIUM | HIGH | CRITICAL>)
**Verdict:** <one-line summary>

### 🚩 Red Flags Detected
1. **<signal.title>** (severity: <signal.severity>, +<scoreContribution> pts)
   - Evidence: `<signal.evidence>`
   - Why it matters: <signal.explanation>

### 🔎 Verification Notes
- Domain: <domainInfo.domain> — <domainInfo.ageFormatted> (<domainInfo.status>)
- Cross-reference results (if searched): ...

### ✅ Recommended Next Steps
1. <recommendation 1>
2. <recommendation 2>
...
```

If the score is **≥ 60 (HIGH/CRITICAL)**, open with a clear warning:

> ⚠️ **This offer shows strong indicators of employment fraud.** Do NOT make
> any payments or share sensitive documents.

---

## Risk Score Breakdown

| Component | Max contribution | Description |
|---|---|---|
| Rule-based heuristics | 75 pts | Regex pattern matches across 10 signal categories (payment, urgency, sensitive info, impersonation, URL structure) |
| Gemini AI semantic layer | 25 pts | Contextual social-engineering analysis (requires `GEMINI_API_KEY`) |
| Domain age signal | 25 pts | RDAP-based domain registration age (< 30 days = CRITICAL) |
| **Total cap** | **100 pts** | Clamped to 0–100 |

### Risk Levels

| Score range | Level | Meaning |
|---|---|---|
| 0–29 | LOW | No significant fraud indicators detected |
| 30–59 | MEDIUM | Some suspicious patterns; verify independently |
| 60–79 | HIGH | Strong fraud indicators; do not proceed without verification |
| 80–100 | CRITICAL | Near-certain scam; cease all engagement immediately |

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | No | Google Gemini API key. Enables the AI semantic analysis layer. Without it, the skill falls back to pure heuristic detection (still fully functional). |

---

## File Structure

```
skill/
├── SKILL.md              # This file — agent instructions
├── README.md             # Developer / tester documentation
├── package.json          # Dependencies (only if extra packages needed)
└── scripts/
    └── scanOffer.js      # Headless CLI scanner (Node.js)
```
