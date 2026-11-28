import { History, ShieldAlert, ShieldCheck, Trash2 } from 'lucide-react';
import type { RiskLevel } from '../types/scan';

export interface HistoryItem {
  scanId: string;
  timestamp: string;
  score: number;
  riskLevel: RiskLevel;
  target: string;
  signalCount: number;
}

interface ScanHistoryProps {
  history: HistoryItem[];
  onClear: () => void;
}

export const ScanHistory = ({ history, onClear }: ScanHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-5 shadow-lg mt-8">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-cyan-400" />
          <h4 className="text-sm font-semibold text-gray-200">
            Recent Inspection Audit Trail ({history.length})
          </h4>
        </div>
        <button
          onClick={onClear}
          className="flex items-center space-x-1 text-xs text-gray-500 hover:text-red-400 transition-colors"
          title="Clear audit logs"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Logs</span>
        </button>
      </div>

      <div className="space-y-2">
        {history.slice(0, 5).map((item) => {
          const isCritical = item.riskLevel === 'CRITICAL' || item.riskLevel === 'HIGH';
          return (
            <div
              key={item.scanId}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-950/60 border border-gray-800/80 text-xs"
            >
              <div className="flex items-center space-x-3">
                {isCritical ? (
                  <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                )}
                <div>
                  <span className="font-mono text-gray-300 block truncate max-w-xs sm:max-w-md">
                    {item.target}
                  </span>
                  <span className="text-[11px] text-gray-500">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {item.signalCount} signals flagged
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span
                  className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] border ${
                    isCritical
                      ? 'bg-red-950 text-red-300 border-red-800'
                      : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  }`}
                >
                  {item.score}% {item.riskLevel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-[10px] text-gray-500 text-center mt-3 font-mono">
        🔒 Privacy Shield: Raw candidate text is scrubbed immediately post-analysis. Only anonymized telemetry is cached.
      </p>
    </div>
  );
};