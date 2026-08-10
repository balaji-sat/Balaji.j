import React from 'react';
import { X, Printer, ShieldCheck, AlertCircle, FileText, CheckCircle2, XCircle } from 'lucide-react';
import { AnalysisResult } from '../types';
import { TruthGauge } from './TruthGauge';
import { ClaimsTable } from './ClaimsTable';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AnalysisResult | null;
}

export const DetailModal: React.FC<DetailModalProps> = ({ isOpen, onClose, result }) => {
  if (!isOpen || !result) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Full Fact-Check Inspection Report</h3>
              <p className="text-xs text-slate-400 font-mono">Report ID: {result.id} • {new Date(result.timestamp).toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Export PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm">
          
          {/* Top Headline Banner */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="text-xs font-semibold text-slate-400 uppercase mb-1">Target Statement / Article Headline</div>
            <h2 className="text-lg font-bold text-white">"{result.headline}"</h2>
          </div>

          {/* Truth Gauge & Executive Verdict */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
            <div className="md:col-span-4 flex justify-center">
              <TruthGauge score={result.truthScore} size={160} />
            </div>
            <div className="md:col-span-8 space-y-3">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Executive Verdict</span>
                <p className="text-base font-bold text-white mt-1">{result.verdict.replace('_', ' ')}</p>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {result.explanation}
              </p>
            </div>
          </div>

          {/* Claims Detailed Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Detailed Claims Fact-Check Matrix</h4>
            <ClaimsTable claims={result.claims} />
          </div>

          {/* Linguistic Markers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Linguistic Analysis</span>
              <div className="flex justify-between text-xs py-1 border-b border-slate-850">
                <span>Clickbait Rating:</span>
                <span className="font-mono font-bold text-amber-400">{result.linguisticAnalysis.clickbaitScore}%</span>
              </div>
              <div className="flex justify-between text-xs py-1 border-b border-slate-850">
                <span>Sensationalism Index:</span>
                <span className="font-mono font-bold text-amber-400">{result.linguisticAnalysis.sensationalismScore}%</span>
              </div>
              <div className="flex justify-between text-xs py-1">
                <span>Ideological Bias:</span>
                <span className="font-semibold text-indigo-300">{result.linguisticAnalysis.biasRating}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Detection Metadata</span>
              <div className="flex justify-between text-xs py-1 border-b border-slate-850">
                <span>Engine Model:</span>
                <span className="font-mono text-indigo-400">{result.modelUsed || 'Gemini 3.6 Flash'}</span>
              </div>
              <div className="flex justify-between text-xs py-1 border-b border-slate-850">
                <span>Confidence Score:</span>
                <span className="font-mono text-emerald-400">{result.confidence}%</span>
              </div>
              <div className="flex justify-between text-xs py-1">
                <span>Input Type:</span>
                <span className="uppercase text-slate-300">{result.inputType}</span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 space-y-1">
            <span className="text-xs font-bold text-indigo-400 uppercase">Fact-Checker Guidance</span>
            <ul className="list-disc list-inside text-xs text-indigo-200 space-y-1">
              {result.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
          >
            Close Inspection Report
          </button>
        </div>

      </div>
    </div>
  );
};
