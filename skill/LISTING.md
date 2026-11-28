# Agensi.io Marketplace Listing — OfferGuard AI

> **Ready-to-publish marketplace copy for the Agensi.io Creator Portal** (`https://www.agensi.io/sell`).

---

## 🏷️ Listing Overview

* **Product Title:** OfferGuard AI — Employment Offer & Recruiter Scam Verification Skill
* **Subtitle:** The autonomous forensic audit skill that protects job seekers from fake check traps, upfront equipment deposits, and lookalike recruiter phishing before they sign.
* **Category:** Security / Career & Productivity
* **Target Audience:** Job seekers, students, career switchers, freelancers, and enterprise AI agents handling recruitment & hiring queries.
* **Recommended Pricing Tier:** **$19.00 – $29.00 (One-Time Purchase / Lifetime Updates)**
* **Tags:** `security`, `job-scam`, `recruitment-fraud`, `offer-letter`, `phishing-detection`, `background-check`, `mcp-skill`

---

## 📝 Store Description

### Stop Employment Scams Before They Cost Job Seekers Thousands
Over **$367 million** was lost to fake recruitment scams last year alone. Threat actors impersonating Fortune 500 companies target vulnerable job seekers with sophisticated multi-stage attacks: fake check overpayment scams, upfront "laptop insurance deposits", and disposable lookalike domains.

When an anxious job applicant asks an AI agent: *"I just got this remote job offer, is it real?"*, generic LLMs often give vague, polite, or misleading answers because they lack forensic heuristic engines and structured verification protocols.

**OfferGuard AI upgrades your AI Agent with an enterprise-grade cybersecurity inspection engine.**

### 🔍 How It Works
When triggered by an offer letter, recruiter message, or suspicious employment contract, OfferGuard AI guides your host agent through a rigorous 4-step forensic audit:
1. **Local Static Threat Inspection:** Executes `scripts/scanOffer.js` to extract entities (company, role, salary, payment channels) and evaluate 18+ high-fidelity fraud rules across Financial Traps, Domain Spoofing, and Process Anomalies.
2. **Live Employer & Requisition Cross-Verification:** Guides the agent to cross-reference company existence, active job requisition IDs, and recruiter identity against live public records and job boards using host/Agensi MCP tools.
3. **Domain & Identity Alignment:** Detects lookalike domains, suspicious TLDs (`.xyz`, `.work`), and free webmail addresses used by fraudulent recruiters.
4. **Actionable Protection & Verification Kit:** Generates a comprehensive threat report (Threat Index 0–100%), cited evidence quotes, and a **pre-written, safe HR verification email template** so the candidate can safely confirm legitimacy directly with the company's real talent team.

---

## ⚡ "Before vs. After" Agent Comparison

| Scenario | Generic AI Agent (Without OfferGuard) | With OfferGuard AI Skill Installed |
| :--- | :--- | :--- |
| **Pasted Offer Letter demanding $250 laptop deposit** | *"Congratulations on the offer! It sounds exciting. Make sure to double check with them about how the equipment is provided."* ❌ **(Leaves user vulnerable to theft)** | **Executes forensic scanner:** Flags Upfront Equipment Fee (+40 pts) and Free Webmail Recruiter (+25 pts). Computes **Risk Score: 85/100 (HIGH RISK / LIKELY SCAM)**. Explains the fake equipment scam mechanism and supplies an official HR verification email. ✅ |
| **Check overpayment scheme** | *"It's normal for remote companies to provide equipment allowances. Just make sure the check clears before using it."* ❌ **(Dangerous advice: check appears "available" before bouncing)** | **Identifies Check Overpayment Pattern:** Explicitly explains US Reg CC bank check hold rules, warns the victim that the check will bounce in 5–10 days, and instructs them to cease all contact immediately. ✅ |

---

## 🛡️ Built for Agensi.io & Security-Conscious Agent Frameworks

- ✅ **Passes Agensi.io 8-Point Automated Security Scan:** 100% pure Node.js standard library. ZERO `eval()`, ZERO `new Function()`, ZERO minified obfuscation.
- ✅ **100% Sandboxed & Local:** Operates entirely offline on candidate-provided text. Makes ZERO unauthorized external network calls or telemetry queries.
- ✅ **Zero Runtime Dependencies:** Runs out of the box in Claude Desktop, Cursor, ChatGPT, Codex, and Gemini CLI without requiring `npm install`.
- ✅ **Zero Credential Harvesting:** Never requests, reads, or stores API keys, tokens, or environment variables.

---

## 📦 What's Included in the ZIP Package

```text
offerguard-ai-skill/
├── SKILL.md                          # Comprehensive Agent execution instructions & YAML frontmatter
├── README.md                         # Quick start, CLI arguments, and integration guide
├── package.json                      # Pure metadata specification (zero dependencies)
├── reference/
│   └── scam-patterns-and-rubric.md   # Threat intelligence on recruitment fraud vectors & scoring rubrics
└── scripts/
    └── scanOffer.js                  # Production-tested, zero-dependency Node.js forensic analyzer
```

---

## 🚀 Supported Host Agents

- **Anthropic Claude** (Claude Desktop, Claude Code, Claude 3.5 Sonnet)
- **OpenAI ChatGPT** (Custom GPTs, Codex, Operator)
- **Cursor IDE & Windsurf** (Agent Workflows & Skills)
- **Google Gemini CLI & Vertex AI Agents**
- **Agensi.io MCP Client Platform**
