import { AlertCircle, FileSearch } from 'lucide-react';
import type { DetectedSignal } from '../types/scan';

interface EvidenceCardProps {
  signals: DetectedSignal[];
}

export const EvidenceCard = ({ signals }: EvidenceCardProps) => {
  if (signals.length === 0) {
    return (
      <div className="p-6 bg-gray-900/60 border border-gray-800 rounded-2xl text-center">
        <p className="text-sm text-gray-400">
          No explicit red flags or fraudulent patterns detected in the rule-based verification phase.
        </p>
      </div>
    );
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-950 text-red-300 border-red-800';
      case 'high':
        return 'bg-orange-950 text-orange-300 border-orange-800';
      case 'medium':
        return 'bg-amber-950 text-amber-300 border-amber-800';
      default:
        return 'bg-gray-800 text-gray-300 border-gray-700';
    }
  };

  return (
    <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center space-x-2.5 border-b border-gray-800 pb-3">
        <FileSearch className="w-5 h-5 text-cyan-400" />
        <h3 className="text-base font-bold text-white tracking-wide">
          Detected Red Flags & Evidence ({signals.length})
        </h3>
      </div>

      <div className="space-y-3.5">
        {signals.map((signal) => (
          <div
            key={signal.id}
            className="p-4 bg-gray-950/80 border border-gray-800 rounded-xl space-y-2 hover:border-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-semibold text-sm text-gray-200 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                {signal.title}
              </span>
              <div className="flex items-center space-x-2">
                <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded border ${getSeverityBadge(signal.severity)}`}>
                  {signal.severity}
                </span>
                <span className="text-xs font-mono text-cyan-400">
                  +{signal.scoreContribution} pts
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-[#070A10] border border-gray-800/80 font-mono text-xs text-amber-200/90 break-words">
              <span className="text-gray-500 select-none mr-1.5">Evidence:</span>
              "{signal.evidence}"
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              {signal.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};