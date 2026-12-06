import type { DatasetRow } from "@/lib/types";

export function downloadDatasetCsv(rows: DatasetRow[], fileName: string) {
  const headers = ["index", "text", "sentiment", "sentiment_confidence", "topic", "spam_label", "spam_probability", "word_count"];
  const escape = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [r.index, r.text, r.sentiment, r.sentimentConfidence, r.topic, r.spamLabel, r.spamProbability, r.wordCount]
        .map(escape)
        .join(",")
    ),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName.endsWith(".csv") ? fileName : `${fileName}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
