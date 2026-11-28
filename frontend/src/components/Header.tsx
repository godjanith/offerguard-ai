import { ShieldCheck, Activity } from 'lucide-react';

export const Header = () => {
  return (
    <header className="border-b border-gray-800 bg-[#0B0F19]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              OfferGuard <span className="text-cyan-400 text-sm font-mono px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800">AI</span>
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-2 text-xs text-gray-400 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-full">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Inspection Engine Active</span>
          </div>
          <span className="text-xs text-gray-500 font-mono hidden md:inline">
            v1.0.0
          </span>
        </div>
      </div>
    </header>
  );
};