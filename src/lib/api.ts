import { runFullAnalysis } from "@/lib/nlp";
import type { AnalysisResult } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * API layer
 * ---------------------------------------------------------------------------
 * Every request currently resolves against the local mock NLP engine in
 * `src/lib/nlp`. When a real backend is ready, point `API_BASE_URL` at your
 * FastAPI service and swap the body of each function for a `fetch` call —
 * the function signatures and return types are designed to match what a
 * `/analyze`, `/analyze/batch` REST endpoint would return, so calling code
 * (components, store) will not need to change.
 *
 * Example future implementation:
 *
 *   export async function analyzeText(text: string) {
 *     const res = await fetch(`${API_BASE_URL}/analyze`, {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify({ text }),
 *     });
 *     if (!res.ok) throw new Error("Analysis request failed");
 *     return (await res.json()) as AnalysisResult;
 *   }
 * ---------------------------------------------------------------------------
 */

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
export const USE_MOCK_ENGINE = !API_BASE_URL;

function simulateLatency(min = 350, max = 900) {
  const ms = Math.random() * (max - min) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function analyzeText(
  text: string,
  opts?: { source?: AnalysisResult["source"]; datasetName?: string }
): Promise<AnalysisResult> {
  if (!text.trim()) throw new Error("Text input is empty");
  await simulateLatency();
  return runFullAnalysis(text, opts);
}

export async function analyzeBatch(
  texts: string[],
  opts?: { datasetName?: string; onProgress?: (done: number, total: number) => void }
): Promise<AnalysisResult[]> {
  const results: AnalysisResult[] = [];
  for (let i = 0; i < texts.length; i++) {
    const t = texts[i];
    if (t && t.trim()) {
      results.push(runFullAnalysis(t, { source: "dataset", datasetName: opts?.datasetName }));
    }
    opts?.onProgress?.(i + 1, texts.length);
    if (i % 15 === 0) await simulateLatency(10, 40);
  }
  return results;
}
