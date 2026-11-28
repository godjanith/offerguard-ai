import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { Scanner } from './components/Scanner';
import { LoadingSteps } from './components/LoadingSteps';
import { RiskGauge } from './components/RiskGauge';
import { EvidenceCard } from './components/EvidenceCard';
import { DomainCard } from './components/DomainCard';
import { AIExplanation } from './components/AIExplanation';
import { ScanHistory, type HistoryItem } from './components/ScanHistory';
import { scanOffer } from './services/api';
import type { ScanResult } from './types/scan';
import { RotateCcw, AlertTriangle } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('offerguard_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('offerguard_history', JSON.stringify(history));
  }, [history]);

  const handleScan = async (payload: { text?: string; url?: string }) => {
    setIsLoading(true);
    setLoadingStep(0);
    setScanResult(null);
    setScanError(null);

    const progressTimer = setInterval(() => {
      setLoadingStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 700);

    try {
      const result = await scanOffer(payload);
      setLoadingStep(4);
      setTimeout(() => {
        clearInterval(progressTimer);
        setScanResult(result);
        setIsLoading(false);

        // Record anonymized scan metadata
        const newHistoryItem: HistoryItem = {
          scanId: result.scanId,
          timestamp: result.timestamp,
          score: result.score,
          riskLevel: result.riskLevel,
          target: payload.url ? payload.url : `Offer Text (${payload.text?.slice(0, 32)}...)`,
          signalCount: result.signals.length
        };
        setHistory((prev) => [newHistoryItem, ...prev.slice(0, 9)]);
      }, 500);
    } catch (err: unknown) {
      clearInterval(progressTimer);
      setIsLoading(false);
      const message = err instanceof Error ? err.message : 'Analysis failed. Please verify the backend connection.';
      setScanError(message);
    }
  };

  const handleReset = () => {
    setScanResult(null);
    setScanError(null);
    setLoadingStep(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-gray-100">
      <Header />
      <main className="flex-1 py-4">
        <Hero />
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          {isLoading && <LoadingSteps currentStep={loadingStep} />}

          {scanError && !isLoading && (
            <div className="p-4 bg-red-950/60 border border-red-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-red-300">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 text-red-400" />
                <span>{scanError}</span>
              </div>
              <button
                onClick={handleReset}
                className="px-3 py-1.5 text-xs bg-red-900/60 hover:bg-red-800 text-white rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {!isLoading && !scanResult && (
            <>
              <Scanner onScan={handleScan} isLoading={isLoading} />
              <ScanHistory history={history} onClear={() => setHistory([])} />
            </>
          )}

          {!isLoading && scanResult && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">
                  Scan Reference ID: {scanResult.scanId}
                </span>
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-xs text-gray-300 hover:text-white hover:border-gray-700 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Scan Another Offer</span>
                </button>
              </div>

              <RiskGauge
                score={scanResult.score}
                riskLevel={scanResult.riskLevel}
                breakdown={scanResult.scoreBreakdown}
              />

              <DomainCard domainInfo={scanResult.domainInfo} />
              <EvidenceCard signals={scanResult.signals} />
              <AIExplanation analysis={scanResult.aiAnalysis} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;