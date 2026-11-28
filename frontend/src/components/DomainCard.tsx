import { Globe, ShieldCheck, AlertTriangle } from 'lucide-react';
import type { DomainInfo } from '../types/scan';

interface DomainCardProps {
  domainInfo: DomainInfo | null;
}

export const DomainCard = ({ domainInfo }: DomainCardProps) => {
  if (!domainInfo) return null;

  const isVeryNew = domainInfo.status === 'VERY_NEW';
  const isRecent = domainInfo.status === 'RECENT';

  return (
    <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <div className="flex items-center space-x-2.5">
          <Globe className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-white tracking-wide">
            Domain Registration Intelligence
          </h3>
        </div>
        <span className="text-xs font-mono text-gray-400">
          Source: Official RDAP
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 bg-gray-950/80 border border-gray-800 rounded-xl">
          <span className="text-[11px] font-mono text-gray-400 block mb-1">Target Host</span>
          <span className="text-sm font-semibold text-gray-200 font-mono truncate block">
            {domainInfo.domain}
          </span>
        </div>

        <div className="p-3 bg-gray-950/80 border border-gray-800 rounded-xl">
          <span className="text-[11px] font-mono text-gray-400 block mb-1">Transport Security</span>
          <div className="flex items-center space-x-1.5">
            {domainInfo.isHttps ? (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-emerald-400">HTTPS Verified</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">HTTP / Unencrypted</span>
              </>
            )}
          </div>
        </div>

        <div className="p-3 bg-gray-950/80 border border-gray-800 rounded-xl">
          <span className="text-[11px] font-mono text-gray-400 block mb-1">Registration Age</span>
          <span
            className={`text-sm font-semibold font-mono ${
              isVeryNew
                ? 'text-red-400'
                : isRecent
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}
          >
            {domainInfo.ageFormatted}
          </span>
        </div>
      </div>
    </div>
  );
};