"use client";

import * as React from "react";
import { Globe2, Sparkles, BellRing, ChevronDown, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { LanguageResult } from "@/lib/types";

interface LiveLanguageBadgeProps {
  language: LanguageResult | null;
  textLength: number;
  variant?: "default" | "compact";
}

export function LiveLanguageBadge({ language, textLength, variant = "default" }: LiveLanguageBadgeProps) {
  const [key, setKey] = React.useState(0);
  const prevLangRef = React.useRef<string | null>(null);

  // Restart pop-in bounce animation when language changes
  React.useEffect(() => {
    if (language?.code && language.code !== prevLangRef.current) {
      prevLangRef.current = language.code;
      setKey((k) => k + 1);
    }
  }, [language?.code]);

  if (!language || textLength < 2) {
    return (
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground transition-opacity duration-200">
        <Globe2 className="size-3.5 opacity-60 animate-pulse" />
        <span>Type to detect language…</span>
      </div>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          key={key}
          type="button"
          className="group relative inline-flex items-center gap-2 rounded-full border border-clay/40 bg-gradient-to-r from-cream via-paper to-cream px-3 py-1 text-xs font-medium text-espresso shadow-md hover:border-clay hover:shadow-lg transition-all duration-300 animate-in zoom-in-95 bounce-in duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-clay"
          title="Detected Language Notification — Click for details"
        >
          {/* Notification Pulsing Icon */}
          <span className="relative flex size-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-80" />
            <span className="relative inline-flex size-2 rounded-full bg-clay" />
          </span>

          <BellRing className="size-3.5 text-clay animate-bounce duration-1000" />

          <span className="text-sm leading-none">{language.flag}</span>
          <span className="font-semibold text-espresso">{language.name}</span>

          <Badge variant="muted" className="h-4 px-1.5 text-[10px] bg-clay/15 text-clay font-bold">
            {language.confidence}% match
          </Badge>

          {variant === "default" && (
            <span className="text-[11px] text-stone hidden sm:inline">{language.script}</span>
          )}

          <ChevronDown className="size-3 text-muted-foreground group-hover:text-espresso transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-72 p-4 space-y-3 border-clay/40 shadow-xl bg-card rounded-xl">
        <div className="flex items-center justify-between border-b pb-2.5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{language.flag}</span>
            <div>
              <h4 className="font-display font-semibold text-sm text-espresso flex items-center gap-1.5">
                {language.name}
                <span className="text-xs text-muted-foreground font-normal">({language.nativeName})</span>
              </h4>
              <p className="text-[11px] text-stone">{language.script}</p>
            </div>
          </div>
          <Badge variant="success" className="text-[10px] gap-1 px-2 py-0.5">
            <CheckCircle2 className="size-3" />
            Live Detected
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-stone flex items-center gap-1">
              <Sparkles className="size-3 text-clay" />
              Language confidence
            </span>
            <span className="font-bold text-espresso">{language.confidence}%</span>
          </div>

          <div className="h-2 w-full rounded-full bg-cream overflow-hidden p-0.5 border border-clay/20">
            <div
              className="h-full bg-gradient-to-r from-clay to-sage transition-all duration-500 rounded-full"
              style={{ width: `${language.confidence}%` }}
            />
          </div>
        </div>

        {language.distribution && language.distribution.length > 1 && (
          <div className="space-y-1.5 pt-2 border-t border-border/60">
            <p className="text-[11px] font-medium text-stone">Alternative probabilities:</p>
            <div className="space-y-1">
              {language.distribution.slice(1).map((m) => (
                <div key={m.code} className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span>{m.flag}</span>
                    <span className="font-medium text-espresso">{m.name}</span>
                  </span>
                  <span className="tabular-nums text-[11px] font-semibold text-stone">{m.score}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
