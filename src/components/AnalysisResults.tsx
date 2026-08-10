import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ShieldX, 
  Info, 
  ExternalLink, 
  Code2, 
  Maximize2, 
  Share2, 
  Gauge, 
  Flame, 
  Scale, 
  Flag,
  FileCheck
} from 'lucide-react';
import { AnalysisResult } from '../types';
import { TruthGauge } from './TruthGauge';
import { ClaimsTable } from './ClaimsTable';

interface AnalysisResultsProps {
  result: AnalysisResult;
  onOpenDetailModal: () => void;
  onOpenCodeModal: () => void;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({
  result,
  onOpenDetailModal,
  onOpenCodeModal,
}) => {
  const getVerdictStyle = (verdict: AnalysisResult['verdict']) => {
    switch (verdict) {
      case 'VERIFIED_REAL':
        return {
          label: 'VERIFIED AUTHENTIC NEWS',
          bg: 'bg-emerald-950/60 border-emerald-800 text-emerald-300',
          icon: CheckCircle2,
          color: 'text-emerald-400',
        };
      case 'MOSTLY_TRUE':
        return {
          label: 'MOSTLY TRUE (MINOR CONTEXT MISSING)',
          bg: 'bg-emerald-950/40 border-emerald-800 text-emerald-300',
          icon: CheckCircle2,
          color: 'text-emerald-300',
        };
      case 'MISLEADING':
        return {
          label: 'MISLEADING / DECEPTIVE FRAMING',
          bg: 'bg-amber-950/60 border-amber-800 text-amber-300',
          icon: AlertTriangle,
          color: 'text-amber-400',
        };
      case 'SATIRE_PARODY':
        return {
          label: 'SATIRE / PARODY CONTENT',
          bg: 'bg-indigo-950/60 border-indigo-800 text-indigo-300',
          icon: Info,
          color: 'text-indigo-400',
        };
      case 'UNSUBSTANTIATED':
        return {
          label: 'UNSUBSTANTIATED / UNVERIFIED CLAIM',
          bg: 'bg-slate-900 border-slate-700 text-slate-300',
          icon: Info,
          color: 'text-slate-400',
        };
      case 'FABRICATED_FAKE':
      default:
        return {
          label: 'FABRICATED FAKE NEWS / DISINFORMATION',
          bg: 'bg-rose-950/60 border-rose-800 text-rose-300',
          icon: ShieldX,
          color: 'text-rose-400',
        };
    }
  };

  const verdictStyle = getVerdictStyle(result.verdict);
  const VerdictIcon = verdictStyle.icon;

  const handleCopyReport = () => {
    const textToCopy = `[Fake News Detection Report]
Headline: ${result.headline}
Truth Score: ${result.truthScore}%
Verdict: ${result.verdict}
Summary: ${result.summary}
Model: ${result.modelUsed || 'AI Fact-Checker'}`;
    navigator.clipboard.writeText(textToCopy);
    alert('Report summary copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Main Summary & Score Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-sm">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${verdictStyle.bg}`}>
                <VerdictIcon className={`w-4 h-4 ${verdictStyle.color}`} />
                {verdictStyle.label}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Confidence: {result.confidence}%
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white leading-snug mt-2">
              "{result.headline}"
            </h2>
          </div>

          {/* Quick Action Modal Triggers */}
          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={onOpenDetailModal}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Deep Inspection Modal</span>
            </button>

            <button
              onClick={onOpenCodeModal}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Coding Playground</span>
            </button>

            <button
              onClick={handleCopyReport}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs transition-all cursor-pointer"
              title="Copy Summary"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Middle Grid: Truth Gauge & Summary Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 items-center">
          
          <div className="md:col-span-4 flex justify-center border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-4">
            <TruthGauge score={result.truthScore} size={180} />
          </div>

          <div className="md:col-span-8 space-y-3">
            <div>
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-indigo-400" /> Fact-Check Executive Summary
              </h3>
              <p className="text-sm font-medium text-slate-200 leading-relaxed">
                {result.summary}
              </p>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850">
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-slate-100">AI Context Analysis:</strong> {result.explanation}
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* 2. Key Claims Breakdown Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Flag className="w-4 h-4 text-indigo-400" /> Extracted Claim-by-Claim Verification
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            {result.claims.length} claims analyzed
          </span>
        </div>
        <ClaimsTable claims={result.claims} />
      </div>

      {/* 3. Linguistic & Bias Analysis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Clickbait Index */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-indigo-400" /> Clickbait Score
            </span>
            <span className="font-mono font-bold text-white">
              {result.linguisticAnalysis.clickbaitScore}%
            </span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
            <div 
              className={`h-full transition-all duration-500 ${
                result.linguisticAnalysis.clickbaitScore > 60 ? 'bg-rose-500' :
                result.linguisticAnalysis.clickbaitScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${result.linguisticAnalysis.clickbaitScore}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {result.linguisticAnalysis.clickbaitScore > 50 ? 'Exaggerated or misleading title framing.' : 'Standard journalistic title.'}
          </p>
        </div>

        {/* Sensationalism Index */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" /> Sensationalism
            </span>
            <span className="font-mono font-bold text-white">
              {result.linguisticAnalysis.sensationalismScore}%
            </span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
            <div 
              className={`h-full transition-all duration-500 ${
                result.linguisticAnalysis.sensationalismScore > 60 ? 'bg-rose-500' :
                result.linguisticAnalysis.sensationalismScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${result.linguisticAnalysis.sensationalismScore}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Emotional trigger words & panic tone level.
          </p>
        </div>

        {/* Ideological Bias Rating */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-semibold uppercase flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-purple-400" /> Ideological Bias
            </span>
          </div>
          <p className="text-sm font-bold text-white">
            {result.linguisticAnalysis.biasRating}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {result.linguisticAnalysis.fallaciesDetected.map((fallacy, i) => (
              <span key={i} className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                {fallacy}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* 4. Red Flags / Green Flags & Web Grounding */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Indicators */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Verification Indicators
          </h4>
          
          {result.redFlags && result.redFlags.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-rose-400 uppercase">Red Flags Detected:</span>
              <ul className="space-y-1">
                {result.redFlags.map((flag, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-rose-950/30 p-2 rounded-lg border border-rose-900/40">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.greenFlags && result.greenFlags.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase">Credibility Indicators:</span>
              <ul className="space-y-1">
                {result.greenFlags.map((flag, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-emerald-950/30 p-2 rounded-lg border border-emerald-900/40">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Web Grounding Citations */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Verified Web Grounding Sources</span>
            <span className="text-[10px] text-indigo-400 font-mono">Google Search API</span>
          </h4>

          {result.groundingSources && result.groundingSources.length > 0 ? (
            <div className="space-y-2">
              {result.groundingSources.map((source, idx) => (
                <a
                  key={idx}
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 text-xs text-indigo-300 hover:text-indigo-200 transition-all group"
                >
                  <span className="truncate pr-2 font-medium">{source.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 shrink-0" />
                </a>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <p className="text-xs text-slate-400">
                Cross-referenced with internal fact-checking heuristics and knowledge graph.
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-slate-800">
            <h5 className="text-[11px] font-bold text-slate-400 mb-1">Recommended Action:</h5>
            <p className="text-xs text-slate-300">
              {result.recommendations?.[0] || 'Verify with reputable national news wires before sharing on social media.'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
