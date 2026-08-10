import { CodeTemplate } from '../types';

export const CODE_TEMPLATES: CodeTemplate[] = [
  {
    id: 'express-ts',
    title: 'Express + Gemini SDK Detector (TypeScript)',
    language: 'typescript',
    description: 'Server-side API handler using @google/genai SDK with Google Search Fact-checking grounding.',
    code: `import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/analyze-news', async (req, res) => {
  const { text, url } = req.body;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: [
      { text: \`Analyze the news text for factual authenticity, bias, and clickbait:\n\${text}\` }
    ],
    config: {
      tools: [{ googleSearch: {} }], // Enable real-time Google Search fact-checking grounding
      temperature: 0.1,
      responseMimeType: 'application/json'
    }
  });

  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  res.json({
    result: JSON.parse(response.text || '{}'),
    webCitations: groundingChunks.map(c => c.web)
  });
});`
  },
  {
    id: 'python-nltk',
    title: 'Python NLP + Scikit-Learn Classifier',
    language: 'python',
    description: 'TF-IDF vectorizer + PassiveAggressiveClassifier or Logistic Regression model pipeline.',
    code: `import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import PassiveAggressiveClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

# Load dataset (Headline, Text, Label: REAL or FAKE)
df = pd.read_csv('news_dataset.csv')
X = df['text']
y = df['label']

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# TF-IDF Feature Extraction (Stop words removed, max_df=0.7)
tfidf_vectorizer = TfidfVectorizer(stop_words='english', max_df=0.7)
tfidf_train = tfidf_vectorizer.fit_transform(X_train)
tfidf_test = tfidf_vectorizer.transform(X_test)

# Train Classifier
pac = PassiveAggressiveClassifier(max_iter=50)
pac.fit(tfidf_train, y_train)

# Predict & Evaluate
y_pred = pac.predict(tfidf_test)
score = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {score * 100:.2f}%")

def predict_news(article_text):
    vec = tfidf_vectorizer.transform([article_text])
    prediction = pac.predict(vec)
    return prediction[0]`
  },
  {
    id: 'system-prompt',
    title: 'Fact-Checker System Prompt Engineering',
    language: 'prompt',
    description: 'Comprehensive system prompt defining strict truth evaluation rules, bias scoring, and claim isolation.',
    code: `You are an elite Investigative Journalism & Fact-Checking AI model.
Your objective is to determine if a given news headline, text excerpt, or image screenshot contains Fake News, Misleading Information, or Deceptive Framing.

### Evaluation Criteria:
1. ATOMIC CLAIM EXTRACTION: Break down the input into 3-5 distinct factual statements.
2. VERIFICATION GROUNDING: Cross-reference claims against verified scientific databases, official government statistics, and reputable international news wires (AP, Reuters, AFP, BBC).
3. LINGUISTIC STRESS TESTING:
   - Clickbait score (0-100%): Are titles exaggerated or sensationalized?
   - Sensationalism & Emotional Manipulation Index (0-100%): Does the article rely on panic, outrage, or hyperbolic language?
   - Ideological Bias: Evaluate if framing is Neutral, Moderate Partisan, or Extreme Propagandistic.
   - Logical Fallacies: Identify Appeal to Fear, Strawman, False Cause, or Cherry-Picking.

### Output JSON Schema:
{
  "truthScore": 0-100,
  "verdict": "VERIFIED_REAL" | "MOSTLY_TRUE" | "MISLEADING" | "SATIRE_PARODY" | "UNSUBSTANTIATED" | "FABRICATED_FAKE",
  "confidence": 0-100,
  "claims": [
    {"claim": "string", "status": "Verified True" | "Partially True" | "Unverified" | "False", "evidence": "string"}
  ],
  "linguisticAnalysis": {
    "clickbaitScore": 0-100,
    "sensationalismScore": 0-100,
    "biasRating": "string",
    "fallaciesDetected": ["string"]
  }
}`
  },
  {
    id: 'curl-example',
    title: 'cURL API Request Endpoint',
    language: 'curl',
    description: 'HTTP POST request for integrating Fake News Detection API into web or mobile apps.',
    code: `curl -X POST https://your-domain.com/api/analyze-news \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Breaking news: Scientists discover immediate cure for aging using daily vinegar intake.",
    "strictness": "high",
    "customPrompt": "Perform full claim verification"
  }'`
  }
];
