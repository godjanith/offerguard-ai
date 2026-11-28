import { DetectedSignal } from '../types/scan.js';

const SUSPICIOUS_TLDS = new Set([
  '.xyz', '.top', '.work', '.click', '.loan', '.fit', '.gq', '.cf', '.tk', '.ml', '.buzz', '.monster'
]);

const BRAND_KEYWORDS = [
  'google', 'amazon', 'microsoft', 'apple', 'meta', 'netflix', 'paypal',
  'infosys', 'tcs', 'wipro', 'accenture', 'deloitte', 'careers', 'hr-portal'
];

export const analyzeUrlStructure = (rawUrl: string): { hostname: string; signals: DetectedSignal[] } => {
  const signals: DetectedSignal[] = [];
  let parsed: URL;

  try {
    parsed = new URL(rawUrl);
  } catch {
    return { hostname: '', signals };
  }

  const hostname = parsed.hostname.toLowerCase();

  // 1. IP-address based URL
  const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipPattern.test(hostname)) {
    signals.push({
      id: 'url_raw_ip',
      category: 'url',
      severity: 'critical',
      title: 'Direct IP-Address Hostname',
      evidence: hostname,
      explanation: 'Legitimate employers host recruitment portals under registered corporate domains, not raw numeric IP addresses.',
      scoreContribution: 25
    });
  }

  // 2. High-risk or abusive TLD
  const hasSuspiciousTld = Array.from(SUSPICIOUS_TLDS).some((tld) => hostname.endsWith(tld));
  if (hasSuspiciousTld) {
    signals.push({
      id: 'url_suspicious_tld',
      category: 'url',
      severity: 'high',
      title: 'High-Abuse Top-Level Domain (TLD)',
      evidence: hostname,
      explanation: 'This URL utilizes a generic top-level domain frequently associated with low-cost, disposable phishing campaigns.',
      scoreContribution: 15
    });
  }

  // 3. Brand look-alike / typosquatting compound keywords
  const matchedBrands = BRAND_KEYWORDS.filter((brand) => hostname.includes(brand));
  const hyphenCount = (hostname.match(/-/g) || []).length;

  if (matchedBrands.length > 0 && (hyphenCount >= 2 || hasSuspiciousTld)) {
    signals.push({
      id: 'url_typosquat_pattern',
      category: 'url',
      severity: 'high',
      title: 'Brand Impersonation / Typosquatting Pattern',
      evidence: hostname,
      explanation: 'The domain name combines known corporate brand keywords with hyphens and alternative extensions to imitate official portals.',
      scoreContribution: 20
    });
  }

  // 4. Excessive subdomain depth (e.g. login.careers.verify.legitcompany.phish.com)
  const domainParts = hostname.split('.');
  if (domainParts.length > 4) {
    signals.push({
      id: 'url_excessive_subdomains',
      category: 'url',
      severity: 'medium',
      title: 'Excessive Subdomain Stacking',
      evidence: hostname,
      explanation: 'Multiple nested subdomains are often constructed to push deceptive brand tokens into mobile browser address bars.',
      scoreContribution: 10
    });
  }

  // 5. Unencrypted HTTP Protocol
  if (parsed.protocol === 'http:') {
    signals.push({
      id: 'url_insecure_http',
      category: 'url',
      severity: 'medium',
      title: 'Insecure Unencrypted Protocol (HTTP)',
      evidence: parsed.protocol,
      explanation: 'Legitimate recruitment and applicant portals require HTTPS encryption to secure candidate data in transit.',
      scoreContribution: 15
    });
  }

  return { hostname, signals };
};