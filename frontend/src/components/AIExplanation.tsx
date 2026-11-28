import { Bot, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { AIAnalysisResult } from '../types/scan';

interface AIExplanationProps {
  analysis: AIAnalysisResult;
}

export const AIExplanation = ({ analysis }: AIExplanationProps) => {
  return (
    <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div>
        <div className="flex items-center space-x-2.5 mb-3">
          <Bot className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-white tracking-wide">
            AI Threat Assessment & Analysis
          </h3>
        </div>
        <p className="text-sm text-gray-300 leading-relaxed bg-gray-950/60 p-4 rounded-xl border border-gray-800 font-sans">
          {analysis.summary}
        </p>
      </div>

      {analysis.socialEngineeringTactics.length > 0 && (
        <div>
          <h4 className="text-xs font-mono uppercase text-gray-400 mb-2.5 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-orange-400" />
            Social Engineering Techniques Identified
          </h4>
          <div className="flex flex-wrap gap-2">
            {analysis.socialEngineeringTactics.map((tactic, idx) => (
              <span
                key={idx}
                className="text-xs font-mono px-3 py-1 bg-cyan-950/40 border border-cyan-800 text-cyan-300 rounded-lg"
              >
                {tactic}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="text-xs font-mono uppercase text-emerald-400 mb-3 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Recommended Safety Next Steps
        </h4>
        <div className="space-y-2">
          {analysis.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-2.5 text-xs sm:text-sm text-gray-300 bg-gray-950/40 p-3 rounded-xl border border-gray-800/80"
            >
              <span className="text-emerald-400 font-bold select-none">✓</span>
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};