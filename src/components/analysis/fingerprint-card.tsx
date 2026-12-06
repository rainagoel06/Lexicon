"use client";

import { Fingerprint, Dna, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { TextFingerprint } from "@/lib/types";

export function FingerprintCard({ result }: { result?: TextFingerprint }) {
  if (!result) return null;

  return (
    <Card className="relative overflow-hidden border-clay/30 bg-card shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Fingerprint className="size-4.5 text-clay" />
            Text Fingerprint
          </CardTitle>
          <Badge variant="espresso" className="font-mono text-[11px] tracking-wide">
            {result.hash}
          </Badge>
        </div>
        <CardDescription>Unique linguistic signature & stylistic DNA profile</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Archetype Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/80 bg-cream/40 p-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-clay" />
              <h4 className="font-display font-semibold text-sm text-espresso">{result.archetype}</h4>
            </div>
            <p className="text-xs text-muted-foreground">{result.archetypeDescription}</p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1 text-xs font-normal">
              <BookOpen className="size-3 text-stone" />
              {result.readingGradeLevel}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {result.wordEntropy}% Entropy
            </Badge>
          </div>
        </div>

        {/* Stylistic DNA Breakdown */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone flex items-center gap-1.5">
              <Dna className="size-3.5 text-clay" />
              Stylistic DNA Dimensions
            </p>
          </div>

          <div className="space-y-2">
            {result.dna.map((seg) => (
              <div key={seg.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-espresso">{seg.label}</span>
                  <span className="text-muted-foreground text-[11px]">{seg.description}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-cream overflow-hidden border border-border/50">
                  <div
                    className="h-full transition-all duration-500 rounded-full"
                    style={{ width: `${seg.score}%`, backgroundColor: seg.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traits Pills */}
        {result.traits.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60">
            <span className="text-xs text-muted-foreground mr-1">Traits:</span>
            {result.traits.map((t) => (
              <Badge key={t} variant="outline" className="gap-1 text-[11px]">
                <ShieldCheck className="size-3 text-sage" />
                {t}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
