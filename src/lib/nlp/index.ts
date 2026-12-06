import { processText } from "./processing";
import { analyzeSentiment } from "./sentiment";
import { identifyTopic } from "./topic";
import { classifySpam } from "./spam";
import { detectLanguage } from "./language";
import { generateFingerprint } from "./fingerprint";
import type { AnalysisResult } from "@/lib/types";

export { processText, analyzeSentiment, identifyTopic, classifySpam, detectLanguage, generateFingerprint };

function makeId(): string {
  return `an_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function makeTitle(text: string): string {
  const trimmed = text.trim().replace(/\s+/g, " ");
  if (trimmed.length <= 60) return trimmed || "Untitled analysis";
  return trimmed.slice(0, 57) + "…";
}

export function runFullAnalysis(
  text: string,
  opts?: { source?: AnalysisResult["source"]; datasetName?: string }
): AnalysisResult {
  const language = detectLanguage(text);
  const processing = processText(text);
  const sentiment = analyzeSentiment(text);
  const topic = identifyTopic(text, processing.keywords.map((k) => k.word));
  const spam = classifySpam(text);

  return {
    id: makeId(),
    text,
    title: makeTitle(text),
    createdAt: new Date().toISOString(),
    sentiment,
    topic,
    spam,
    language,
    processing,
    source: opts?.source ?? "manual",
    datasetName: opts?.datasetName,
  };
}
