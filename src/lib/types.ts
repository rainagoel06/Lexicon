import type { LanguageResult } from "@/lib/nlp/language";
export type { LanguageResult };

export type SentimentLabel = "Positive" | "Negative" | "Neutral";

export interface HiddenSignal {
  label: string;
  type: "positive" | "negative" | "warning" | "info";
  description: string;
}

export interface ResultExplanation {
  summary: string;
  factors: { name: string; impact: string; weight: number }[];
}

export interface SentimentResult {
  label: SentimentLabel;
  confidence: number; // 0-100
  scores: {
    positive: number;
    negative: number;
    neutral: number;
  };
  matchedPositive: string[];
  matchedNegative: string[];
  hiddenSignals: HiddenSignal[];
  explanation: ResultExplanation;
}

export interface TopicResult {
  topic: string;
  confidence: number; // 0-100
  keywords: string[];
  distribution: { topic: string; score: number }[];
  hiddenSignals: HiddenSignal[];
  explanation: ResultExplanation;
}

export interface SpamResult {
  label: "Spam" | "Not Spam";
  probability: number; // 0-100
  reasons: string[];
  triggers: string[];
  hiddenSignals: HiddenSignal[];
  explanation: ResultExplanation;
}

export interface FingerprintDnaSegment {
  label: string;
  score: number; // 0-100
  color: string;
  description: string;
}

export interface TextFingerprint {
  hash: string; // e.g. "LXC-8F32A9"
  archetype: string; // e.g. "Analytical Commentary"
  archetypeDescription: string;
  dna: FingerprintDnaSegment[];
  traits: string[];
  wordEntropy: number; // 0 - 100
  readingGradeLevel: string; // e.g. "Grade 9 (High School)"
}

export interface TransformationChange {
  type: "added" | "removed" | "kept" | "transformed";
  text: string;
  detail?: string;
}

export interface TransformationStep {
  id: string;
  title: string;
  description: string;
  before: string;
  after: string;
  changes: TransformationChange[];
}

export interface TextStatistics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  uniqueWords: number;
  sentences: number;
  avgWordLength: number;
  avgSentenceLength: number;
  lexicalDiversity: number; // unique / total
  readingTimeSeconds: number;
  stopwordCount: number;
}

export interface TextProcessingResult {
  original: string;
  cleaned: string;
  tokens: string[];
  tokensNoStopwords: string[];
  lemmas: string[];
  keywords: { word: string; count: number; score: number }[];
  statistics: TextStatistics;
  transformationSteps: TransformationStep[];
}

export interface AnalysisResult {
  id: string;
  userId?: string;
  text: string;
  title: string;
  createdAt: string; // ISO
  sentiment: SentimentResult;
  topic: TopicResult;
  spam: SpamResult;
  language: LanguageResult;
  fingerprint?: TextFingerprint;
  processing: TextProcessingResult;
  source: "manual" | "dataset";
  datasetName?: string;
}

export interface DatasetRow {
  id: string;
  index: number;
  text: string;
  sentiment: SentimentLabel;
  sentimentConfidence: number;
  topic: string;
  spamLabel: "Spam" | "Not Spam";
  spamProbability: number;
  wordCount: number;
}

export interface DatasetSummary {
  id: string;
  userId?: string;
  fileName: string;
  createdAt: string;
  totalRows: number;
  textColumn: string;
  rows: DatasetRow[];
  sentimentBreakdown: Record<SentimentLabel, number>;
  spamBreakdown: Record<"Spam" | "Not Spam", number>;
  topicBreakdown: Record<string, number>;
}
