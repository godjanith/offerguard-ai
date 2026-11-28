import { Router, Request, Response, NextFunction } from 'express';
import { scanLimiter } from '../middleware/rateLimit.js';
import { validateScanInput } from '../middleware/validation.js';
import { analyzeOfferText } from '../services/textAnalyzer.js';
import { analyzeUrlStructure } from '../services/urlAnalyzer.js';
import { getDomainIntelligence } from '../services/domainService.js';
import { analyzeWithGemini } from '../services/gemini.js';
import { DetectedSignal, DomainInfo, RiskLevel, ScanResult } from '../types/scan.js';

const router = Router();

router.post(
  '/',
  scanLimiter,
  validateScanInput,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { text, url } = req.body;
      const signals: DetectedSignal[] = [];
      let domainInfo: DomainInfo | null = null;

      // 1. Text Analysis (if provided)
      if (text) {
        const textSignals = analyzeOfferText(text);
        signals.push(...textSignals);
      }

      // 2. URL Analysis & Domain Intelligence (if provided or if a link is extracted from text)
      let targetUrl = url;
      if (!targetUrl && text) {
        const urlMatch = text.match(/https?:\/\/[^\s]+/i);
        if (urlMatch) targetUrl = urlMatch[0];
      }

      if (targetUrl) {
        const urlAnalysis = analyzeUrlStructure(targetUrl);
        signals.push(...urlAnalysis.signals);

        // Fetch live RDAP domain intelligence safely
        domainInfo = await getDomainIntelligence(targetUrl);

        // Add domain age risk signal if registration is very new (< 30 days)
        if (domainInfo.status === 'VERY_NEW' && domainInfo.ageDays !== null) {
          signals.push({
            id: 'domain_very_new',
            category: 'domain',
            severity: 'critical',
            title: 'Extremely New Domain Registration',
            evidence: `${domainInfo.domain} (${domainInfo.ageFormatted})`,
            explanation: 'The domain was registered fewer than 30 days ago. Disposable, recently registered domains are a primary indicator of phishing setups.',
            scoreContribution: 25
          });
        } else if (domainInfo.status === 'RECENT' && domainInfo.ageDays !== null) {
          signals.push({
            id: 'domain_recent',
            category: 'domain',
            severity: 'medium',
            title: 'Recently Created Domain',
            evidence: `${domainInfo.domain} (${domainInfo.ageFormatted})`,
            explanation: 'The domain is less than 6 months old and has not yet established an institutional web reputation.',
            scoreContribution: 10
          });
        }
      }

      // 3. Gemini AI Semantic Contextual Analysis
      const contentToAnalyze = [
        text ? `OFFER TEXT:\n${text}` : '',
        targetUrl ? `OFFER URL:\n${targetUrl}` : '',
        domainInfo ? `DOMAIN REGISTRATION INFO:\nDomain: ${domainInfo.domain}, Status: ${domainInfo.status}, Age: ${domainInfo.ageFormatted}` : ''
      ].filter(Boolean).join('\n\n');

      const aiResult = await analyzeWithGemini(contentToAnalyze);

      // 4. Deterministic Multi-Layer Risk Engine
      // Rule-based signals contribution
      const ruleBasedSum = signals.reduce((sum, s) => sum + s.scoreContribution, 0);

      // Gemini AI contribution (capped at 25 points to ensure explainability)
      let aiScoreComponent = 0;
      if (aiResult.aiRiskLevel === 'CRITICAL') aiScoreComponent = 25;
      else if (aiResult.aiRiskLevel === 'HIGH') aiScoreComponent = 18;
      else if (aiResult.aiRiskLevel === 'MEDIUM') aiScoreComponent = 10;

      // Final clamp to 0-100 range
      const totalScore = Math.min(100, Math.max(0, ruleBasedSum + aiScoreComponent));

      let finalRiskLevel: RiskLevel = 'LOW';
      if (totalScore >= 80) finalRiskLevel = 'CRITICAL';
      else if (totalScore >= 60) finalRiskLevel = 'HIGH';
      else if (totalScore >= 30) finalRiskLevel = 'MEDIUM';

      const scanResult: ScanResult = {
        scanId: `scan_${Date.now()}`,
        timestamp: new Date().toISOString(),
        score: totalScore,
        riskLevel: finalRiskLevel,
        signals,
        domainInfo,
        aiAnalysis: aiResult,
        generalRecommendations: aiResult.recommendations,
        scoreBreakdown: {
          ruleBasedScore: Math.min(75, ruleBasedSum),
          aiAssistedScore: aiScoreComponent,
          totalScore
        }
      };

      return res.status(200).json({
        success: true,
        scan: scanResult
      });
    } catch (error) {
      return next(error);
    }
  }
);

export default router;