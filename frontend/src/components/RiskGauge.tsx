import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import type { RiskLevel } from '../types/scan';

interface RiskGaugeProps {
  score: number;
  riskLevel: RiskLevel;
  breakdown: {
    ruleBasedScore: number;
    aiAssistedScore: number;
    totalScore: number;
  };
}

export const RiskGauge = ({ score, riskLevel, breakdown }: RiskGaugeProps) => {
  const getTheme = () => {
    switch (riskLevel) {
      case 'CRITICAL':
        return {
          textColor: 'text-red-400',
          borderColor: 'border-red-500/50',
          bgColor: 'bg-red-950/30',
          badgeBg: 'bg-red-950/80 text-red-300 border-red-800',
          icon: <ShieldAlert className="w-8 h-8 text-red-400" />
        };
      case 'HIGH':
        return {
          textColor: 'text-orange-400',
          borderColor: 'border-orange-500/50',
          bgColor: 'bg-orange-950/30',
          badgeBg: 'bg-orange-950/80 text-orange-300 border-orange-800',
          icon: <AlertTriangle className="w-8 h-8 text-orange-400" />
        };
      case 'MEDIUM':
        return {
          textColor: 'text-amber-400',
          borderColor: 'border-amber-500/50',
          bgColor: 'bg-amber-950/30',
          badgeBg: 'bg-amber-950/80 text-amber-300 border-amber-800',
          icon: <AlertTriangle className="w-8 h-8 text-amber-400" />
        };
      case 'LOW':
      default:
        return {
          textColor: 'text-emerald-400',
          borderColor: 'border-emerald-500/50',
          bgColor: 'bg-emerald-950/30',
          badgeBg: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
          icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />
        };
    }
  };

  const theme = getTheme();

  return (
    <div className={`p-6 sm:p-8 rounded-2xl border ${theme.borderColor} ${theme.bgColor} backdrop-blur-xl shadow-2xl`}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-6 text-center md:text-left">
          <div className="p-4 rounded-2xl bg-gray-950/60 border border-gray-800 shadow-inner">
            {theme.icon}
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-5xl sm:text-6xl font-black font-mono tracking-tight ${theme.textColor}`}>
                {score}%
              </span>
              <span className="text-xs uppercase font-mono text-gray-400 tracking-wider">
                Threat Index
              </span>
            </div>
            <div className="mt-2 flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${theme.badgeBg}`}>
                {riskLevel} RISK
              </span>
              <span className="text-xs text-gray-400">
                • {score >= 60 ? 'Requires extreme caution' : score >= 30 ? 'Suspicious indicators detected' : 'Standard indicators normal'}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full md:w-auto bg-gray-950/70 border border-gray-800/80 p-4 rounded-xl text-xs space-y-2">
          <div className="text-gray-400 font-mono font-medium border-b border-gray-800 pb-1.5 flex justify-between gap-6">
            <span>SCORING ATTRIBUTION</span>
            <span className="text-gray-500">TRANSPARENT RULES</span>
          </div>
          <div className="flex justify-between items-center text-gray-300">
            <span>Deterministic Heuristic Rules:</span>
            <span className="font-mono text-cyan-400">+{breakdown.ruleBasedScore} pts</span>
          </div>
          <div className="flex justify-between items-center text-gray-300">
            <span>AI Contextual Assessment:</span>
            <span className="font-mono text-cyan-400">+{breakdown.aiAssistedScore} pts</span>
          </div>
          <div className="border-t border-gray-800 pt-1.5 flex justify-between items-center font-bold text-gray-200">
            <span>Scam Threat Index:</span>
            <span className={`font-mono ${theme.textColor}`}>{breakdown.totalScore} / 100</span>
          </div>
        </div>
      </div>
    </div>
  );
};