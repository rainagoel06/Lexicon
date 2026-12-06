import { SentimentCard } from "./sentiment-card";
import { TopicCard } from "./topic-card";
import { SpamCard } from "./spam-card";
import { ProcessingCard } from "./processing-card";
import type { AnalysisResult } from "@/lib/types";

export function AnalysisResultView({ result }: { result: AnalysisResult }) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <SentimentCard result={result.sentiment} />
      <TopicCard result={result.topic} />
      <SpamCard result={result.spam} />
      <div className="xl:col-span-2">
        <ProcessingCard result={result.processing} />
      </div>
    </div>
  );
}
