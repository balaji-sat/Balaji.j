import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  Sparkles, 
  Upload, 
  X, 
  ArrowRight, 
  SlidersHorizontal,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { SAMPLE_ARTICLES } from '../data/samples';
import { SampleArticle } from '../types';

interface NewsInputProps {
  onAnalyze: (data: {
    text?: string;
    url?: string;
    imageBase64?: string;
    strictness: string;
    inputType: 'text' | 'url' | 'image' | 'sample';
  }) => void;
  isLoading: boolean;
}

export const NewsInput: React.FC<NewsInputProps> = ({ onAnalyze, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'text' | 'url' | 'image' | 'samples'>('text');
  const [textInput, setTextInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [strictness, setStrictness] = useState<string>('standard');
  const [selectedSample, setSelectedSample] = useState<SampleArticle | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleSelect = (sample: SampleArticle) => {
    setSelectedSample(sample);
    setTextInput(sample.content);
    setActiveTab('text');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === 'text' && !textInput.trim()) {
      alert('Please enter or paste the news headline/article text to analyze.');
      return;
    }
    if (activeTab === 'url' && !urlInput.trim()) {
      alert('Please enter a news article URL.');
      return;
    }
    if (activeTab === 'image' && !selectedImage) {
      alert('Please upload an article screenshot or photo to analyze.');
      return;
    }

    onAnalyze({
      text: activeTab === 'text' ? textInput : undefined,
      url: activeTab === 'url' ? urlInput : undefined,
      imageBase64: activeTab === 'image' ? selectedImage || undefined : undefined,
      strictness,
      inputType: selectedSample ? 'sample' : activeTab,
    });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl backdrop-blur-sm">
      
      {/* Input Type Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800 mb-5">
        <div className="flex items-center space-x-1 sm:space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => { setActiveTab('text'); setSelectedSample(null); }}
            className={`flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'text'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Text / Headline</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('url'); setSelectedSample(null); }}
            className={`flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'url'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <LinkIcon className="w-4 h-4" />
            <span>Article URL</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('image'); setSelectedSample(null); }}
            className={`flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'image'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Screenshot OCR</span>
          </button>
        </div>

        {/* Quick Sample Selector Drawer Toggle */}
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'samples' ? 'text' : 'samples')}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Quick Preset Samples</span>
        </button>
      </div>

      {/* Preset Samples Accordion / Grid */}
      {activeTab === 'samples' && (
        <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-amber-500/20">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Select a Sample News Story to Test Fact-Checker
            </h3>
            <button
              onClick={() => setActiveTab('text')}
              className="text-xs text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {SAMPLE_ARTICLES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleSampleSelect(sample)}
                className="text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span className="font-semibold text-indigo-400">{sample.category}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-medium ${
                    sample.type === 'Real News' ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-800' :
                    sample.type === 'Fake News' ? 'bg-rose-900/40 text-rose-300 border border-rose-800' :
                    'bg-amber-900/40 text-amber-300 border border-amber-800'
                  }`}>
                    {sample.type}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-200 group-hover:text-amber-300 line-clamp-2">
                  {sample.title}
                </h4>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Form Fields */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* TAB 1: Text Input */}
        {activeTab === 'text' && (
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                News Headline or Article Excerpt
              </label>
              {selectedSample && (
                <span className="text-xs text-amber-400 font-medium flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Preset: {selectedSample.title.substring(0, 30)}...
                </span>
              )}
            </div>
            <textarea
              rows={5}
              value={textInput}
              onChange={(e) => {
                setTextInput(e.target.value);
                if (selectedSample) setSelectedSample(null);
              }}
              placeholder="Paste the news text, statement, or headline you want to fact-check (e.g. 'Breaking: Scientists confirm drinking boiling vinegar daily prevents all viruses...')"
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl p-3.5 text-slate-100 text-sm placeholder-slate-500 outline-none resize-y transition-all"
            />
          </div>
        )}

        {/* TAB 2: URL Input */}
        {activeTab === 'url' && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              News Website Article URL
            </label>
            <div className="relative">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example-news-site.com/article/123"
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl py-3 pl-10 pr-4 text-slate-100 text-sm placeholder-slate-500 outline-none transition-all"
              />
              <LinkIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-slate-400" />
              Our AI engine will perform web verification on the domain and statement context.
            </p>
          </div>
        )}

        {/* TAB 3: Image / Screenshot Upload */}
        {activeTab === 'image' && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Upload Article Screenshot / Social Post Photo
            </label>
            
            {selectedImage ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 p-2 max-h-64 flex justify-center items-center">
                <img
                  src={selectedImage}
                  alt="Article preview"
                  className="max-h-56 object-contain rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/90 text-slate-300 hover:text-white hover:bg-rose-600 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-800 hover:border-indigo-500/60 bg-slate-950/60 hover:bg-slate-950 rounded-xl p-8 text-center cursor-pointer transition-all group"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 group-hover:scale-110 transition-all mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-300 group-hover:text-indigo-300">
                  Click or drag image screenshot here
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Supports JPG, PNG, WEBP (Max 5MB). AI OCR will extract text & claims automatically.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Options Row: Strictness & Submit Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Strictness Level dropdown */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-medium text-slate-400 whitespace-nowrap">Strictness:</span>
            <select
              value={strictness}
              onChange={(e) => setStrictness(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 px-2.5 py-1.5 outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="standard">Standard Fact-Checking</option>
              <option value="strict">Strict & Forensic (Deep Claim Check)</option>
              <option value="satire_focus">Satire & Parody Sensitive</option>
            </select>
          </div>

          {/* Submit Analyze Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Scanning Fact Engines & Web Grounding...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Detect Fake News & Fact-Check</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
};
