"use client";

import * as React from "react";
import { toast } from "sonner";
import { Sparkles, Wand2, Eraser, Loader2, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AnalysisResultView } from "@/components/analysis/analysis-result-view";
import { LiveLanguageBadge } from "@/components/analysis/live-language-badge";
import { analyzeText } from "@/lib/api";
import { detectLanguage } from "@/lib/nlp/language";
import { useAppStore } from "@/lib/store";
import type { AnalysisResult, LanguageResult } from "@/lib/types";

const SAMPLES = [
  {
    label: "Glowing review",
    text: "Absolutely love this product! The build quality is fantastic, delivery was fast, and the customer support team was incredibly helpful. Best purchase I've made all year — highly recommend to anyone on the fence.",
  },
  {
    label: "Frustrated complaint",
    text: "This is the worst experience I've had with an app. It crashed three times today, support never replied to my emails, and I wasted an entire afternoon trying to recover my data. Extremely disappointed.",
  },
  {
    label: "Spammy promo",
    text: "CONGRATULATIONS!!! You have been selected to WIN a FREE $1000 gift card. Click here now to claim your prize before it's too late! Limited time offer, act now, no obligation required!!!",
  },
  {
    label: "Neutral news",
    text: "The city council announced today that the new public transit line will begin construction next spring. Officials said the project is expected to take approximately eighteen months to complete.",
  },
];

import { SettingsModal } from "@/components/settings/settings-modal";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";
import { Settings } from "lucide-react";

export default function AnalyzerPage() {
  const [text, setText] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  const addAnalysis = useAppStore((s) => s.addAnalysis);
  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const activeLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  // Real-time language detection state calculated live as user types
  const liveLanguage = React.useMemo<LanguageResult | null>(() => {
    if (!text.trim() || text.trim().length < 2) return null;
    return detectLanguage(text);
  }, [text]);

  async function handleAnalyze() {
    if (!text.trim()) {
      setError("Please enter some text to analyze.");
      return;
    }
    if (text.trim().length < 3) {
      setError("Text is too short to analyze meaningfully.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const analysis = await analyzeText(text, { source: "manual" });
      setResult(analysis);
      addAnalysis(analysis);
      toast.success(`Analysis complete`, {
        description: `Language detected: ${analysis.language.flag} ${analysis.language.name} (${analysis.language.confidence}% match). Target preference: ${activeLangObj.name}. Saved to history.`,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong while analyzing the text.");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setText("");
    setResult(null);
    setError(null);
  }

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        eyebrow="Unified Analyzer"
        title="Text Analyzer"
        description="Enter any text and run sentiment, topic, spam, and real-time language analysis together in a single pass."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSettingsOpen(true)}
            className="gap-2 border-[#D8CCBA] text-[#383028]"
          >
            <Settings className="size-4 text-[#A86B52]" />
            <span>Target: {activeLangObj.flag} {activeLangObj.name} (Live)</span>
          </Button>
        }
      />

      <Card className="mb-6 relative overflow-hidden">
        <CardContent className="space-y-4 pt-6">
          {/* Top Live Bar inside Card */}
          <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone">Real-Time Analytics</span>
            </div>
            <LiveLanguageBadge language={liveLanguage} textLength={text.trim().length} />
          </div>

          <Textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Paste a review, message, email, comment, or any block of text you'd like to analyze…"
            className="min-h-44 text-sm leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground mr-1">Try:</span>
              {SAMPLES.map((s) => (
                <Button
                  key={s.label}
                  variant="secondary"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => {
                    setText(s.text);
                    setError(null);
                  }}
                >
                  {s.label}
                </Button>
              ))}
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">{wordCount} words · {text.length} chars</span>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              <AlertTriangle className="size-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            <Button onClick={handleAnalyze} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
              {loading ? "Analyzing…" : "Analyze Text"}
            </Button>
            <Button variant="ghost" onClick={handleClear} disabled={loading && !text}>
              <Eraser />
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="space-y-3">
                <Skeleton className="h-4 w-40" />
                <div className="flex gap-6">
                  <Skeleton className="h-24 w-24 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {!loading && result && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="espresso">Analyzed just now</Badge>
              <LiveLanguageBadge language={result.language} textLength={result.text.length} variant="compact" />
              <span className="text-xs text-muted-foreground hidden sm:inline">Results are saved automatically to your History.</span>
            </div>
          </div>
          <AnalysisResultView result={result} />
        </div>
      )}

      {!loading && !result && !error && (
        <EmptyState
          icon={Sparkles}
          title="No analysis yet"
          description="Enter text in any language above or pick a sample to see real-time language detection, sentiment, topics, and linguistic analytics."
        />
      )}

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );
}
