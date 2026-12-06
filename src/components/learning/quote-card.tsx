"use client";

import * as React from "react";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";

export function QuoteCard({ className = "" }: { className?: string }) {
  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <div
      className={`w-full bg-[#F5EFE6] border border-[#E8DFD1] rounded-2xl sm:rounded-3xl px-8 sm:px-12 md:px-16 py-8 sm:py-10 shadow-[0_2px_16px_rgba(56,42,32,0.03)] relative overflow-hidden flex flex-col justify-between min-h-[185px] ${className}`}
    >
      {/* Top Left Sparkle Star */}
      <div className="relative z-10 mb-3 flex items-center justify-between">
        <span className="text-[#966B4B] text-lg leading-none font-serif">✦</span>
        {preferredLanguage !== "en" && (
          <span className="text-xs font-semibold text-[#8C5D47] bg-[#A86B52]/10 px-3 py-1 rounded-full">
            {langObj.flag} {langObj.name} Real-Time Mode
          </span>
        )}
      </div>

      {/* Main Quote Text - Wide & Horizontally Expanded */}
      <div className="relative z-10 mb-6 max-w-5xl">
        <h3 className="font-serif-custom italic text-2xl sm:text-3xl md:text-4xl font-normal text-[#38271D] leading-snug tracking-tight">
          &ldquo;{langObj.quote}&rdquo;
        </h3>
      </div>

      {/* Horizontal Divider & LINGO Author Tag */}
      <div className="relative z-10 pt-5 border-t border-[#E5DAC9]/90 flex items-center">
        <span className="text-[#857467] text-xs font-semibold tracking-[0.25em] uppercase flex items-center gap-2">
          <span>—</span> LINGO
        </span>
      </div>

      {/* Background Graphic Watermark (Angled Pill/Feather Outline Motif) */}
      <div className="absolute right-0 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-45">
        <svg
          width="260"
          height="190"
          viewBox="0 0 260 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#E4D7C5]"
        >
          <rect
            x="50"
            y="20"
            width="160"
            height="90"
            rx="45"
            transform="rotate(-42 130 65)"
            stroke="currentColor"
            strokeWidth="5"
          />
          <line
            x1="20"
            y1="65"
            x2="240"
            y2="65"
            transform="rotate(-42 130 65)"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </div>
    </div>
  );
}
