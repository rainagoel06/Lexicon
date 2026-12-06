import type { TextFingerprint, FingerprintDnaSegment } from "@/lib/types";

/**
 * Compute FNV-1a hash for string inputs to create a unique fingerprint signature
 */
function fnv1a(str: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, "0");
  return `LXC-${hex.slice(0, 4)}-${hex.slice(4)}`;
}

export function generateFingerprint(text: string): TextFingerprint {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      hash: "LXC-0000-0000",
      archetype: "Empty Input",
      archetypeDescription: "No text provided to compute fingerprint.",
      dna: [],
      traits: [],
      wordEntropy: 0,
      readingGradeLevel: "N/A",
    };
  }

  const hash = fnv1a(trimmed);
  const words = trimmed.split(/\s+/).filter(Boolean);
  const uniqueWords = new Set(words.map((w) => w.toLowerCase().replace(/[^\p{L}\d]/gu, "")));
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);

  const totalWords = Math.max(1, words.length);
  const totalChars = trimmed.length;
  const avgWordLen = totalChars / totalWords;
  const lexicalRatio = Math.min(100, Math.round((uniqueWords.size / totalWords) * 100));

  // Exclamation & Capitalization intensity
  const exclamations = (trimmed.match(/!/g) || []).length;
  const capsWords = words.filter((w) => w.length > 1 && w === w.toUpperCase() && /[A-Z]/.test(w)).length;
  const emotionScore = Math.min(100, Math.round((exclamations * 20) + (capsWords * 15) + (totalWords < 20 ? 30 : 15)));

  // Formality calculation
  const formalityScore = Math.min(100, Math.max(10, Math.round((avgWordLen * 12) + (sentences.length > 0 ? (totalWords / sentences.length) * 2 : 20))));

  // Rhythm & Cadence (variance in word lengths)
  const rhythmScore = Math.min(100, Math.max(20, Math.round(50 + (avgWordLen - 4.5) * 15)));

  // Punctuation Density
  const punctCount = (trimmed.match(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g) || []).length;
  const punctScore = Math.min(100, Math.round((punctCount / totalChars) * 400));

  const dna: FingerprintDnaSegment[] = [
    {
      label: "Lexical Diversity",
      score: lexicalRatio,
      color: "var(--clay)",
      description: `${lexicalRatio}% unique vocabulary ratio`,
    },
    {
      label: "Formality Index",
      score: formalityScore,
      color: "var(--espresso)",
      description: formalityScore > 65 ? "Academic / Professional tone" : "Casual / Direct tone",
    },
    {
      label: "Emotion Intensity",
      score: emotionScore,
      color: "var(--destructive)",
      description: emotionScore > 50 ? "High emotional emphasis" : "Subdued / Neutral emphasis",
    },
    {
      label: "Cadence & Rhythm",
      score: rhythmScore,
      color: "var(--sage)",
      description: "Sentence length & clause variance",
    },
    {
      label: "Punctuation Density",
      score: punctScore,
      color: "var(--warning)",
      description: `${punctCount} structural punctuation markers`,
    },
  ];

  // Determine archetype
  let archetype = "Standard Prose";
  let archetypeDescription = "Balanced general-purpose text.";

  if (emotionScore > 60 && capsWords > 1) {
    archetype = "High-Urgency Alert";
    archetypeDescription = "Contains intense formatting, capitalizations, or urgency triggers.";
  } else if (formalityScore > 68 && avgWordLen > 5.2) {
    archetype = "Analytical Commentary";
    archetypeDescription = "Sophisticated vocabulary with long, structured sentence clauses.";
  } else if (lexicalRatio > 80 && totalWords > 15) {
    archetype = "Expressive Review";
    archetypeDescription = "Diverse word choices and rich descriptive language.";
  } else if (sentences.length === 1 || totalWords < 12) {
    archetype = "Compact Fragment";
    archetypeDescription = "Short single-burst message or statement.";
  }

  // Determine traits
  const traits: string[] = [];
  if (lexicalRatio > 75) traits.push("Rich Vocabulary");
  if (formalityScore > 60) traits.push("Formal Structure");
  if (emotionScore > 50) traits.push("Expressive Tone");
  if (punctScore > 15) traits.push("Heavy Punctuation");
  if (traits.length === 0) traits.push("Standard Cadence");

  // Approximate grade level
  const avgSentLen = sentences.length > 0 ? totalWords / sentences.length : totalWords;
  const fkGrade = Math.max(1, Math.round(0.39 * avgSentLen + 11.8 * (avgWordLen / 4.7) - 15.59));
  const readingGradeLevel = fkGrade > 12 ? "College Level" : fkGrade > 8 ? `Grade ${fkGrade} (High School)` : `Grade ${fkGrade} (Middle School)`;

  const wordEntropy = Math.min(99, Math.round(lexicalRatio * 0.9 + (avgWordLen / 10) * 10));

  return {
    hash,
    archetype,
    archetypeDescription,
    dna,
    traits,
    wordEntropy,
    readingGradeLevel,
  };
}
