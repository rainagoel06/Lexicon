"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Feather } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-config";
import { UserNav } from "@/components/auth/user-nav";

import { SettingsModal } from "@/components/settings/settings-modal";
import { Settings } from "lucide-react";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  return (
    <>
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-border bg-[#F7F3EC]/95 backdrop-blur px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-clay">
            <Feather className="size-4 text-cream" />
          </div>
          <span className="font-display text-sm font-semibold text-[#251F1A]">Lingo</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-[#251F1A]"
            onClick={() => setSettingsOpen(true)}
            title="Settings"
          >
            <Settings className="size-4 text-[#A86B52]" />
          </Button>
          <UserNav compact />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 flex flex-col bg-espresso text-cream">
              <SheetHeader className="border-b border-white/10 p-4">
                <SheetTitle className="text-cream flex items-center gap-2">
                  <Feather className="size-4 text-clay" /> Lingo
                </SheetTitle>
              </SheetHeader>
              <nav className="flex-1 px-3 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        active ? "bg-clay text-cream" : "text-cream/65 hover:bg-white/5 hover:text-cream"
                      )}
                    >
                      <Icon className="size-4.5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}

                <button
                  onClick={() => {
                    setOpen(false);
                    setSettingsOpen(true);
                  }}
                  className="w-full text-left flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-cream/65 hover:bg-white/5 hover:text-cream mt-2 border-t border-white/5 pt-3"
                >
                  <Settings className="size-4.5 text-cream/50" />
                  <span className="font-medium">Settings (Real-time)</span>
                </button>
              </nav>
              <div className="p-4 border-t border-white/10 bg-white/5">
                <UserNav />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  );
}
