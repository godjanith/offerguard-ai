import { AlertCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-[#070A10] text-gray-500 text-xs py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 text-gray-400 bg-gray-900/60 border border-gray-800 px-3 py-1 rounded-md">
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
          <span>
            <strong>Disclaimer:</strong> OfferGuard AI produces a decision-support risk indicator, not a definitive legal or statistical guarantee of fraud.
          </span>
        </div>
        <p>© 2026 OfferGuard AI • Built for PromptWars × Gen AI Club</p>
      </div>
    </footer>
  );
};