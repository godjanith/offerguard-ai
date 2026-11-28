# Employment Fraud Patterns & Forensic Scoring Rubric

This reference guide provides threat intelligence on prevalent recruitment scams, deception patterns, and the exact scoring criteria utilized by OfferGuard AI.

---

## 1. Threat Vectors & Deception Patterns

### 1. The Fake Check & Home-Office Equipment Scam (Primary Vector)
* **Modus Operandi:** The scammer extends a remote job offer (often data entry, virtual assistant, customer service, or junior software engineering). They state that the employer supplies home office equipment (MacBook Pro, dual monitors, ergonomic desk) but will email or mail a cashier's check to cover the cost.
* **The Trap:** The candidate is instructed to mobile-deposit the check into their personal bank account, wait 24–48 hours for the funds to appear "available" (a legal requirement for banks under US Reg CC before the check actually clears), and immediately wire or Zelle funds to a "certified hardware vendor".
* **The Impact:** 5–10 days later, the fraudulent check bounces. The bank reverses the full deposit, leaving the candidate financially liable for thousands of dollars in lost funds.
* **Forensic Markers:** Phrases like *"we will send you a check to purchase equipment"*, *"certified vendor"*, *"mobile deposit"*, *"funds will be credited"*.

### 2. Upfront Equipment & Security Deposit Schemes
* **Modus Operandi:** The scammer claims high-end hardware will be delivered to the candidate's residence, but requires a "refundable security deposit" (e.g. $200–$500 or ₹10,000–₹25,000) for insurance, courier logistics, or equipment leasing.
* **The Trap:** The victim sends money via non-reversible peer-to-peer services (UPI, Zelle, CashApp, cryptocurrency). Once paid, the scammer either demands additional "customs clearance fees" or terminates all communication.
* **Forensic Markers:** *"100% refundable deposit"*, *"laptop insurance fee"*, *"courier delivery charge"*.

### 3. Training & Onboarding Processing Fees
* **Modus Operandi:** Prevalent in emerging markets and fresher hiring. Scammers send official-looking offer letters requiring candidates to complete a mandatory "pre-onboarding certification" or pay for "documentation verification".
* **The Reality:** Legitimate corporate organizations bear 100% of employee onboarding, background screening, and training expenses. Any required upfront fee from a candidate indicates fraud.

### 4. Brand Typosquatting & Disposable TLDs
* **Modus Operandi:** Threat actors register domains that mimic Fortune 500 or prominent tech brands, appending corporate keywords.
* **Patterns Observed:**
  - Hyphenated strings: `company-careers.com`, `brand-talent-apply.net`, `corp-hrportal.xyz`
  - High-abuse TLDs: `.xyz`, `.top`, `.work`, `.click`, `.loan`, `.guru`, `.site`
  - Free webmail fallback: `recruiter.companyname@gmail.com`
* **Forensic Markers:** Any corporate talent communication originating from a public webmail provider (@gmail.com, @yahoo.com) or an unverified lookalike domain.

### 5. Task & Telegram "Commission" Optimization Scams
* **Modus Operandi:** Targets freelancers and remote seekers with promises of high daily payouts ($200–$500/day) for "rating apps", "booking hotel rooms", or "optimizing products".
* **The Trap:** Conducted exclusively on Telegram or WhatsApp. Victims receive small initial payouts to build trust, then are locked into "negative balance" traps requiring cryptocurrency deposits to unlock their earned commissions.

### 6. Premature Identity & Financial Credential Harvesting
* **Modus Operandi:** Requesting government ID numbers (SSN, Aadhaar, PAN card, passport scans) and direct banking credentials before extending a formal offer letter or conducting live video interviews.
* **Forensic Markers:** Demands for OTP codes, UPI PINs, banking passwords, or identity documents submitted via unencrypted messaging apps.

---

## 2. Forensic Scoring Rubric & Risk Index

OfferGuard AI calculates the **Scam Threat Index (0–100%)** based on cumulative weighted signals:

| Category | Contribution Range | Primary Signals Evaluated |
| :--- | :--- | :--- |
| **Financial Trap Risk** | 0 – 50 pts | Check equipment scheme (+45), Laptop deposit (+40), Training fee (+35), Untraceable payment methods (+25), "Refundable" hook (+20) |
| **Domain & Identity Spoofing** | 0 – 35 pts | Numeric IP host (+30), Typosquatting brand (+25), Telegram/WhatsApp hiring (+25), Free webmail (+25), Domain mismatch (+20), Suspicious TLD (+20) |
| **Process & Interview Anomaly** | 0 – 35 pts | Banking PIN/OTP demand (+40), Direct selection/no interview (+25), Identity harvesting (+20), Unrealistic salary (+20), Artificial urgency (+15) |

### Verdict Classification Thresholds

```
 0 ────────────── 29 ────────────── 59 ────────────── 100
 [   VERIFIED    ]   [   CAUTION    ]   [   HIGH RISK   ]
 [   LOW RISK    ]   [  UNVERIFIED  ]   [  LIKELY SCAM  ]
```

- **VERIFIED / LOW RISK (0 – 29):**
  No significant fraud indicators detected. Offer utilizes standard corporate terminology, authenticated enterprise domains, and customary onboarding timelines.
- **CAUTION / UNVERIFIED (30 – 59):**
  Moderate risk signals detected (e.g. artificial 24-hour urgency, unverified recruiter address, or lack of interview documentation). Independent verification through official corporate channels is required before proceeding.
- **HIGH RISK / LIKELY SCAM (60 – 100 or Any Critical Signal):**
  Severe fraud indicators detected. Includes upfront payment demands, check equipment schemes, financial credential requests, or lookalike phishing domains. Candidates must cease all communication immediately.
