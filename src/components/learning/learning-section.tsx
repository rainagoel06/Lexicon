"use client";

import * as React from "react";
import { Sparkles, Compass, CheckCircle2, ArrowRight, Settings, Layers } from "lucide-react";
import { ProgressCard } from "./progress-card";
import { QuoteCard } from "./quote-card";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";
import { QuizModal } from "./quiz-modal";

export function LearningSection({ onOpenSettings }: { onOpenSettings?: () => void }) {
  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const learningStage = useSettingsStore((s) => s.learningStage);
  const setLearningStage = useSettingsStore((s) => s.setLearningStage);
  const [quizOpen, setQuizOpen] = React.useState(false);

  const activeLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <section className="py-16 md:py-24 bg-[#F7F3EC] border-t border-[#EAE0D0]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9C8A79] mb-2">
              <Compass className="size-3.5 text-[#A86B52]" />
              <span>LANGUAGE &amp; LEARNING JOURNEY</span>
            </div>
            <h2 className="font-serif-custom text-3xl sm:text-4xl leading-[1.18] font-semibold text-[#251F1A]">
              Master <em className="italic font-normal">{activeLangObj.name}</em> step by step.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setQuizOpen(true)}
              className="inline-flex items-center gap-2 bg-[#251F1A] text-[#F9F6F0] hover:bg-[#3D332B] px-4 py-2 rounded-full text-xs font-semibold shadow-sm transition-all"
            >
              <Sparkles className="size-3.5 text-[#A86B52]" />
              <span>Start Stage {learningStage} Quiz</span>
            </button>
            <button
              onClick={onOpenSettings}
              className="inline-flex items-center gap-2 bg-[#FDFBF7] border border-[#D8CCBA] text-[#383028] px-4 py-2 rounded-full text-xs font-semibold hover:bg-white shadow-xs transition-all"
            >
              <Settings className="size-3.5 text-[#A86B52]" />
              <span>Settings: {activeLangObj.flag} {activeLangObj.name} (Live)</span>
            </button>
          </div>
        </div>

        {/* 1. HORIZONTALLY EXPANDED QUOTE CARD */}
        <div className="w-full">
          <QuoteCard />
        </div>

        {/* 2. LEARNING JOURNEY STAGES & PROGRESS CARD SIDE-BY-SIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          
          {/* Left Column: Learning Journey Stages Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-[#E6DCC9]">
              <h3 className="font-sans font-bold text-lg text-[#251F1A] flex items-center gap-2">
                <Layers className="size-4 text-[#A86B52]" />
                Learning Journey
              </h3>
              <span className="text-xs text-[#766E65] font-medium">Stage {learningStage} of 3 Active</span>
            </div>

            <div className="space-y-4">
              {/* Stage 1 */}
              <div
                onClick={() => setLearningStage(1)}
                className={`cursor-pointer p-6 rounded-2xl border transition-all ${
                  learningStage === 1
                    ? "bg-[#FDFBF7] border-[#A86B52] shadow-sm"
                    : "bg-[#F7F3EC] border-[#E6DCC9] hover:bg-[#FDFBF7]/80"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#A86B52]/15 text-[#A86B52] font-bold text-xs">
                      1
                    </span>
                    <div>
                      <h4 className="font-semibold text-base text-[#251F1A]">Stage 1: Foundation &amp; Vocabulary</h4>
                      <p className="text-xs text-[#73675B] mt-0.5">
                        Build core lexical memory, word definitions, and sentence foundations in {activeLangObj.name}.
                      </p>
                    </div>
                  </div>
                  {learningStage === 1 && <CheckCircle2 className="size-5 text-[#A86B52] shrink-0" />}
                </div>
              </div>

              {/* Stage 2 */}
              <div
                onClick={() => setLearningStage(2)}
                className={`cursor-pointer p-6 rounded-2xl border transition-all relative ${
                  learningStage === 2
                    ? "bg-[#FDFBF7] border-[#A86B52] shadow-md ring-2 ring-[#A86B52]/20"
                    : "bg-[#F7F3EC] border-[#E6DCC9] hover:bg-[#FDFBF7]/80"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#A86B52] text-[#F9F6F0] font-bold text-xs shadow-xs">
                      2
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-base text-[#251F1A]">Stage 2: Real-Time Comprehension &amp; Context</h4>
                        <span className="bg-[#A86B52]/10 text-[#A86B52] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                          Current Stage
                        </span>
                      </div>
                      <p className="text-xs text-[#73675B] mt-1 leading-relaxed">
                        Understand contextual phrasing, reading fluency, and real-time AI translations.
                      </p>
                    </div>
                  </div>
                  {learningStage === 2 && <CheckCircle2 className="size-5 text-[#A86B52] shrink-0" />}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6DCC9]/60 flex items-center justify-between text-xs text-[#766E65]">
                  <span>Connected Progress Metrics</span>
                  <span className="font-semibold text-[#251F1A] flex items-center gap-1">
                    Active Tracking <ArrowRight className="size-3 text-[#A86B52]" />
                  </span>
                </div>
              </div>

              {/* Stage 3 */}
              <div
                onClick={() => setLearningStage(3)}
                className={`cursor-pointer p-6 rounded-2xl border transition-all ${
                  learningStage === 3
                    ? "bg-[#FDFBF7] border-[#A86B52] shadow-sm"
                    : "bg-[#F7F3EC] border-[#E6DCC9] hover:bg-[#FDFBF7]/80"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#A86B52]/15 text-[#A86B52] font-bold text-xs">
                      3
                    </span>
                    <div>
                      <h4 className="font-semibold text-base text-[#251F1A]">Stage 3: Conversational Fluency &amp; AI Intelligence</h4>
                      <p className="text-xs text-[#73675B] mt-0.5">
                        Fluid dialogue, accent nuance, and advanced sentiment analysis across {activeLangObj.name}.
                      </p>
                    </div>
                  </div>
                  {learningStage === 3 && <CheckCircle2 className="size-5 text-[#A86B52] shrink-0" />}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Progress Card placed beside Learning Journey */}
          <div className="lg:col-span-5 pt-8 lg:pt-10">
            <ProgressCard />
          </div>

        </div>

      </div>

      <QuizModal open={quizOpen} onOpenChange={setQuizOpen} />
    </section>
  );
}
