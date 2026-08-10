import React from 'react';
import { CheckCircle2, AlertCircle, HelpCircle, XCircle } from 'lucide-react';
import { ClaimItem } from '../types';

interface ClaimsTableProps {
  claims: ClaimItem[];
}

export const ClaimsTable: React.FC<ClaimsTableProps> = ({ claims }) => {
  if (!claims || claims.length === 0) {
    return (
      <p className="text-xs text-slate-500 italic p-3 text-center bg-slate-950 rounded-xl">
        No individual atomic claims were extracted from this content.
      </p>
    );
  }

  const getStatusBadge = (status: ClaimItem['status']) => {
    switch (status) {
      case 'Verified True':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified True
          </span>
        );
      case 'Partially True':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <AlertCircle className="w-3.5 h-3.5" />
            Partially True
          </span>
        );
      case 'Unverified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            <HelpCircle className="w-3.5 h-3.5" />
            Unverified
          </span>
        );
      case 'False':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
            <XCircle className="w-3.5 h-3.5" />
            False Claim
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-900/80 border-b border-slate-800 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            <th className="p-3 pl-4">Extracted Claim</th>
            <th className="p-3 w-36">Fact Rating</th>
            <th className="p-3 pr-4">Evidence / Reasoning</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60 text-xs">
          {claims.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
              <td className="p-3 pl-4 font-medium text-slate-200">
                "{item.claim}"
              </td>
              <td className="p-3 whitespace-nowrap">
                {getStatusBadge(item.status)}
              </td>
              <td className="p-3 pr-4 text-slate-400 leading-relaxed">
                {item.evidence}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
