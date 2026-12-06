import { SPAM_TRIGGER_WORDS } from "./lexicons";
import type { SpamResult, HiddenSignal, ResultExplanation } from "@/lib/types";

export function classifySpam(text: string): SpamResult {
  const lower = text.toLowerCase();
  const reasons: string[] = [];
  const triggers: string[] = [];
  const hiddenSignals: HiddenSignal[] = [];
  let score = 0;

  for (const [phrase, weight] of Object.entries(SPAM_TRIGGER_WORDS)) {
    const pattern = new RegExp(`\\b${phrase.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`, "gi");
    const matches = lower.match(pattern);
    if (matches) {
      score += weight * matches.length;
      triggers.push(phrase);
    }
  }

  if (triggers.length > 0) {
    reasons.push(`Contains ${triggers.length} common spam trigger phrase${triggers.length > 1 ? "s" : ""} (${triggers.slice(0, 4).join(", ")})`);
    hiddenSignals.push({
      label: "Promotional Trigger Words",
      type: "warning",
      description: `Matched commercial phrases: ${triggers.slice(0, 3).join(", ")}.`,
    });
  }

  const letters = text.replace(/[^a-zA-Z]/g, "");
  const upper = text.replace(/[^A-Z]/g, "");
  const capsRatio = letters.length > 0 ? upper.length / letters.length : 0;
  if (capsRatio > 0.3 && letters.length > 8) {
    score += capsRatio * 4;
    const capsPct = Math.round(capsRatio * 100);
    reasons.push(`Excessive capitalization (${capsPct}% of letters are uppercase)`);
    hiddenSignals.push({
      label: "Urgency Formatting (ALL CAPS)",
      type: "warning",
      description: `${capsPct}% uppercase lettering signals artificial urgency.`,
    });
  }

  const exclamations = (text.match(/!/g) || []).length;
  if (exclamations >= 2) {
    score += Math.min(exclamations * 0.6, 3);
    reasons.push(`Multiple exclamation marks used (${exclamations})`);
    hiddenSignals.push({
      label: "Exclamation Overload",
      type: "warning",
      description: `${exclamations} exclamation points used for high pressure tone.`,
    });
  }

  const urls = (text.match(/https?:\/\/\S+|www\.\S+/gi) || []).length;
  if (urls > 0) {
    score += urls * 1.5;
    reasons.push(`Contains ${urls} embedded link${urls > 1 ? "s" : ""}`);
    hiddenSignals.push({
      label: "External URL Redirection",
      type: "negative",
      description: `Contains ${urls} web hyperlink(s).`,
    });
  }

  const moneySymbols = (text.match(/[$€£₹]\s?\d/g) || []).length;
  if (moneySymbols > 0) {
    score += moneySymbols * 1.2;
    reasons.push("References monetary amounts or currency symbols");
  }

  const numberRuns = (text.match(/\d{5,}/g) || []).length;
  if (numberRuns > 0) {
    score += 1.5;
    reasons.push("Contains long numeric sequences (e.g. phone numbers, account IDs)");
  }

  const repeatedChars = /(.)\1{3,}/.test(text);
  if (repeatedChars) {
    score += 1.2;
    reasons.push("Contains repeated character sequences (e.g. 'freeeee')");
  }

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount < 6 && (triggers.length > 0 || urls > 0)) {
    score += 1;
    reasons.push("Very short message combined with promotional signals");
  }

  const probability = Math.max(2, Math.min(98, Math.round((score / (score + 6)) * 100)));
  const label: SpamResult["label"] = probability >= 55 ? "Spam" : "Not Spam";

  if (reasons.length === 0) {
    reasons.push("No common spam patterns, links, or trigger phrases detected");
    hiddenSignals.push({
      label: "Clean Structural Signature",
      type: "positive",
      description: "Text passes all safety filters with zero spam signals.",
    });
  }

  // Explanation "Why This Result?"
  const factors: ResultExplanation["factors"] = [];
  if (triggers.length > 0) {
    factors.push({
      name: "High-Risk Keyword Triggers",
      impact: `Found ${triggers.length} commercial trigger phrases`,
      weight: triggers.length * 1.5,
    });
  }
  if (capsRatio > 0.3) {
    factors.push({
      name: "Uppercase Urgency Ratio",
      impact: `${Math.round(capsRatio * 100)}% capital letters`,
      weight: capsRatio * 3,
    });
  }
  if (exclamations >= 2) {
    factors.push({
      name: "Excessive Punctuation",
      impact: `${exclamations} exclamations`,
      weight: exclamations * 0.5,
    });
  }

  const summary = label === "Spam"
    ? `Flagged as Spam (${probability}% risk score) because ${reasons.length} risk indicators crossed the automated safety threshold.`
    : `Classified as Not Spam (${probability}% spam score). Text exhibits organic language patterns without unsolicited promotional markers.`;

  const explanation: ResultExplanation = {
    summary,
    factors: factors.length > 0 ? factors : [{ name: "Safety Check", impact: "Zero promotional triggers found", weight: 0 }],
  };

  return {
    label,
    probability,
    reasons: reasons.slice(0, 6),
    triggers: Array.from(new Set(triggers)).slice(0, 10),
    hiddenSignals,
    explanation,
  };
}
