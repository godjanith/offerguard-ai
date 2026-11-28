import { CheckCircle2, Lock } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="text-center pt-10 pb-8 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-800/80 text-cyan-300 text-xs font-medium mb-6">
        <Lock className="w-3.5 h-3.5 text-cyan-400" />
        <span>PromptWars × Gen AI Club Hackathon Edition</span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">
        Scan Before <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">You Trust</span>
      </h1>

      <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-6">
        Protect yourself against fraudulent job offers, fake appointment letters, pay-for-laptop traps, and recruitment phishing with deep signal analysis and AI intelligence.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-400">
        <div className="flex items-center space-x-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Payment Trap Detection</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Domain Age Intelligence</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Deterministic Threat Index</span>
        </div>
      </div>
    </section>
  );
};