import { CheckCircle2, Loader2 } from 'lucide-react';

interface LoadingStepsProps {
  currentStep: number;
}

const steps = [
  "Validating and sanitizing input...",
  "Extracting payment, urgency, & identity signals...",
  "Querying domain RDAP registry & age profile...",
  "Running secure Google Gemini contextual analysis...",
  "Synthesizing Scam Threat Index & evidence breakdown..."
];

export const LoadingSteps = ({ currentStep }: LoadingStepsProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-gray-900/90 border border-cyan-500/30 rounded-2xl shadow-2xl backdrop-blur-xl">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-white tracking-wide">
          Inspecting Offer for Fraud Indicators
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          Running multi-layer verification across rule engines, domain registers, and AI
        </p>
      </div>

      <div className="space-y-3.5">
        {steps.map((label, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div
              key={idx}
              className={`flex items-center space-x-3 text-sm p-3 rounded-xl transition-all duration-300 ${
                isCurrent
                  ? 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-200'
                  : isDone
                  ? 'bg-gray-800/40 border border-gray-800 text-gray-300'
                  : 'text-gray-600 border border-transparent'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              ) : isCurrent ? (
                <Loader2 className="w-5 h-5 text-cyan-400 animate-spin flex-shrink-0" />
              ) : (
                <div className="w-5 h-5 rounded-full border border-gray-700 flex-shrink-0" />
              )}
              <span className={`font-mono text-xs sm:text-sm ${isCurrent ? 'font-semibold text-cyan-300' : ''}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};