import { STOPWORDS } from "./lexicons";
import type { TextProcessingResult, TextStatistics, TransformationStep, TransformationChange } from "@/lib/types";

export function cleanText(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[^\p{L}\p{N}\s'.,!?-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(text: string): string[] {
  const cleaned = text.toLowerCase().replace(/[.,!?;:()"“”]/g, " ");
  return cleaned
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function removeStopwords(tokens: string[]): string[] {
  return tokens.filter((t) => !STOPWORDS.has(t) && t.length > 1);
}

export function lemmatize(word: string): string {
  const irregular: Record<string, string> = {
    better: "good", best: "good", worse: "bad", worst: "bad",
    went: "go", gone: "go", ran: "run", children: "child",
    people: "person", mice: "mouse", geese: "goose", feet: "foot",
    men: "man", women: "woman", was: "be", were: "be", is: "be", are: "be", am: "be",
    has: "have", had: "have", did: "do", does: "do",
  };
  if (irregular[word]) return irregular[word];

  if (word.length > 5 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("ied")) return word.slice(0, -3) + "y";
  if (word.length > 5 && word.endsWith("ing")) {
    const stem = word.slice(0, -3);
    return /([bcdfgklmnprstvz])\1$/.test(stem) ? stem.slice(0, -1) : stem;
  }
  if (word.length > 4 && word.endsWith("ed")) {
    const stem = word.slice(0, -2);
    return /([bcdfgklmnprstvz])\1$/.test(stem) ? stem.slice(0, -1) : stem;
  }
  if (word.length > 4 && word.endsWith("es") && /(s|x|z|ch|sh)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") && !word.endsWith("us")) return word.slice(0, -1);
  if (word.length > 5 && word.endsWith("ly")) return word.slice(0, -2);

  return word;
}

export function extractKeywords(tokensNoStopwords: string[], limit = 12) {
  const freq = new Map<string, number>();
  for (const t of tokensNoStopwords) {
    const lemma = lemmatize(t);
    freq.set(lemma, (freq.get(lemma) || 0) + 1);
  }
  const total = tokensNoStopwords.length || 1;
  return Array.from(freq.entries())
    .map(([word, count]) => ({ word, count, score: +((count / total) * 100).toFixed(1) }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, limit);
}

export function countSentences(text: string): number {
  const matches = text.match(/[^.!?]+[.!?]+/g);
  if (matches && matches.length > 0) return matches.length;
  return text.trim().length > 0 ? 1 : 0;
}

export function computeStatistics(original: string, tokens: string[], tokensNoStopwords: string[]): TextStatistics {
  const words = tokens.length;
  const uniqueWords = new Set(tokens).size;
  const sentences = Math.max(countSentences(original), words > 0 ? 1 : 0);
  const characters = original.length;
  const charactersNoSpaces = original.replace(/\s/g, "").length;
  const totalWordLength = tokens.reduce((sum, t) => sum + t.length, 0);
  const avgWordLength = words > 0 ? +(totalWordLength / words).toFixed(2) : 0;
  const avgSentenceLength = sentences > 0 ? +(words / sentences).toFixed(2) : 0;
  const lexicalDiversity = words > 0 ? +(uniqueWords / words).toFixed(3) : 0;
  const readingTimeSeconds = Math.max(1, Math.round((words / 200) * 60));
  const stopwordCount = words - tokensNoStopwords.length;

  return {
    characters,
    charactersNoSpaces,
    words,
    uniqueWords,
    sentences,
    avgWordLength,
    avgSentenceLength,
    lexicalDiversity,
    readingTimeSeconds,
    stopwordCount,
  };
}

export function buildTransformationSteps(
  text: string,
  cleaned: string,
  tokens: string[],
  tokensNoStopwords: string[],
  lemmas: string[]
): TransformationStep[] {
  const removedPunctuation = Array.from(new Set(text.match(/[.,!?;:()"“”#$%&'*-]/g) || [])).slice(0, 8);
  const removedStopwordsList = tokens.filter((t) => STOPWORDS.has(t));
  const transformedLemmas = tokensNoStopwords
    .map((t) => {
      const lem = lemmatize(t);
      return lem !== t ? `${t} → ${lem}` : null;
    })
    .filter(Boolean) as string[];

  const changesStep2: TransformationChange[] = removedPunctuation.map((p) => ({
    type: "removed",
    text: p,
    detail: "Removed punctuation symbol",
  }));

  const changesStep3: TransformationChange[] = tokens.slice(0, 10).map((t) => ({
    type: "kept",
    text: t,
    detail: "Extracted word token",
  }));

  const changesStep4: TransformationChange[] = Array.from(new Set(removedStopwordsList)).slice(0, 12).map((sw) => ({
    type: "removed",
    text: sw,
    detail: "High-frequency stopword filtered",
  }));

  const changesStep5: TransformationChange[] = Array.from(new Set(transformedLemmas)).slice(0, 10).map((tl) => ({
    type: "transformed",
    text: tl,
    detail: "Morphological stem / canonical form",
  }));

  return [
    {
      id: "step-1",
      title: "1. Raw Input Text",
      description: "Original un-modified text string received by the NLP analyzer.",
      before: text,
      after: text,
      changes: [{ type: "kept", text: `${text.length} characters` }],
    },
    {
      id: "step-2",
      title: "2. Cleaning & Normalization",
      description: "Stripped invalid symbols, normalized extra whitespace, and unified Unicode characters.",
      before: text,
      after: cleaned,
      changes: changesStep2.length > 0 ? changesStep2 : [{ type: "kept", text: "No special symbols removed" }],
    },
    {
      id: "step-3",
      title: "3. Lowercasing & Tokenization",
      description: "Split cleaned text stream into discrete atomic word tokens.",
      before: cleaned,
      after: tokens.join(" | "),
      changes: changesStep3,
    },
    {
      id: "step-4",
      title: "4. Stopword Removal",
      description: "Filtered out non-informative filler words (e.g. 'the', 'is', 'at', 'and').",
      before: tokens.join(" "),
      after: tokensNoStopwords.join(" "),
      changes: changesStep4.length > 0 ? changesStep4 : [{ type: "kept", text: "Zero stopwords present" }],
    },
    {
      id: "step-5",
      title: "5. Lemmatization & Root Extraction",
      description: "Mapped inflectional word variants to canonical root lemmas.",
      before: tokensNoStopwords.join(" "),
      after: Array.from(new Set(lemmas)).join(" "),
      changes: changesStep5.length > 0 ? changesStep5 : [{ type: "kept", text: "All words already in canonical root form" }],
    },
  ];
}

export function processText(text: string): TextProcessingResult {
  const cleaned = cleanText(text);
  const tokens = tokenize(cleaned);
  const tokensNoStopwords = removeStopwords(tokens);
  const lemmas = tokensNoStopwords.map(lemmatize);
  const keywords = extractKeywords(tokensNoStopwords);
  const statistics = computeStatistics(text, tokens, tokensNoStopwords);
  const transformationSteps = buildTransformationSteps(text, cleaned, tokens, tokensNoStopwords, lemmas);

  return {
    original: text,
    cleaned,
    tokens,
    tokensNoStopwords,
    lemmas,
    keywords,
    statistics,
    transformationSteps,
  };
}
