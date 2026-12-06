"use client";

import * as React from "react";
import { ScanText, ArrowRight, GitCommit, CheckCircle2, MinusCircle, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import type { TextProcessingResult } from "@/lib/types";
import { formatSeconds } from "@/lib/format";

function StatBlock({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-muted/60 px-3 py-2.5">
      <p className="text-[11px] text-muted-foreground leading-none mb-1.5">{label}</p>
      <p className="font-display text-base font-semibold text-espresso leading-none">{value}</p>
    </div>
  );
}

export function ProcessingCard({ result }: { result: TextProcessingResult }) {
  const s = result.statistics;
  const maxCount = result.keywords[0]?.count ?? 1;
  const [activeStepIndex, setActiveStepIndex] = React.useState(0);

  const steps = result.transformationSteps || [];
  const activeStep = steps[activeStepIndex] || steps[0];

  return (
    <Card className="relative overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ScanText className="size-4 text-clay" />
          Text Processing & Pipeline
        </CardTitle>
        <CardDescription>Cleaning, tokenization, lemmatization & step-by-step transformation diffs</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          <StatBlock label="Words" value={s.words} />
          <StatBlock label="Unique words" value={s.uniqueWords} />
          <StatBlock label="Sentences" value={s.sentences} />
          <StatBlock label="Characters" value={s.characters} />
          <StatBlock label="Avg word len" value={s.avgWordLength} />
          <StatBlock label="Reading time" value={formatSeconds(s.readingTimeSeconds)} />
          <StatBlock label="Avg sentence len" value={s.avgSentenceLength} />
          <StatBlock label="Lexical diversity" value={s.lexicalDiversity} />
          <StatBlock label="Stopwords removed" value={s.stopwordCount} />
        </div>

        {result.keywords.length > 0 && (
          <div>
            <p className="text-xs text-muted-foreground mb-2 font-medium">Top keywords</p>
            <div className="space-y-1.5">
              {result.keywords.slice(0, 8).map((k) => (
                <div key={k.word} className="flex items-center gap-2">
                  <span className="w-24 truncate text-xs font-medium text-espresso">{k.word}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-clay"
                      style={{ width: `${(k.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-xs tabular-nums text-muted-foreground">{k.count}×</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <Separator />

        <Tabs defaultValue="what-changed">
          <TabsList className="flex flex-wrap h-auto gap-1 p-1 bg-muted/60">
            <TabsTrigger value="what-changed" className="gap-1.5 text-xs font-semibold">
              <RefreshCw className="size-3.5 text-clay" />
              What Changed? (Pipeline)
            </TabsTrigger>
            <TabsTrigger value="cleaned">Cleaned</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="lemmas">Lemmas</TabsTrigger>
          </TabsList>

          {/* Feature 3: "What Changed?" Interactive Preprocessing Step Pipeline */}
          <TabsContent value="what-changed" className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-1.5 border-b pb-3">
              {steps.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    activeStepIndex === idx
                      ? "bg-espresso text-cream shadow-xs font-semibold"
                      : "bg-cream/40 text-stone hover:bg-cream hover:text-espresso"
                  }`}
                >
                  <GitCommit className="size-3" />
                  <span>{st.title.split(". ")[1] || st.title}</span>
                </button>
              ))}
            </div>

            {activeStep && (
              <div className="rounded-xl border border-clay/20 bg-cream/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-semibold text-sm text-espresso flex items-center gap-2">
                    {activeStep.title}
                  </h4>
                  <Badge variant="outline" className="text-[10px]">
                    Step {activeStepIndex + 1} of {steps.length}
                  </Badge>
                </div>
                <p className="text-xs text-stone">{activeStep.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-stone">Before</span>
                    <div className="rounded-lg bg-card p-3 border border-border/80 text-xs font-mono text-foreground/80 max-h-28 overflow-y-auto scrollbar-thin">
                      {activeStep.before}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-stone flex items-center gap-1">
                      After <ArrowRight className="size-3 text-clay" />
                    </span>
                    <div className="rounded-lg bg-card p-3 border border-clay/30 text-xs font-mono text-espresso font-semibold max-h-28 overflow-y-auto scrollbar-thin">
                      {activeStep.after}
                    </div>
                  </div>
                </div>

                {activeStep.changes && activeStep.changes.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-border/60">
                    <span className="text-[11px] font-semibold text-stone uppercase tracking-wider">Transformation Diffs:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeStep.changes.map((c, i) => (
                        <Badge
                          key={i}
                          variant={
                            c.type === "removed"
                              ? "destructive"
                              : c.type === "transformed"
                              ? "warning"
                              : "secondary"
                          }
                          className="text-[11px] gap-1 font-normal"
                        >
                          {c.type === "removed" ? (
                            <MinusCircle className="size-3" />
                          ) : (
                            <CheckCircle2 className="size-3" />
                          )}
                          <span>{c.text}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="cleaned">
            <p className="text-sm text-foreground/80 leading-relaxed max-h-40 overflow-y-auto scrollbar-thin rounded-lg bg-muted/40 p-3">
              {result.cleaned || <span className="text-muted-foreground italic">Nothing to show</span>}
            </p>
          </TabsContent>
          <TabsContent value="tokens">
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto scrollbar-thin rounded-lg bg-muted/40 p-3">
              {result.tokensNoStopwords.length > 0 ? (
                result.tokensNoStopwords.map((t, i) => (
                  <Badge key={`${t}-${i}`} variant="outline">
                    {t}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground italic">No tokens after removing stopwords</span>
              )}
            </div>
          </TabsContent>
          <TabsContent value="lemmas">
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto scrollbar-thin rounded-lg bg-muted/40 p-3">
              {result.lemmas.length > 0 ? (
                Array.from(new Set(result.lemmas)).map((t, i) => (
                  <Badge key={`${t}-${i}`} variant="secondary">
                    {t}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-muted-foreground italic">No lemmas available</span>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
