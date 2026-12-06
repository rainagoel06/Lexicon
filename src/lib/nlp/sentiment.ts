import { POSITIVE_WORDS, NEGATIVE_WORDS, NEGATIONS, INTENSIFIERS } from "./lexicons";
import type { SentimentResult, HiddenSignal, ResultExplanation } from "@/lib/types";

export function analyzeSentiment(text: string): SentimentResult {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

  let positiveScore = 0;
  let negativeScore = 0;
  const matchedPositive: string[] = [];
  const matchedNegative: string[] = [];
  const hiddenSignals: HiddenSignal[] = [];

  let intensifiersCount = 0;
  let negationsCount = 0;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    let weight = 1;

    let negated = false;
    for (let j = Math.max(0, i - 2); j < i; j++) {
      if (NEGATIONS.has(words[j])) {
        negated = true;
        negationsCount++;
      }
      if (INTENSIFIERS[words[j]]) {
        weight *= INTENSIFIERS[words[j]];
        intensifiersCount++;
      }
    }

    if (POSITIVE_WORDS[word] !== undefined) {
      const value = POSITIVE_WORDS[word] * weight;
      if (negated) {
        negativeScore += value * 0.8;
        matchedNegative.push(`not ${word}`);
      } else {
        positiveScore += value;
        matchedPositive.push(word);
      }
    } else if (NEGATIVE_WORDS[word] !== undefined) {
      const value = NEGATIVE_WORDS[word] * weight;
      if (negated) {
        positiveScore += value * 0.6;
        matchedPositive.push(`not ${word}`);
      } else {
        negativeScore += value;
        matchedNegative.push(word);
      }
    }
  }

  const exclamations = (text.match(/!/g) || []).length;
  if (exclamations > 0) {
    if (positiveScore >= negativeScore) positiveScore += Math.min(exclamations * 0.3, 1.5);
    else negativeScore += Math.min(exclamations * 0.3, 1.5);

    hiddenSignals.push({
      label: "Exclamation Emphasis",
      type: positiveScore >= negativeScore ? "positive" : "negative",
      description: `Detected ${exclamations} exclamation mark(s) amplifying emotional valence.`,
    });
  }

  if (intensifiersCount > 0) {
    hiddenSignals.push({
      label: "Intensifier Boost",
      type: "info",
      description: `Detected ${intensifiersCount} modifier(s) scaling emotion magnitude.`,
    });
  }

  if (negationsCount > 0) {
    hiddenSignals.push({
      label: "Polarity Inversion",
      type: "warning",
      description: `Negation cues reversed sentiment polarity for nearby terms.`,
    });
  }

  const hasContrasts = /\b(but|however|although|despite|yet)\b/i.test(text);
  if (hasContrasts) {
    hiddenSignals.push({
      label: "Contrast Transition",
      type: "info",
      description: `Conjunctions ('but', 'however') shift emotional narrative focus.`,
    });
  }

  const total = positiveScore + negativeScore;
  let label: SentimentResult["label"] = "Neutral";
  let confidence = 60;

  const neutralScore = total === 0 ? 1 : Math.max(0, 1 - Math.abs(positiveScore - negativeScore) / (total + 1));

  if (total === 0) {
    label = "Neutral";
    confidence = 62 + Math.min(15, Math.floor(words.length / 4));
  } else if (Math.abs(positiveScore - negativeScore) < 0.4) {
    label = "Neutral";
    confidence = 55 + Math.round(neutralScore * 15);
  } else if (positiveScore > negativeScore) {
    label = "Positive";
    confidence = 60 + Math.min(38, Math.round(((positiveScore - negativeScore) / total) * 45));
  } else {
    label = "Negative";
    confidence = 60 + Math.min(38, Math.round(((negativeScore - positiveScore) / total) * 45));
  }

  confidence = Math.max(51, Math.min(99, confidence));

  const rawTotal = positiveScore + negativeScore + 1;
  const scores = {
    positive: +((positiveScore / rawTotal) * 100).toFixed(1),
    negative: +((negativeScore / rawTotal) * 100).toFixed(1),
    neutral: +((1 / rawTotal) * 100).toFixed(1),
  };

  // Build "Why This Result?" explanation breakdown
  const explanationFactors: ResultExplanation["factors"] = [];

  const uniquePos = Array.from(new Set(matchedPositive));
  const uniqueNeg = Array.from(new Set(matchedNegative));

  if (uniquePos.length > 0) {
    explanationFactors.push({
      name: "Positive Lexicon Matches",
      impact: `+${uniquePos.length} tokens (${uniquePos.slice(0, 3).join(", ")})`,
      weight: positiveScore,
    });
  }
  if (uniqueNeg.length > 0) {
    explanationFactors.push({
      name: "Negative Lexicon Matches",
      impact: `-${uniqueNeg.length} tokens (${uniqueNeg.slice(0, 3).join(", ")})`,
      weight: negativeScore,
    });
  }
  if (intensifiersCount > 0) {
    explanationFactors.push({
      name: "Degree Modifiers",
      impact: `${intensifiersCount} intensifiers amplified valence scores`,
      weight: intensifiersCount * 0.5,
    });
  }

  let summary = "";
  if (label === "Positive") {
    summary = `Classified as Positive (${confidence}% confidence) because positive sentiment tokens outweighed negative signals by a factor of ${(positiveScore / Math.max(0.1, negativeScore)).toFixed(1)}x.`;
  } else if (label === "Negative") {
    summary = `Classified as Negative (${confidence}% confidence) driven by strong negative tone tokens and structural complaint cues.`;
  } else {
    summary = `Classified as Neutral (${confidence}% confidence) due to balanced emotional cues or objective non-polar phrasing.`;
  }

  const explanation: ResultExplanation = {
    summary,
    factors: explanationFactors,
  };

  return {
    label,
    confidence,
    scores,
    matchedPositive: uniquePos.slice(0, 10),
    matchedNegative: uniqueNeg.slice(0, 10),
    hiddenSignals,
    explanation,
  };
}
