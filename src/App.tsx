import React, { useState } from 'react';
import { Header } from './components/Header';
import { NewsInput } from './components/NewsInput';
import { AnalysisResults } from './components/AnalysisResults';
import { DetailModal } from './components/DetailModal';
import { CodePlaygroundModal } from './components/CodePlaygroundModal';
import { HistoryModal } from './components/HistoryModal';
import { ReportModal } from './components/ReportModal';
import { AnalysisResult } from './types';
import { ShieldCheck, Cpu, Search, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

// Initial default scan result so the app shows a rich working interface on boot
const DEFAULT_INITIAL_RESULT: AnalysisResult = {
  id: 'demo-scan-1',
  timestamp: new Date().toISOString(),
  truthScore: 12,
  verdict: 'FABRICATED_FAKE',
  confidence: 96,
  headline: 'Scientists Confirm Drinking Boiling Vinegar Daily Instantly Prevents All Viruses',
  originalInput: 'A shock report circulating on social media claims that a group of anonymous scientists have discovered that drinking two cups of boiling vinegar every morning creates an impenetrable acidic shield in the human stomach...',
  inputType: 'sample',
  summary: 'Fabricated medical claim. Drinking boiling vinegar causes severe esophageal burns and internal chemical trauma with zero antiviral protection.',
  explanation: 'This viral social media claim lacks peer-reviewed clinical data, official medical endorsement, or biological plausibility. Major health organizations including WHO and the CDC explicitly warn against consuming boiling liquids or corrosive acids to prevent viral infections.',
  claims: [
    {
      claim: 'Boiling vinegar creates an acidic shield that kills viruses in human stomach',
      status: 'False',
      evidence: 'Stomach acid (pH 1.5-3.5) is already naturally highly acidic. Consuming hot vinegar does not destroy respiratory viral particles in the lung or nasal passages.'
    },
    {
      claim: 'Health officials are hiding this cure to protect pharmaceutical profits',
      status: 'False',
      evidence: 'Classic conspiracy framing used to evade scientific peer review and accountability.'
    }
  ],
  linguisticAnalysis: {
    clickbaitScore: 92,
    sensationalismScore: 88,
    biasRating: 'Heavy Sensationalist / Panic Framing',
    fallaciesDetected: ['Appeal to Fear', 'Conspiracy Fallacy', 'False Cause']
  },
  redFlags: [
    'Anonymous unverified scientific source',
    'Dangerous medical advice promoting physical injury',
    'Conspiracy theory blaming health authorities'
  ],
  greenFlags: [],
  recommendations: [
    'Do not ingest boiling liquids or unapproved home remedies.',
    'Consult verified medical guidelines from health authorities before sharing.'
  ],
  groundingSources: [
    { title: 'World Health Organization - Mythbusters', uri: 'https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters' },
    { title: 'CDC Public Health Guidelines', uri: 'https://www.cdc.gov' }
  ],
  modelUsed: 'gemini-3.6-flash with Search Fact-Check Grounding'
};

export default function App() {
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(DEFAULT_INITIAL_RESULT);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [history, setHistory] = useState<AnalysisResult[]>([DEFAULT_INITIAL_RESULT]);

  // Modal open states
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState<boolean>(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);

  const handleAnalyze = async (payload: {
    text?: string;
    url?: string;
    imageBase64?: string;
    strictness: string;
    inputType: 'text' | 'url' | 'image' | 'sample';
  }) => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await response.json();

      if (json.success && json.data) {
        const newResult: AnalysisResult = {
          id: `scan-${Date.now()}`,
          timestamp: json.timestamp || new Date().toISOString(),
          truthScore: json.data.truthScore ?? 50,
          verdict: json.data.verdict || 'UNSUBSTANTIATED',
          confidence: json.data.confidence ?? 80,
          headline: json.data.headline || payload.text?.substring(0, 60) || 'Analyzed News Story',
          originalInput: payload.text || payload.url || 'Screenshot image upload',
          inputType: payload.inputType,
          summary: json.data.summary || 'Fact-checking analysis complete.',
          explanation: json.data.explanation || 'Result calculated via Gemini fact-checking engine.',
          claims: json.data.claims || [],
          linguisticAnalysis: json.data.linguisticAnalysis || {
            clickbaitScore: 30,
            sensationalismScore: 30,
            biasRating: 'Neutral',
            fallaciesDetected: [],
          },
          redFlags: json.data.redFlags || [],
          greenFlags: json.data.greenFlags || [],
          recommendations: json.data.recommendations || ['Verify sources independently.'],
          groundingSources: json.groundingSources || [],
          modelUsed: json.modelUsed || 'gemini-3.6-flash',
        };

        setCurrentResult(newResult);
        setHistory((prev) => [newResult, ...prev]);
      } else {
        alert(`Analysis Error: ${json.error || 'Failed to process request.'}`);
      }
    } catch (err: any) {
      console.error('API Error:', err);
      alert(`Network/Server error: ${err.message || 'Could not connect to analysis service.'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white pb-16">
      
      {/* Top Navigation Bar */}
      <Header
        onOpenCodeModal={() => setIsCodeModalOpen(true)}
        onOpenHistoryModal={() => setIsHistoryModalOpen(true)}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        historyCount={history.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Metric Bar / Subheader Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Fact Engine</div>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                Active <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">AI Model</div>
              <div className="text-xs font-bold text-white">Gemini 3.6 Flash</div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Web Grounding</div>
              <div className="text-xs font-bold text-white">Live Search API</div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium">Developer Mode</div>
              <button
                onClick={() => setIsCodeModalOpen(true)}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
              >
                Code Playground →
              </button>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <section id="input-section">
          <NewsInput onAnalyze={handleAnalyze} isLoading={isLoading} />
        </section>

        {/* Results Dashboard Section */}
        {currentResult && (
          <section id="results-section">
            <AnalysisResults
              result={currentResult}
              onOpenDetailModal={() => setIsDetailModalOpen(true)}
              onOpenCodeModal={() => setIsCodeModalOpen(true)}
            />
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>
          Fake News Detector • Powered by Google AI Studio & Gemini 3.6 Flash Fact-Checking Grounding
        </p>
        <p className="text-[11px] text-slate-600 mt-1">
          Designed for media literacy, computational journalism research, and fact verification.
        </p>
      </footer>

      {/* ALL WORKING MODALS */}
      <DetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        result={currentResult}
      />

      <CodePlaygroundModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        historyList={history}
        onSelectHistory={(item) => setCurrentResult(item)}
        onClearHistory={() => {
          setHistory([]);
          alert('Scan history cleared.');
        }}
      />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />

    </div>
  );
}
