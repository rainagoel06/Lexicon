"use client";

import * as React from "react";
import { Fingerprint, Sparkles, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { TextFingerprint } from "@/lib/types";

interface LiveFingerprintBadgeProps {
  fingerprint: TextFingerprint | null;
  textLength: number;
}

export function LiveFingerprintBadge({ fingerprint, textLength }: LiveFingerprintBadgeProps) {
  if (!fingerprint || textLength < 3) {
    return (
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Fingerprint className="size-3.5 opacity-60" />
        <span>Type to generate fingerprint…</span>
      </div>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="group inline-flex items-center gap-2 rounded-full border border-stone/30 bg-muted/60 px-2.5 py-1 text-xs font-medium text-espresso shadow-xs hover:border-clay hover:bg-cream transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-clay"
          title="Text Fingerprint — Click for DNA preview"
        >
          <Fingerprint className="size-3.5 text-clay animate-pulse" />
          <span className="font-mono text-[11px] text-espresso font-semibold">{fingerprint.hash}</span>
          <Badge variant="outline" className="h-4 px-1.5 text-[10px] bg-background">
            {fingerprint.archetype}
          </Badge>
          <ChevronDown className="size-3 text-stone group-hover:text-espresso transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-80 p-4 space-y-3 border-clay/30 shadow-lg bg-card">
        <div className="flex items-center justify-between border-b pb-2">
          <div className="flex items-center gap-2">
            <Fingerprint className="size-5 text-clay" />
            <div>
              <h4 className="font-display font-semibold text-sm text-espresso">Text Fingerprint</h4>
              <p className="font-mono text-[11px] text-muted-foreground">{fingerprint.hash}</p>
            </div>
          </div>
          <Badge variant="espresso" className="text-[10px]">
            {fingerprint.archetype}
          </Badge>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">{fingerprint.archetypeDescription}</p>

          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-medium text-stone flex items-center gap-1">
              <Sparkles className="size-3 text-clay" />
              Stylistic DNA
            </p>
            {fingerprint.dna.map((seg) => (
              <div key={seg.label} className="space-y-0.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-espresso font-medium">{seg.label}</span>
                  <span className="tabular-nums text-stone">{seg.score}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-cream overflow-hidden">
                  <div
                    className="h-full transition-all duration-300 rounded-full"
                    style={{ width: `${seg.score}%`, backgroundColor: seg.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
