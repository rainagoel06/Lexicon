"use client";

import { Globe2, Sparkles, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/shared/score-ring";
import type { LanguageResult } from "@/lib/types";

export function LanguageCard({ result }: { result?: LanguageResult }) {
  if (!result) return null;

  return (
    <Card className="relative overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe2 className="size-4 text-clay" />
          Language Detection
        </CardTitle>
        <CardDescription>Real-time language identification & script classification</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <ScoreRing value={result.confidence} color="var(--clay)" sublabel="confidence" />

        <div className="flex-1 w-full space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Detected language</p>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl leading-none">{result.flag}</span>
                <div>
                  <h4 className="font-display text-lg font-semibold text-espresso flex items-center gap-2">
                    {result.name}
                    <span className="text-xs font-normal text-muted-foreground">({result.nativeName})</span>
                  </h4>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <Badge variant="espresso" className="text-xs">
                ISO: {result.code.toUpperCase()}
              </Badge>
              <span className="text-[11px] text-stone font-medium">{result.script}</span>
            </div>
          </div>

          {result.distribution && result.distribution.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                <Sparkles className="size-3 text-clay" />
                Matching probabilities
              </p>
              <div className="space-y-1.5">
                {result.distribution.map((d) => (
                  <div key={d.code} className="flex items-center gap-2">
                    <span className="w-6 text-center text-xs">{d.flag}</span>
                    <span className="w-24 truncate text-xs font-medium text-espresso">{d.name}</span>
                    <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-clay to-sage transition-all duration-500"
                        style={{ width: `${d.score}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-xs tabular-nums text-muted-foreground font-medium">
                      {d.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-2.5 text-xs text-foreground/90">
            <CheckCircle className="size-4 text-sage shrink-0" />
            <span>
              Text analyzed in <strong className="font-semibold text-espresso">{result.name}</strong> ({result.script}).
              NLP tokenization and stopword filters were adapted automatically.
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
