# OfferGuard AI — AI Agent Verification Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Runtime: Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![Agensi.io: Compliant](https://img.shields.io/badge/Agensi.io-8--Point%20Passed-emerald.svg)](https://www.agensi.io/)
[![Dependencies: Zero](https://img.shields.io/badge/Dependencies-0%20(Pure%20StdLib)-purple.svg)](scripts/scanOffer.js)

Autonomous employment offer and recruiter verification skill for AI Agents (Claude, ChatGPT, Cursor, Codex, Gemini CLI). Evaluates pasted job offers, recruiter communications, and contracts for employment phishing, check deposit schemes, lookalike domains, and upfront payment traps.

---

## 📁 Package Structure

```text
skill/
├── SKILL.md                          # Main agent instructions & YAML frontmatter
├── README.md                         # Technical usage & testing documentation
├── LISTING.md                        # Agensi.io marketplace listing copy
├── package.json                      # Pure metadata specification (zero dependencies)
├── reference/
│   └── scam-patterns-and-rubric.md   # Threat intelligence on recruitment fraud vectors & scoring rubrics
└── scripts/
    └── scanOffer.js                  # Production-tested, zero-dependency Node.js forensic analyzer
```

---

## ⚡ Quick Start

The scanner requires **zero external npm dependencies** and runs on any standard Node.js (≥ 18) environment:

```bash
# 1. Inline offer text scan
node scripts/scanOffer.js --text "Pay $250 for laptop deposit. Offer expires in 24 hours."

# 2. Scanning from a text or JSON file
node scripts/scanOffer.js --file path/to/offer-letter.txt

# 3. Piping text or JSON via stdin
echo '{"offerText":"We will mail you a check to purchase equipment from our certified vendor.","companyName":"Apple"}' | node scripts/scanOffer.js --stdin

# 4. Built-in npm test scripts
npm run test:scam     # Verifies fake check equipment scheme (Expects HIGH RISK)
npm run test:legit    # Verifies authentic corporate offer (Expects LOW RISK)
```

---

## 📥 Input Options

`scripts/scanOffer.js` flexibly accepts input in multiple formats:

1. **CLI Flag:** `--text "..."` or `-t "..."`
2. **File Path:** `--file <path>` or `-f <path>`
3. **Piped Input:** Standard input (`stdin`), either as raw text or structured JSON:
   ```json
   {
     "offerText": "Full text of email or offer letter...",
     "senderEmail": "recruiter@company-careers.xyz",
     "companyName": "TechCorp",
     "roleTitle": "Software Engineer",
     "url": "https://company-careers.xyz/apply"
   }
   ```

---

## 📤 Output Schema

The scanner outputs clean, machine-readable JSON to `stdout`:

```json
{
  "scanId": "scan_1795849200000_abc123",
  "timestamp": "2026-11-28T07:00:00.000Z",
  "verdict": "HIGH RISK / LIKELY SCAM",
  "riskScore": 90,
  "breakdown": {
    "financialTrapScore": 45,
    "domainSpoofingScore": 25,
    "processAnomalyScore": 20,
    "totalScore": 90
  },
  "redFlags": [
    {
      "flag": "Mobile Check Deposit / Vendor Equipment Scheme",
      "severity": "critical",
      "category": "financial_trap",
      "evidence": "...send you a check to purchase equipment from our certified vendor...",
      "explanation": "Classic Fake Check Overpayment Scam...",
      "scoreContribution": 45
    }
  ],
  "extractedEntities": {
    "companyName": "TechCorp",
    "roleTitle": "Software Engineer",
    "senderEmail": "hr@techcorp-portal.xyz",
    "extractedUrls": [],
    "salaryMentioned": "$3,500",
    "paymentMethodsMentioned": ["Check / Cheque", "Wire Transfer / Zelle"],
    "contactChannels": ["Email", "Telegram"]
  },
  "recommendedActions": [
    "CEASE ALL CONTACT: Do not send any funds, gift cards, cryptocurrency, or mobile check deposits.",
    "DO NOT SHARE SENSITIVE DATA: Withhold Social Security, banking credentials, and ID documents."
  ]
}
```

---

## 🔒 Agensi.io 8-Point Security Compliance

| Agensi Check | Status | Verification Detail |
| :--- | :--- | :--- |
| **1. No Dynamic Code Execution** | ✅ Passed | ZERO `eval()`, `new Function()`, or dynamic code evaluation. |
| **2. Zero Minification / Obfuscation** | ✅ Passed | 100% human-readable, formatted JavaScript source code. |
| **3. No Undisclosed Network Calls** | ✅ Passed | ZERO external HTTP, HTTPS, DNS, or socket calls. |
| **4. No Secret / Env Harvesting** | ✅ Passed | Does not inspect or log `process.env` or credential stores. |
| **5. Zero Runtime Dependencies** | ✅ Passed | Relies exclusively on Node.js core libraries (`fs`, `path`, `url`). |
| **6. Deterministic Output** | ✅ Passed | Predictable JSON data models ready for LLM consumption. |
| **7. Sandbox Safe** | ✅ Passed | Operates smoothly in restricted Docker/gVisor agent runtimes. |
| **8. Clear Provenance & License** | ✅ Passed | Explicit MIT License and transparent threat detection logic. |
