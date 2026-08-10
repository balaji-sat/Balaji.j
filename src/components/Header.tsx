import React from 'react';
import { ShieldAlert, Code2, History, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  onOpenCodeModal: () => void;
  onOpenHistoryModal: () => void;
  onOpenReportModal: () => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCodeModal,
  onOpenHistoryModal,
  onOpenReportModal,
  historyCount,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <ShieldAlert className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-white font-sans">
                FakeNews<span className="text-indigo-400">Detector</span>
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" /> AI v3.6
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Investigative Fact-Checking & Credibility Verification Engine
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Working Code Playground Modal Button */}
          <button
            onClick={onOpenCodeModal}
            className="flex items-center space-x-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-indigo-500/50 text-xs sm:text-sm font-medium transition-all shadow-sm group cursor-pointer"
            title="View Code & API Playground Modal"
          >
            <Code2 className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
            <span className="hidden md:inline">Code & Model</span>
            <span className="md:hidden">Code</span>
            <span className="px-1.5 py-0.2 text-[10px] font-mono bg-indigo-900/60 text-indigo-300 rounded border border-indigo-700">
              Dev
            </span>
          </button>

          {/* History Button */}
          <button
            onClick={onOpenHistoryModal}
            className="relative flex items-center space-x-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-medium transition-all cursor-pointer"
            title="Scan History"
          >
            <History className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold bg-indigo-600 text-white rounded-full">
                {historyCount}
              </span>
            )}
          </button>

          {/* Flag Fake News Modal Button */}
          <button
            onClick={onOpenReportModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs sm:text-sm font-medium transition-all cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span className="hidden sm:inline">Flag Fake Story</span>
          </button>
        </div>

      </div>
    </header>
  );
};
