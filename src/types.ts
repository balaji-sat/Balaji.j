export type VerdictType = 
  | 'VERIFIED_REAL' 
  | 'MOSTLY_TRUE' 
  | 'MISLEADING' 
  | 'SATIRE_PARODY' 
  | 'UNSUBSTANTIATED' 
  | 'FABRICATED_FAKE';

export interface ClaimItem {
  claim: string;
  status: 'Verified True' | 'Partially True' | 'Unverified' | 'False';
  evidence: string;
}

export interface LinguisticAnalysis {
  clickbaitScore: number;
  sensationalismScore: number;
  biasRating: string;
  fallaciesDetected: string[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  truthScore: number;
  verdict: VerdictType;
  confidence: number;
  headline: string;
  originalInput: string;
  inputType: 'text' | 'url' | 'image' | 'sample';
  summary: string;
  explanation: string;
  claims: ClaimItem[];
  linguisticAnalysis: LinguisticAnalysis;
  redFlags: string[];
  greenFlags: string[];
  recommendations: string[];
  groundingSources: GroundingSource[];
  modelUsed?: string;
}

export interface SampleArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  type: 'Real News' | 'Fake News' | 'Satire' | 'Clickbait';
  source: string;
  date: string;
}

export interface CodeTemplate {
  id: string;
  title: string;
  language: 'typescript' | 'python' | 'curl' | 'prompt';
  description: string;
  code: string;
}
