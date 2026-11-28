#!/usr/bin/env node
// ────────────────────────────────────────────────────────────────────────────
// OfferGuard AI — Headless Forensic Employment Scam & Offer Scanner
// Commercial AI Agent Skill for Agensi.io & MCP Hosts
//
// Compliant with Agensi.io 8-point security scan:
// - 100% Pure Node.js Standard Library (fs, path, url).
// - ZERO external npm dependencies, ZERO eval/new Function.
// - ZERO outbound network requests — pure local static analysis.
// - ZERO environment variable or credential harvesting.
//
// Input methods supported:
//   node scanOffer.js --text "Offer text here..."
//   node scanOffer.js "Offer text here..."
//   node scanOffer.js --file path/to/offer.txt
//   echo '{"offerText":"..."}' | node scanOffer.js --stdin
//   cat offer.txt | node scanOffer.js
// ────────────────────────────────────────────────────────────────────────────

'use strict';

const fs = require('fs');
const path = require('path');

// ═══════════════════════════════════════════════════════════════════════════
// 1. FORENSIC DETECTION RULES
// ═══════════════════════════════════════════════════════════════════════════

const RULES = [
  // ── CATEGORY 1: FINANCIAL TRAP RISK ─────────────────────────────────────
  {
    id: 'pay_check_equipment_scam',
    category: 'financial_trap',
    severity: 'critical',
    title: 'Mobile Check Deposit / Vendor Equipment Scheme',
    pattern: /(?:send|mail|issue|deposit|receive|email|provide)\s*(?:you)?\s*(?:a|the)?\s*(?:company|cashier'?s?|official|paper)?\s*(?:check|cheque)\s*(?:to|for|towards)?\s*(?:purchase|buy|order|pay|procure)?\s*(?:equipment|laptop|macbook|software|home\s*office|hardware|vendor|materials?)/i,
    explanation: 'Classic Fake Check Overpayment Scam: The scammer sends a fraudulent or stolen check, instructs the victim to deposit it and send money to a "certified vendor" for equipment, and the check later bounces, leaving the victim liable.',
    scoreContribution: 45
  },
  {
    id: 'pay_laptop_equip_deposit',
    category: 'financial_trap',
    severity: 'critical',
    title: 'Upfront Laptop / Equipment Deposit Demand',
    pattern: /(?:pay|deposit|transfer|send|wire)\s*(?:₹|\$|rs\.?|inr|usd)?\s*\d[\d,]*\s*(?:for|towards)?\s*(?:laptop|macbook|computer|equipment|asset|device|courier|delivery|hardware|security\s*deposit)/i,
    explanation: 'Legitimate employers supply all required computing assets and work tools at zero expense to the employee. Mandating upfront equipment deposits is a primary scam indicator.',
    scoreContribution: 40
  },
  {
    id: 'pay_registration_training_fee',
    category: 'financial_trap',
    severity: 'critical',
    title: 'Mandatory Registration, Training, or Onboarding Fee',
    pattern: /(?:registration|training|processing|onboarding|documentation|interview|background\s*check|verification)\s*(?:fee|charge|deposit|amount|cost|payment)/i,
    explanation: 'Reputable companies cover all onboarding, background verification, and training expenses. Job seekers should never pay for application or hiring processing.',
    scoreContribution: 35
  },
  {
    id: 'pay_generic_upfront_fee',
    category: 'financial_trap',
    severity: 'high',
    title: 'Upfront Candidate Payment Demand',
    pattern: /(?:pay|transfer|send|deposit|wire)\s*(?:₹|\$|rs\.?|inr|usd)\s*\d[\d,]*\s*(?:fee|amount|charges?|money|funds?)/i,
    explanation: 'Any demand for upfront financial payments as a condition of starting employment indicates recruitment fraud.',
    scoreContribution: 30
  },
  {
    id: 'pay_untraceable_methods',
    category: 'financial_trap',
    severity: 'high',
    title: 'Irreversible / Peer-to-Peer Payment Method',
    pattern: /(?:upi|googlepay|gpay|phonepe|paytm|crypto|bitcoin|usdt|ethereum|gift\s*card|steam\s*card|apple\s*gift|zelle|cashapp|cash\s*app|venmo|western\s*union|moneygram)/i,
    explanation: 'Scammers mandate irreversible payment mechanisms (cryptocurrency, peer-to-peer wallets, wire services, or gift cards) so transactions cannot be reversed once fraud is discovered.',
    scoreContribution: 25
  },
  {
    id: 'pay_refundable_trap',
    category: 'financial_trap',
    severity: 'high',
    title: '"100% Refundable Deposit" Psychological Hook',
    pattern: /(?:100%|fully)?\s*refundable\s*(?:deposit|fee|amount|after|with|on)\s*(?:first|joining|month|paycheck|salary)?/i,
    explanation: 'Promising that an upfront payment is "100% refundable with your first paycheck" is a calculated psychological pretext to disarm the candidate\'s natural skepticism.',
    scoreContribution: 20
  },

  // ── CATEGORY 2: DOMAIN & IDENTITY SPOOFING RISK ─────────────────────────
  {
    id: 'spoof_free_webmail_recruiter',
    category: 'domain_spoofing',
    severity: 'high',
    title: 'Free Public Webmail Recruiter Address',
    pattern: /[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook|hotmail|rediffmail|protonmail|icloud|zoho)\.com/i,
    explanation: 'Legitimate corporate talent teams send employment offers exclusively through authenticated enterprise email domains, never free public webmail accounts.',
    scoreContribution: 25
  },
  {
    id: 'spoof_chat_recruitment_channel',
    category: 'domain_spoofing',
    severity: 'high',
    title: 'Direct Messaging Recruitment (WhatsApp / Telegram / Signal)',
    pattern: /(?:whatsapp|telegram|signal|viber|skype|google\s*hangouts)\s*(?:interview|group|contact|hr|lead|message|channel|@|\+?\d{10,12})/i,
    explanation: 'Conducting entire hiring pipelines exclusively over messaging apps like Telegram or WhatsApp without corporate email exchanges or video calls indicates impersonator rings.',
    scoreContribution: 25
  },
  {
    id: 'spoof_suspicious_tld',
    category: 'domain_spoofing',
    severity: 'high',
    title: 'Disposable / High-Abuse Top-Level Domain (TLD)',
    pattern: /https?:\/\/[^\s/$.?#].[^\s]*\.(?:xyz|top|work|click|loan|fit|gq|cf|tk|ml|buzz|monster|guru|site|online|vip|fun|icu)(?:[/\s]|$)/i,
    explanation: 'The offer directs applicants to websites hosted on top-level domains frequently abused for low-cost, throwaway phishing operations.',
    scoreContribution: 20
  },
  {
    id: 'spoof_brand_typosquatting',
    category: 'domain_spoofing',
    severity: 'high',
    title: 'Hyphenated Brand Impersonation / Typosquatting',
    pattern: /https?:\/\/(?:[a-z0-9-]+\.)?(?:google|amazon|microsoft|apple|meta|netflix|paypal|infosys|tcs|wipro|accenture|deloitte)-(?:careers?|jobs?|portal|hr|work|verify|apply|corp|global)\.[a-z]{2,}/i,
    explanation: 'The domain uses hyphenated corporate brand names (e.g. google-careers.com) to deceive candidates into believing they are visiting an official careers portal.',
    scoreContribution: 25
  },
  {
    id: 'spoof_ip_address_host',
    category: 'domain_spoofing',
    severity: 'critical',
    title: 'Direct Numeric IP Address Recruitment Portal',
    pattern: /https?:\/\/(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:[/\s]|$)/i,
    explanation: 'Legitimate enterprise application systems are never hosted on bare numeric IP addresses without valid DNS domain registration.',
    scoreContribution: 30
  },
  {
    id: 'spoof_insecure_http_link',
    category: 'domain_spoofing',
    severity: 'medium',
    title: 'Unencrypted HTTP Recruitment Link',
    pattern: /http:\/\/(?!localhost|127\.0\.0\.1)[^\s/$.?#].[^\s]*/i,
    explanation: 'Modern recruitment portals require TLS/HTTPS encryption to safeguard applicant submissions and personal documents.',
    scoreContribution: 15
  },

  // ── CATEGORY 3: PROCESS & CREDENTIAL ANOMALY RISK ──────────────────────
  {
    id: 'process_sensitive_financial_creds',
    category: 'process_anomaly',
    severity: 'critical',
    title: 'Demand for Financial PIN, OTP, or Banking Credentials',
    pattern: /(?:otp|one\s*time\s*password|atm\s*pin|upi\s*pin|cvv|net\s*banking\s*password|login\s*password)/i,
    explanation: 'Under no circumstances will any legitimate organization require candidates to share transaction PINs, OTP tokens, CVV numbers, or banking credentials.',
    scoreContribution: 40
  },
  {
    id: 'process_premature_identity_docs',
    category: 'process_anomaly',
    severity: 'high',
    title: 'Premature Identity Document Collection',
    pattern: /(?:aadhaar|pan\s*card|passport\s*copy|social\s*security|ssn|driver'?s?\s*licen[sc]e)\s*(?:copy|photo|front|back|number|details|scan)/i,
    explanation: 'Requesting government IDs or Social Security Numbers over insecure channels prior to a formal, verified contract signing is an identity theft vector.',
    scoreContribution: 20
  },
  {
    id: 'process_skipped_interview',
    category: 'process_anomaly',
    severity: 'high',
    title: 'Skipped Interview / Direct Selection Anomaly',
    pattern: /(?:no\s*interview\s*(?:required|needed)|selected\s*(?:solely|directly|immediately)?\s*(?:based|from)\s*(?:on\s*)?(?:your|the)?\s*resume|without\s*(?:any)?\s*(?:formal\s*)?interview|without\s*an?\s*interview|congratulations!\s*you\s*have\s*been\s*selected\s*for)/i,
    explanation: 'Genuine employers conduct rigorous multi-stage screenings. Offers extended without interviews, technical evaluations, or direct conversations are characteristic of mass phishing campaigns.',
    scoreContribution: 25
  },
  {
    id: 'process_artificial_urgency',
    category: 'process_anomaly',
    severity: 'medium',
    title: 'Artificial Short-Window Deadline (Urgency Tactic)',
    pattern: /(?:within\s*(?:24|12|48)\s*hours|offer\s*expires\s*(?:today|tonight|immediately|soon)|immediate\s*acceptance\s*required|respond\s*(?:today|immediately|urgently))/i,
    explanation: 'High-pressure deadlines are engineered to induce cognitive overload and prevent candidates from consulting mentors or conducting independent due diligence.',
    scoreContribution: 15
  },
  {
    id: 'process_unrealistic_salary',
    category: 'process_anomaly',
    severity: 'medium',
    title: 'Unrealistic Compensation / High Hourly Rate for Entry Work',
    pattern: /(?:(?:pay|\$)\s*(?:6[5-9]|[7-9]\d|1\d\d)\s*(?:\/|\s*per\s*)hr|(?:data\s*entry|typing|virtual\s*assistant).*(?:\$|usd)\s*(?:4[5-9]|[5-9]\d)\s*(?:\/|\s*per\s*)hr|(?:entry\s*level|freshers?).*(?:2[5-9]|[3-9]\d)\s*(?:lpa|lakhs?))/i,
    explanation: 'Offering exorbitant compensation (e.g. $70-$120/hr for remote data entry or typing) is a hook used by scammers to attract eager job seekers.',
    scoreContribution: 20
  },
  {
    id: 'process_artificial_scarcity',
    category: 'process_anomaly',
    severity: 'low',
    title: 'Artificial Scarcity / First-Come Quotas',
    pattern: /(?:limited\s*(?:seats|slots|openings)|first\s*come\s*first\s*serve[d]?|hurry\s*up|only\s*\d+\s*(?:positions?|seats?)\s*left)/i,
    explanation: 'Enterprise recruitment selects candidates based on merit rather than timed race quotas.',
    scoreContribution: 10
  }
];

// ═══════════════════════════════════════════════════════════════════════════
// 2. ENTITY EXTRACTION
// ═══════════════════════════════════════════════════════════════════════════

function extractEntities(text, rawInput) {
  const entities = {
    companyName: rawInput.companyName || null,
    roleTitle: rawInput.roleTitle || null,
    senderEmail: rawInput.senderEmail || null,
    extractedUrls: [],
    salaryMentioned: null,
    paymentMethodsMentioned: [],
    contactChannels: []
  };

  // 1. Email extraction if not provided
  if (!entities.senderEmail) {
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) entities.senderEmail = emailMatch[0];
  }

  // 2. URL extraction
  const urlMatches = text.match(/https?:\/\/[^\s)"]+/gi) || [];
  entities.extractedUrls = [...new Set(urlMatches.map(u => u.trim()))];
  if (rawInput.url && !entities.extractedUrls.includes(rawInput.url)) {
    entities.extractedUrls.unshift(rawInput.url);
  }

  // 3. Salary / Compensation extraction
  const salaryMatch = text.match(/(?:(?:salary|compensation|ctc|package|pay|rate|remuneration)\s*(?:is|of|:)?\s*[\w\s]{0,12})?(?:₹|\$|rs\.?|inr|usd)\s*\d+[\d,]*(?:\.\d+)?\s*(?:k|lpa|lakhs?|per\s*(?:hour|hr|year|annum|month)|\/hr|\/yr)?/i);
  if (salaryMatch && salaryMatch[0].length > 2 && /\d/.test(salaryMatch[0])) {
    entities.salaryMentioned = salaryMatch[0].trim();
  }

  // 4. Payment methods mentioned
  const pmtPatterns = [
    { name: 'Check / Cheque', regex: /\b(?:check|cheque)\b/i },
    { name: 'UPI', regex: /\b(?:upi|gpay|phonepe|paytm)\b/i },
    { name: 'Cryptocurrency', regex: /\b(?:crypto|bitcoin|usdt|ethereum)\b/i },
    { name: 'Gift Card', regex: /\bgift\s*cards?\b/i },
    { name: 'Wire Transfer / Zelle', regex: /\b(?:wire\s*transfer|zelle|cashapp|venmo)\b/i }
  ];
  for (const pmt of pmtPatterns) {
    if (pmt.regex.test(text)) entities.paymentMethodsMentioned.push(pmt.name);
  }

  // 5. Contact Channels mentioned
  const chanPatterns = [
    { name: 'WhatsApp', regex: /\bwhatsapp\b/i },
    { name: 'Telegram', regex: /\btelegram\b/i },
    { name: 'Signal', regex: /\bsignal\b/i },
    { name: 'Email', regex: /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/i },
    { name: 'Direct Phone / SMS', regex: /\+?\d{10,13}/ }
  ];
  for (const chan of chanPatterns) {
    if (chan.regex.test(text)) entities.contactChannels.push(chan.name);
  }

  // 6. Infer company name if missing (stop at sentence boundary or punctuation)
  if (!entities.companyName) {
    const compMatch = text.match(/(?:at|from|with)\s+([A-Z][A-Za-z0-9&]{1,20}(?:\s+[A-Z][A-Za-z0-9&]{1,20}){0,3}(?:\s+(?:Inc\.?|Corp\.?|Corporation|LLC|Ltd\.?|Solutions|Technologies|Software|Labs|Ventures))?)/);
    if (compMatch && compMatch[1]) {
      const candidate = compMatch[1].trim().replace(/[.,;]$/, '');
      if (candidate.length > 2 && !/^(the|this|our|your)$/i.test(candidate)) {
        entities.companyName = candidate;
      }
    }
  }

  // 7. Infer role title if missing (stop at sentence boundary)
  if (!entities.roleTitle) {
    const roleMatch = text.match(/(?:position\s*of|role\s*of|as\s*(?:a|an)?)\s+([A-Z][A-Za-z]{2,20}(?:\s+[A-Z][A-Za-z]{2,20}){0,3}(?:\s+(?:Engineer|Developer|Manager|Analyst|Associate|Specialist|Designer|Assistant|Intern)))/i);
    if (roleMatch && roleMatch[1]) {
      entities.roleTitle = roleMatch[1].trim().replace(/[.,;]$/, '');
    }
  }

  return entities;
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. SENDER DOMAIN MISMATCH CHECK
// ═══════════════════════════════════════════════════════════════════════════

function checkDomainMismatch(senderEmail, companyName) {
  const signals = [];
  if (!senderEmail || !companyName) return signals;

  const emailLower = senderEmail.toLowerCase().trim();
  const freeMailMatch = emailLower.match(/@(gmail|yahoo|outlook|hotmail|rediffmail|protonmail|icloud|zoho)\.com$/i);
  if (freeMailMatch) return signals; // Already covered by spoof_free_webmail_recruiter

  const emailDomain = emailLower.split('@')[1] || '';
  const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const companyWords = companyName.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  const primaryWord = companyWords[0] || '';

  const domainMatchesFull = emailDomain.includes(companySlug);
  const domainMatchesPrimary = primaryWord.length >= 3 && emailDomain.includes(primaryWord);

  if (emailDomain && !domainMatchesFull && !domainMatchesPrimary && companySlug.length >= 3) {
    signals.push({
      id: 'spoof_domain_mismatch',
      category: 'domain_spoofing',
      severity: 'high',
      title: 'Sender Email Domain Does Not Match Claimed Employer',
      evidence: `Sender: ${emailLower} | Company: ${companyName}`,
      explanation: `The recruiter's email domain (${emailDomain}) does not correlate with the company name (${companyName}), which strongly indicates impersonation.`,
      scoreContribution: 20
    });
  }

  return signals;
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. SCAN ENGINE & RISK SCORING
// ═══════════════════════════════════════════════════════════════════════════

function runForensicScan(input) {
  const { offerText = '', senderEmail = null, companyName = null, roleTitle = null, url = null } = input;
  const combinedText = [offerText, senderEmail, url].filter(Boolean).join('\n');
  const detectedSignals = [];

  // 1. Evaluate Rule Matrix
  for (const rule of RULES) {
    const match = combinedText.match(rule.pattern);
    if (match) {
      const matchIndex = match.index || 0;
      const start = Math.max(0, matchIndex - 35);
      const end = Math.min(combinedText.length, matchIndex + match[0].length + 35);
      const rawSnippet = combinedText.substring(start, end).replace(/[\r\n]+/g, ' ').trim();
      const evidence = `${start > 0 ? '...' : ''}${rawSnippet}${end < combinedText.length ? '...' : ''}`;

      detectedSignals.push({
        id: rule.id,
        category: rule.category,
        severity: rule.severity,
        title: rule.title,
        evidence,
        explanation: rule.explanation,
        scoreContribution: rule.scoreContribution
      });
    }
  }

  // 2. Evaluate Domain Mismatch against claimed company
  const extracted = extractEntities(combinedText, { companyName, roleTitle, senderEmail, url });
  if (extracted.senderEmail && extracted.companyName) {
    const mismatchSignals = checkDomainMismatch(extracted.senderEmail, extracted.companyName);
    detectedSignals.push(...mismatchSignals);
  }

  // 3. Score Breakdown by Category
  let financialTrapScore = 0;
  let domainSpoofingScore = 0;
  let processAnomalyScore = 0;

  for (const s of detectedSignals) {
    if (s.category === 'financial_trap') financialTrapScore += s.scoreContribution;
    else if (s.category === 'domain_spoofing') domainSpoofingScore += s.scoreContribution;
    else if (s.category === 'process_anomaly') processAnomalyScore += s.scoreContribution;
  }

  // Compute composite score (clamped to 0 - 100)
  const rawSum = financialTrapScore + domainSpoofingScore + processAnomalyScore;
  const compositeScore = Math.min(100, Math.max(0, rawSum));

  // Determine Verdict
  let verdict = 'VERIFIED / LOW RISK';
  if (compositeScore >= 60 || detectedSignals.some(s => s.severity === 'critical')) {
    verdict = 'HIGH RISK / LIKELY SCAM';
  } else if (compositeScore >= 30) {
    verdict = 'CAUTION / UNVERIFIED';
  }

  // Recommended Actions
  const recommendedActions = [];
  if (verdict === 'HIGH RISK / LIKELY SCAM') {
    recommendedActions.push('CEASE ALL CONTACT: Do not send any funds, gift cards, cryptocurrency, or mobile check deposits.');
    recommendedActions.push('DO NOT SHARE SENSITIVE DATA: Withhold Social Security, banking credentials, and ID documents.');
    recommendedActions.push('INDEPENDENT VERIFICATION: Contact the company\'s official talent acquisition team using their public website careers portal.');
    recommendedActions.push('REPORT FRAUD: File a complaint with the FTC (reportfraud.ftc.gov) or your national cybercrime reporting authority.');
  } else if (verdict === 'CAUTION / UNVERIFIED') {
    recommendedActions.push('REQUEST VERIFICATION: Send the official verification template to the employer\'s published HR directory.');
    recommendedActions.push('CROSS-REFERENCE LISTING: Confirm this specific requisition ID and role is active on major job boards (Indeed, LinkedIn).');
    recommendedActions.push('REQUEST LIVE VIDEO INTERVIEW: Never accept employment without meeting the hiring manager via authenticated enterprise conferencing.');
  } else {
    recommendedActions.push('PROCEED SAFELY: Follow standard career onboarding practices.');
    recommendedActions.push('CONFIRM DETAILS: Ensure written contract matches all verbal salary and benefits agreements before signing.');
  }

  return {
    scanId: `scan_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date().toISOString(),
    verdict,
    riskScore: compositeScore,
    breakdown: {
      financialTrapScore: Math.min(50, financialTrapScore),
      domainSpoofingScore: Math.min(35, domainSpoofingScore),
      processAnomalyScore: Math.min(35, processAnomalyScore),
      totalScore: compositeScore
    },
    redFlags: detectedSignals.map(s => ({
      flag: s.title,
      severity: s.severity,
      category: s.category,
      evidence: s.evidence,
      explanation: s.explanation,
      scoreContribution: s.scoreContribution
    })),
    extractedEntities: extracted,
    recommendedActions
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. CLI INTERFACE
// ═══════════════════════════════════════════════════════════════════════════

function parseArgs(args) {
  let file = null;
  let text = null;
  let useStdin = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--file' || arg === '-f') {
      file = args[++i];
    } else if (arg === '--text' || arg === '-t') {
      text = args[++i];
    } else if (arg === '--stdin') {
      useStdin = true;
    } else if (!arg.startsWith('-') && !text) {
      text = arg;
    }
  }

  return { file, text, useStdin };
}

function readStdin() {
  return new Promise((resolve, reject) => {
    if (process.stdin.isTTY) {
      resolve('');
      return;
    }
    let data = '';
    process.stdin.setEncoding('utf-8');
    process.stdin.on('data', chunk => { data += chunk; });
    process.stdin.on('end', () => resolve(data.trim()));
    process.stdin.on('error', reject);
  });
}

function tryParseJson(raw) {
  try {
    const obj = JSON.parse(raw);
    if (typeof obj === 'object' && obj !== null) {
      return {
        offerText: obj.offerText || obj.text || obj.offer || '',
        senderEmail: obj.senderEmail || obj.email || null,
        companyName: obj.companyName || obj.company || null,
        roleTitle: obj.roleTitle || obj.role || obj.title || null,
        url: obj.url || obj.link || null
      };
    }
  } catch {
    // Treat as plain text
  }
  return { offerText: raw };
}

async function main() {
  try {
    const { file, text, useStdin } = parseArgs(process.argv.slice(2));
    let rawContent = '';

    if (file) {
      const resolved = path.resolve(file);
      if (!fs.existsSync(resolved)) {
        throw new Error(`File not found: ${resolved}`);
      }
      rawContent = fs.readFileSync(resolved, 'utf-8').trim();
    } else if (text) {
      rawContent = text;
    } else {
      rawContent = await readStdin();
    }

    if (!rawContent) {
      const usageDoc = {
        error: true,
        message: 'No input provided for analysis.',
        usage: [
          'node scanOffer.js --text "Pasted offer text..."',
          'node scanOffer.js --file path/to/offer.txt',
          'echo \'{"offerText":"..."}\' | node scanOffer.js --stdin'
        ]
      };
      process.stderr.write(JSON.stringify(usageDoc, null, 2) + '\n');
      process.exit(1);
    }

    const parsedInput = tryParseJson(rawContent);
    const result = runForensicScan(parsedInput);

    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    process.exit(0);
  } catch (err) {
    process.stderr.write(JSON.stringify({ error: true, message: err.message }, null, 2) + '\n');
    process.exit(1);
  }
}

main();
