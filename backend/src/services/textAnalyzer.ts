import { DetectedSignal } from '../types/scan.js';

interface SignalRule {
  id: string;
  category: DetectedSignal['category'];
  severity: DetectedSignal['severity'];
  title: string;
  pattern: RegExp;
  explanation: string;
  scoreContribution: number;
}

const RULES: SignalRule[] = [
  // 1. PAYMENT DEMANDS
  {
    id: 'pay_laptop_equip',
    category: 'payment',
    severity: 'critical',
    title: 'Upfront Laptop / Equipment Fee Demand',
    pattern: /(?:pay|deposit|transfer|send)\s*(?:₹|\$|rs\.?|inr|usd)?\s*\d+[\d,]*\s*(?:for|towards)?\s*(?:laptop|equipment|asset|device|courier|delivery|verification)/i,
    explanation: 'Legitimate employers supply necessary work equipment at their own expense and never mandate upfront candidate deposits.',
    scoreContribution: 40
  },
  {
    id: 'pay_registration_train',
    category: 'payment',
    severity: 'critical',
    title: 'Mandatory Registration / Training Fee',
    pattern: /(?:registration|training|processing|onboarding|documentation|interview)\s*(?:fee|charge|deposit|amount|cost)/i,
    explanation: 'Reputable organizations do not charge candidates fees for training, application processing, or onboarding.',
    scoreContribution: 30
  },
  {
    id: 'pay_generic_fee',
    category: 'payment',
    severity: 'high',
    title: 'Mandatory Upfront Financial Payment',
    pattern: /(?:pay|transfer|send|deposit)\s*(?:₹|\$|rs\.?|inr|usd)?\s*\d+[\d,]*\s*(?:fee|amount|charges?|money)/i,
    explanation: 'Any upfront financial charge required as a prerequisite for recruitment is a significant indicator of employment fraud.',
    scoreContribution: 35
  },
  {
    id: 'pay_upi_crypto_gift',
    category: 'payment',
    severity: 'high',
    title: 'Irreversible / Informal Payment Method',
    pattern: /(?:upi|googlepay|gpay|phonepe|paytm|crypto|bitcoin|usdt|gift\s*card|steam\s*card)/i,
    explanation: 'Scammers frequently request untraceable or peer-to-peer payment methods to evade institutional fraud reversals.',
    scoreContribution: 25
  },
  {
    id: 'pay_refundable_trap',
    category: 'payment',
    severity: 'high',
    title: '"100% Refundable Deposit" Hook',
    pattern: /(?:refundable|refunded\s*(?:after|with|on)\s*(?:first|joining|month)|security\s*deposit)/i,
    explanation: 'Claiming a fee is "100% refundable" is a classic psychological pretext to lower the victim\'s risk perception.',
    scoreContribution: 20
  },

  // 2. URGENCY & HIGH PRESSURE TACTICS
  {
    id: 'urgency_strict_deadline',
    category: 'urgency',
    severity: 'medium',
    title: 'Artificial Short-Window Deadline',
    pattern: /(?:within\s*(?:24|12|48)\s*hours|offer\s*expires\s*(?:today|tonight|soon)|immediate\s*joining|immediate\s*acceptance)/i,
    explanation: 'High-pressure deadlines are engineered to induce panic and prevent candidates from conducting due diligence or consulting peers.',
    scoreContribution: 15
  },
  {
    id: 'urgency_limited_seats',
    category: 'urgency',
    severity: 'low',
    title: 'Artificial Scarcity / Limited Slots',
    pattern: /(?:limited\s*(?:seats|slots|openings)|first\s*come\s*first\s*serve|hurry\s*up)/i,
    explanation: 'Corporate recruitment operates on merit screening rather than timed race quotas.',
    scoreContribution: 10
  },

  // 3. SENSITIVE CREDENTIALS & IDENTITY HARVESTING
  {
    id: 'sensitive_banking_otp',
    category: 'sensitive_info',
    severity: 'critical',
    title: 'Request for Banking PIN, OTP, or Passwords',
    pattern: /(?:otp|one\s*time\s*password|atm\s*pin|upi\s*pin|cvv|net\s*banking\s*password)/i,
    explanation: 'No legitimate employer or recruiter will ever ask for financial PINs, CVV codes, or temporary verification passwords.',
    scoreContribution: 35
  },
  {
    id: 'sensitive_identity_docs',
    category: 'sensitive_info',
    severity: 'high',
    title: 'Premature Identity Document Collection',
    pattern: /(?:aadhaar|pan\s*card|passport\s*copy|social\s*security|ssn|driving\s*licen[sc]e)/i,
    explanation: 'Requesting government ID numbers over informal channels before formal, verified contract signing is a common identity theft vector.',
    scoreContribution: 20
  },

  // 4. SUSPICIOUS COMMUNICATION CHANNELS
  {
    id: 'comm_chat_recruitment',
    category: 'impersonation',
    severity: 'high',
    title: 'Direct WhatsApp / Telegram Hiring Channel',
    pattern: /(?:whatsapp|telegram|signal|viber)\s*(?:group|contact|hr|\+?\d{10,12})/i,
    explanation: 'Conducting entire hiring processes solely through messaging apps like WhatsApp or Telegram without corporate email verification is a prime indicator of impersonation.',
    scoreContribution: 20
  },
  {
    id: 'comm_free_email_domain',
    category: 'impersonation',
    severity: 'medium',
    title: 'Free Webmail Recruiter Address',
    pattern: /[a-zA-Z0-9._%+-]+@(gmail|yahoo|outlook|hotmail|rediffmail)\.com/i,
    explanation: 'Authentic enterprise talent teams contact candidates using corporate domain email addresses, not free public webmail accounts.',
    scoreContribution: 15
  }
];

export const analyzeOfferText = (text: string): DetectedSignal[] => {
  const detectedSignals: DetectedSignal[] = [];

  for (const rule of RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      const matchIndex = match.index || 0;
      const start = Math.max(0, matchIndex - 30);
      const end = Math.min(text.length, matchIndex + match[0].length + 30);
      const rawSnippet = text.substring(start, end).trim();
      const evidence = `${start > 0 ? '...' : ''}${rawSnippet}${end < text.length ? '...' : ''}`;

      detectedSignals.push({
        id: rule.id,
        category: rule.category,
        severity: rule.severity,
        title: rule.title,
        evidence: evidence,
        explanation: rule.explanation,
        scoreContribution: rule.scoreContribution
      });
    }
  }

  return detectedSignals;
};