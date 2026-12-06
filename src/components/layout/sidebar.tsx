"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-config";
import { Feather } from "lucide-react";
import { UserNav } from "@/components/auth/user-nav";

import { SettingsModal } from "@/components/settings/settings-modal";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";
import { Settings } from "lucide-react";
import * as React from "react";

export function Sidebar() {
  const pathname = usePathname();
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const activeLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col fixed inset-y-0 left-0 z-30 w-64 h-screen bg-espresso text-cream border-r border-white/10">
        <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/10 shrink-0">
          <div className="flex size-9 items-center justify-center rounded-lg bg-clay/90">
            <Feather className="size-4.5 text-cream" strokeWidth={2} />
          </div>
          <div>
            <p className="font-display text-[15px] font-semibold leading-tight text-cream">Lingo</p>
            <p className="text-[11px] text-cream/50 tracking-wide leading-tight">Text Intelligence</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-thin">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-clay text-cream shadow-sm"
                    : "text-cream/65 hover:bg-white/5 hover:text-cream"
                )}
              >
                <Icon className={cn("size-4.5 shrink-0", active ? "text-cream" : "text-cream/50 group-hover:text-cream/80")} />
                <div className="flex flex-col leading-tight">
                  <span className="font-medium">{item.label}</span>
                  <span className={cn("text-[11px]", active ? "text-cream/75" : "text-cream/35")}>
                    {item.description}
                  </span>
                </div>
              </Link>
            );
          })}

          {/* Settings Nav Item */}
          <button
            onClick={() => setSettingsOpen(true)}
            className="w-full text-left group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors text-cream/65 hover:bg-white/5 hover:text-cream mt-2 border-t border-white/5 pt-3"
          >
            <div className="flex items-center gap-3">
              <Settings className="size-4.5 shrink-0 text-cream/50 group-hover:text-cream/80" />
              <div className="flex flex-col leading-tight">
                <span className="font-medium">Settings</span>
                <span className="text-[11px] text-cream/35">Real-time preference</span>
              </div>
            </div>
            <span className="text-[10px] bg-clay/40 text-cream px-1.5 py-0.5 rounded font-medium">
              {activeLangObj.flag}
            </span>
          </button>
        </nav>

        {/* User Session Nav in Sidebar Footer */}
        <div className="p-3 border-t border-white/10 bg-white/5 shrink-0">
          <UserNav />
        </div>
      </aside>

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  );
}
