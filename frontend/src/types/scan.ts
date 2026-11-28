export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type SignalCategory =
  | 'payment'
  | 'urgency'
  | 'sensitive_info'
  | 'domain'
  | 'url'
  | 'impersonation'
  | 'suspicious_wording';

export type SignalSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface DetectedSignal {
  id: string;
  category: SignalCategory;
  severity: SignalSeverity;
  title: string;
  evidence: string;
  explanation: string;
  scoreContribution: number;
}

export interface DomainInfo {
  domain: string;
  isHttps: boolean;
  ageDays: number | null;
  ageFormatted: string;
  status: 'ESTABLISHED' | 'RECENT' | 'VERY_NEW' | 'UNAVAILABLE';
  registrar?: string;
  createdDate?: string;
  error?: string;
}

export interface AIAnalysisResult {
  summary: string;
  aiRiskLevel: RiskLevel;
  socialEngineeringTactics: string[];
  recommendations: string[];
  suspiciousPhrases: string[];
}

export interface ScanResult {
  scanId: string;
  timestamp: string;
  score: number; // 0 to 100
  riskLevel: RiskLevel;
  signals: DetectedSignal[];
  domainInfo: DomainInfo | null;
  aiAnalysis: AIAnalysisResult;
  generalRecommendations: string[];
  scoreBreakdown: {
    ruleBasedScore: number;
    aiAssistedScore: number;
    totalScore: number;
  };
}

export interface ScanRequest {
  text?: string;
  url?: string;
}