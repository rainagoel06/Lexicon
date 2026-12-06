"use client";

import * as React from "react";
import { useSettingsStore } from "@/lib/settings-store";

export function ProgressCard({ className = "" }: { className?: string }) {
  const progress = useSettingsStore((s) => s.progress);

  const items = [
    { label: "Vocabulary", value: progress.vocabulary },
    { label: "Reading", value: progress.reading },
    { label: "Listening", value: progress.listening },
    { label: "Conversation", value: progress.conversation },
  ];

  return (
    <div
      className={`bg-[#FAF6F0] border border-[#EBE2D5] rounded-3xl p-8 sm:p-10 shadow-[0_4px_24px_rgba(56,42,32,0.04)] transition-all ${className}`}
    >
      <h3 className="font-serif-custom text-3xl sm:text-4xl text-[#3B2C23] mb-8 font-normal tracking-tight">
        Progress
      </h3>

      <div className="space-y-6 sm:space-y-7">
        {items.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-base sm:text-lg">
              <span className="font-medium text-[#35271E] tracking-tight">
                {item.label}
              </span>
              <span className="text-sm sm:text-base text-[#8C7A6D] font-normal">
                {item.value}%
              </span>
            </div>
            <div className="h-2 sm:h-2.5 w-full bg-[#EFE8DC] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#9E7751] rounded-full transition-all duration-700 ease-out"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
