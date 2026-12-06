"use client";

import { Tag, Sparkles, HelpCircle, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScoreRing } from "@/components/shared/score-ring";
import type { TopicResult } from "@/lib/types";

export function TopicCard({ result }: { result: TopicResult }) {
  return (
    <Card className="relative overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Tag className="size-4 text-clay" />
            Topic Identification
          </CardTitle>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-clay/30 bg-cream/50 px-2 py-0.5 text-[11px] font-medium text-espresso hover:bg-cream transition-colors cursor-pointer"
              >
                <HelpCircle className="size-3 text-clay" />
                <span>Why this result?</span>
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-4 space-y-3 bg-card border-clay/30 shadow-lg">
              <div className="flex items-center gap-1.5 border-b pb-2">
                <Sparkles className="size-4 text-clay" />
                <h4 className="font-display font-semibold text-sm text-espresso">Why This Result?</h4>
              </div>
              <p className="text-xs text-foreground/90 leading-relaxed">{result.explanation?.summary}</p>
              {result.explanation?.factors && result.explanation.factors.length > 0 && (
                <div className="space-y-1.5 pt-1 border-t">
                  <p className="text-[11px] font-medium text-stone">Domain Keywords:</p>
                  {result.explanation.factors.map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-espresso font-medium">{f.name}</span>
                      <span className="text-stone text-[11px]">{f.impact}</span>
                    </div>
                  ))}
                </div>
              )}
            </PopoverContent>
          </Popover>
        </div>
        <CardDescription>Primary subject matter and related keywords</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <ScoreRing value={result.confidence} color="var(--clay)" sublabel="confidence" />
        <div className="flex-1 w-full space-y-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Detected topic</p>
            <p className="font-display text-lg font-semibold text-espresso">{result.topic}</p>
          </div>

          {result.keywords.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground mb-1.5">Keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {result.keywords.map((k) => (
                  <Badge key={k} variant="secondary">
                    {k}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {result.distribution.length > 1 && (
            <div className="space-y-1.5 pt-1">
              <p className="text-xs text-muted-foreground">Topic distribution</p>
              {result.distribution.map((d) => (
                <div key={d.topic} className="flex items-center gap-2">
                  <span className="w-28 truncate text-xs text-muted-foreground">{d.topic}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-sage" style={{ width: `${d.score}%` }} />
                  </div>
                  <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{d.score}%</span>
                </div>
              ))}
            </div>
          )}

          {result.hiddenSignals && result.hiddenSignals.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-border/60">
              <p className="text-[11px] font-semibold text-stone uppercase tracking-wider flex items-center gap-1">
                <Eye className="size-3 text-clay" />
                Hidden Signals Detected
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.hiddenSignals.map((sig, i) => (
                  <Badge key={i} variant="secondary" className="text-[11px] font-normal gap-1" title={sig.description}>
                    <span className="size-1.5 rounded-full bg-sage" />
                    <span>{sig.label}</span>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
