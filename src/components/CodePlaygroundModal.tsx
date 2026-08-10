import React, { useState } from 'react';
import { X, Code2, Copy, Check, Play, Terminal, Sparkles, FileCode, Cpu, Sliders } from 'lucide-react';
import { CODE_TEMPLATES } from '../data/codeTemplates';

interface CodePlaygroundModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodePlaygroundModal: React.FC<CodePlaygroundModalProps> = ({ isOpen, onClose }) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('express-ts');
  const [copied, setCopied] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'code' | 'playground'>('code');

  // Playground Test State
  const [testInput, setTestInput] = useState<string>(
    'BREAKING: Scientists confirm drinking boiling vinegar daily prevents all viral infections.'
  );
  const [customPrompt, setCustomPrompt] = useState<string>(
    'Strictly evaluate headline for medical accuracy, fake claims, and clickbait tone.'
  );
  const [temperature, setTemperature] = useState<number>(0.1);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentTemplate = CODE_TEMPLATES.find((t) => t.id === selectedTemplateId) || CODE_TEMPLATES[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentTemplate.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunTestCode = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/test-code-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          codeSnippet: customPrompt,
          testInput: testInput,
          modelConfig: { temperature, model: 'gemini-3.6-flash' },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setTestResult(data.result);
      } else {
        setTestResult(`Error: ${data.error || 'Execution failed'}`);
      }
    } catch (err: any) {
      setTestResult(`Network/API Error: ${err.message}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">Detection Code & Model Playground</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">
                  Interactive Dev Mode
                </span>
              </div>
              <p className="text-xs text-slate-400">
                View detection algorithms, Python/TS source code, and run custom test calls.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Navigation Bar: View Source Code vs Live Playground */}
        <div className="flex items-center justify-between px-5 py-2.5 bg-slate-950/70 border-b border-slate-800 text-xs">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveSubTab('code')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSubTab === 'code'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>Source Code Snippets</span>
            </button>

            <button
              onClick={() => setActiveSubTab('playground')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                activeSubTab === 'playground'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Live Test Playground</span>
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800">
                Run
              </span>
            </button>
          </div>

          {activeSubTab === 'code' && (
            <button
              onClick={handleCopyCode}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium cursor-pointer transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Snippet</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto flex-1">
          
          {/* TAB 1: CODE SNIPPETS */}
          {activeSubTab === 'code' && (
            <div className="space-y-4">
              
              {/* Template Selectors */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {CODE_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedTemplateId === tpl.id
                        ? 'bg-slate-800 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase text-indigo-400 font-semibold">
                      {tpl.language}
                    </div>
                    <div className="text-xs font-bold truncate mt-0.5">{tpl.title}</div>
                  </button>
                ))}
              </div>

              {/* Template Description */}
              <p className="text-xs text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                <strong className="text-slate-200">{currentTemplate.title}:</strong> {currentTemplate.description}
              </p>

              {/* Code Box */}
              <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs text-indigo-200 p-4 max-h-[50vh] overflow-x-auto leading-relaxed">
                <pre>{currentTemplate.code}</pre>
              </div>
            </div>
          )}

          {/* TAB 2: LIVE PLAYGROUND */}
          {activeSubTab === 'playground' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              
              {/* Controls Column */}
              <div className="md:col-span-5 space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-indigo-400" /> Detection Test Parameters
                </h4>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Test Headline / News Excerpt:</label>
                  <textarea
                    rows={3}
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Custom System Fact-Check Instruction:</label>
                  <textarea
                    rows={3}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Model Temperature:</span>
                    <span className="font-mono font-bold text-indigo-300">{temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>

                <button
                  onClick={handleRunTestCode}
                  disabled={isTesting}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-md cursor-pointer disabled:opacity-50"
                >
                  {isTesting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Executing API Test...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Execute Code Test on Server</span>
                    </>
                  )}
                </button>
              </div>

              {/* Output Response Terminal Column */}
              <div className="md:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col min-h-[300px]">
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-850">
                  <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                    <Terminal className="w-4 h-4" /> Server Response Log
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">JSON Output</span>
                </div>

                <div className="flex-1 font-mono text-xs text-slate-300 bg-slate-900/80 p-3 rounded-lg border border-slate-850 overflow-auto max-h-[350px]">
                  {testResult ? (
                    <pre className="whitespace-pre-wrap text-emerald-300">{testResult}</pre>
                  ) : (
                    <p className="text-slate-500 italic text-center pt-10">
                      Click "Execute Code Test on Server" to evaluate your custom prompt and headline in real-time.
                    </p>
                  )}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
          >
            Close Playground
          </button>
        </div>

      </div>
    </div>
  );
};
