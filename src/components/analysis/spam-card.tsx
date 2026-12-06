"use client";

import { ShieldAlert, ShieldCheck, CircleAlert, Sparkles, HelpCircle, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScoreRing } from "@/components/shared/score-ring";
import type { SpamResult } from "@/lib/types";

export function SpamCard({ result }: { result: SpamResult }) {
  const isSpam = result.label === "Spam";
  const color = isSpam ? "var(--destructive)" : "var(--sage)";
  const Icon = isSpam ? ShieldAlert : ShieldCheck;

  return (
    <Card className="relative overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Icon className="size-4" style={{ color }} />
            Spam Classification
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
                  <p className="text-[11px] font-medium text-stone">Risk Factors Evaluated:</p>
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
        <CardDescription>Likelihood the text is unsolicited or promotional</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <ScoreRing value={result.probability} color={color} sublabel="spam score" />
        <div className="flex-1 w-full space-y-3">
          <Badge variant={isSpam ? "destructive" : "success"}>{result.label}</Badge>

          {result.triggers.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground mb-1.5">Trigger phrases</p>
              <div className="flex flex-wrap gap-1.5">
                {result.triggers.map((t) => (
                  <Badge key={t} variant="warning">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-xs text-muted-foreground mb-1.5">Reasoning</p>
            <ul className="space-y-1.5">
              {result.reasons.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                  <CircleAlert className="size-3.5 mt-0.5 shrink-0 text-stone" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {result.hiddenSignals && result.hiddenSignals.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-border/60">
              <p className="text-[11px] font-semibold text-stone uppercase tracking-wider flex items-center gap-1">
                <Eye className="size-3 text-clay" />
                Hidden Signals Detected
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.hiddenSignals.map((sig, i) => (
                  <Badge
                    key={i}
                    variant={sig.type === "warning" || sig.type === "negative" ? "destructive" : "secondary"}
                    className="text-[11px] font-normal gap-1"
                    title={sig.description}
                  >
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
