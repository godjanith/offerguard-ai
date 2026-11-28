import { useState } from 'react';
import { FileText, Globe, Search, Sparkles, Check, AlertTriangle } from 'lucide-react';

interface ScannerProps {
  onScan: (payload: { text?: string; url?: string }) => void;
  isLoading: boolean;
}

export const DEMO_SCAM = `Congratulations! You have been selected for the position of Junior Software Developer. To complete your onboarding and receive your office laptop, you must pay ₹4,999 as a refundable equipment verification fee within 24 hours. Send your bank account details, PAN, and identity card directly to the HR manager on WhatsApp (+91-9876543210). Failure to pay will result in immediate forfeiture of this offer.`;

export const DEMO_LEGIT = `Thank you for completing the interview rounds for the Associate Engineer role at Acme Corp. We are pleased to extend an offer with a starting base salary of $85,000 per year. Please review the enclosed formal offer package on our official careers portal at https://careers.acme-corp.com/offers. No fee or financial deposit is required at any point in our onboarding process. Reply via your candidate portal by next Friday.`;

export const Scanner = ({ onScan, isLoading }: ScannerProps) => {
  const [activeTab, setActiveTab] = useState<'text' | 'url'>('text');
  const [offerText, setOfferText] = useState('');
  const [offerUrl, setOfferUrl] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (activeTab === 'text') {
      const trimmed = offerText.trim();
      if (!trimmed) {
        setValidationError('Please paste offer text, an email, or a recruitment message.');
        return;
      }
      if (trimmed.length < 20) {
        setValidationError('Offer text is too short. Please provide at least 20 characters for meaningful analysis.');
        return;
      }
      onScan({ text: trimmed });
    } else {
      const trimmedUrl = offerUrl.trim();
      if (!trimmedUrl) {
        setValidationError('Please enter a website or job posting URL.');
        return;
      }
      try {
        const parsed = new URL(trimmedUrl);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          setValidationError('Only HTTP and HTTPS URLs are accepted for safe scanning.');
          return;
        }
      } catch {
        setValidationError('Please enter a valid URL (e.g., https://example-careers.com/job).');
        return;
      }
      onScan({ url: trimmedUrl });
    }
  };

  const loadPreset = (type: 'scam' | 'legit') => {
    setValidationError(null);
    if (type === 'scam') {
      setActiveTab('text');
      setOfferText(DEMO_SCAM);
    } else {
      setActiveTab('text');
      setOfferText(DEMO_LEGIT);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-gray-900/80 border border-gray-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md">
      {/* Input Mode Tabs */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-5">
        <div className="flex space-x-2 bg-gray-950 p-1 rounded-xl border border-gray-800">
          <button
            type="button"
            onClick={() => { setActiveTab('text'); setValidationError(null); }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === 'text'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Offer Text / Message</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('url'); setValidationError(null); }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === 'url'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Job URL / Domain</span>
          </button>
        </div>

        {/* Demo Presets for Judges */}
        <div className="hidden sm:flex items-center space-x-2">
          <span className="text-xs text-gray-500 font-mono">Demo Presets:</span>
          <button
            type="button"
            onClick={() => loadPreset('scam')}
            className="flex items-center space-x-1 text-xs px-2.5 py-1 rounded bg-red-950/60 border border-red-800 text-red-300 hover:bg-red-900/60 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-red-400" />
            <span>Try Demo Scam</span>
          </button>
          <button
            type="button"
            onClick={() => loadPreset('legit')}
            className="flex items-center space-x-1 text-xs px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300 hover:bg-emerald-900/60 transition-colors"
          >
            <Check className="w-3 h-3 text-emerald-400" />
            <span>Try Demo Legit</span>
          </button>
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleScanSubmit} className="space-y-4">
        {activeTab === 'text' ? (
          <div>
            <label htmlFor="offer-text" className="block text-xs font-medium text-gray-300 mb-2">
              Paste Job Offer, Appointment Letter, or Recruitment Chat Message:
            </label>
            <textarea
              id="offer-text"
              rows={6}
              value={offerText}
              onChange={(e) => setOfferText(e.target.value)}
              placeholder="e.g., Congratulations! You have been selected. Pay ₹4,999 for laptop verification before joining..."
              className="w-full bg-[#070A10] border border-gray-700/80 rounded-xl p-3.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-sans transition-all resize-none"
            />
          </div>
        ) : (
          <div>
            <label htmlFor="offer-url" className="block text-xs font-medium text-gray-300 mb-2">
              Enter Job Posting URL or Employer Domain:
            </label>
            <div className="relative">
              <input
                id="offer-url"
                type="text"
                value={offerUrl}
                onChange={(e) => setOfferUrl(e.target.value)}
                placeholder="https://example-careers.com/job/software-intern"
                className="w-full bg-[#070A10] border border-gray-700/80 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono transition-all"
              />
            </div>
          </div>
        )}

        {/* Validation Error Message */}
        {validationError && (
          <div className="flex items-center space-x-2 text-xs text-red-400 bg-red-950/40 border border-red-800/80 px-3.5 py-2.5 rounded-lg">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Mobile Demo Preset Row */}
        <div className="flex sm:hidden items-center justify-between pt-1">
          <span className="text-xs text-gray-500">Presets:</span>
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={() => loadPreset('scam')}
              className="text-xs px-2.5 py-1 rounded bg-red-950/60 border border-red-800 text-red-300"
            >
              Scam Preset
            </button>
            <button
              type="button"
              onClick={() => loadPreset('legit')}
              className="text-xs px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300"
            >
              Legit Preset
            </button>
          </div>
        </div>

        {/* Scan Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm tracking-wide shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-[0.99]"
          >
            <Search className="w-4 h-4" />
            <span>{isLoading ? 'Inspecting Offer...' : 'Analyze Offer for Threats'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};