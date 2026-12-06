import { TOPIC_KEYWORDS } from "./lexicons";
import type { TopicResult, HiddenSignal, ResultExplanation } from "@/lib/types";

export function identifyTopic(text: string, extractedKeywords: string[]): TopicResult {
  const lower = text.toLowerCase();
  const scores: Record<string, number> = {};
  const matchedByTopic: Record<string, Set<string>> = {};

  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    let score = 0;
    const matched = new Set<string>();
    for (const kw of keywords) {
      const pattern = new RegExp(`\\b${kw.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`, "gi");
      const matches = lower.match(pattern);
      if (matches) {
        score += matches.length;
        matched.add(kw);
      }
    }
    for (const ek of extractedKeywords) {
      if (keywords.includes(ek)) score += 0.5;
    }
    scores[topic] = score;
    matchedByTopic[topic] = matched;
  }

  const entries = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topTopic, topScore] = entries[0];
  const totalScore = entries.reduce((sum, [, s]) => sum + s, 0);

  const hasSignal = topScore > 0;
  const topic = hasSignal ? topTopic : "General";
  const confidence = hasSignal
    ? Math.max(55, Math.min(97, Math.round((topScore / (totalScore || 1)) * 100)))
    : 50;

  const keywords = hasSignal
    ? Array.from(matchedByTopic[topTopic]).slice(0, 8)
    : extractedKeywords.slice(0, 6);

  const distribution = entries
    .filter(([, s]) => s > 0)
    .slice(0, 5)
    .map(([t, s]) => ({ topic: t, score: +((s / (totalScore || 1)) * 100).toFixed(1) }));

  if (distribution.length === 0) {
    distribution.push({ topic: "General", score: 100 });
  }

  // Hidden Signals
  const hiddenSignals: HiddenSignal[] = [];
  if (keywords.length > 0) {
    hiddenSignals.push({
      label: "Domain Keyword Cluster",
      type: "positive",
      description: `Matched ${keywords.length} core subject keywords for taxonomy '${topic}'.`,
    });
  }

  if (distribution.length > 1) {
    hiddenSignals.push({
      label: "Multi-Topic Overlap",
      type: "info",
      description: `Secondary theme correlation detected with ${distribution[1].topic} (${distribution[1].score}% weight).`,
    });
  }

  if (!hasSignal) {
    hiddenSignals.push({
      label: "Broad Phrasing",
      type: "info",
      description: "Text lacks niche domain jargon; assigned to General taxonomy.",
    });
  }

  // Explanation "Why This Result?"
  const factors: ResultExplanation["factors"] = keywords.map((k) => ({
    name: `Term Match: "${k}"`,
    impact: `Matched subject lexicon for ${topic}`,
    weight: 1,
  }));

  const summary = hasSignal
    ? `Topic identified as "${topic}" with ${confidence}% confidence based on ${keywords.length} domain keywords and keyword co-occurrence frequency.`
    : `Assigned to "General" category as no specialized domain keywords exceeded classification thresholds.`;

  const explanation: ResultExplanation = {
    summary,
    factors: factors.slice(0, 4),
  };

  return { topic, confidence, keywords, distribution, hiddenSignals, explanation };
}
