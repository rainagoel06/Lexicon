"use client";

import * as React from "react";
import { toast } from "sonner";
import { Settings, Globe, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSettingsStore, SUPPORTED_LANGUAGES } from "@/lib/settings-store";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  const preferredLanguage = useSettingsStore((s) => s.preferredLanguage);
  const setPreferredLanguage = useSettingsStore((s) => s.setPreferredLanguage);
  const autoDetect = useSettingsStore((s) => s.autoDetect);
  const setAutoDetect = useSettingsStore((s) => s.setAutoDetect);

  const selectedLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === preferredLanguage) || SUPPORTED_LANGUAGES[0];

  function handleLanguageChange(code: string) {
    setPreferredLanguage(code);
    const lang = SUPPORTED_LANGUAGES.find((l) => l.code === code);
    toast.success("Real-Time Preference Updated", {
      description: `Target language set to ${lang?.flag} ${lang?.name}. App updated instantly.`,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden bg-[#FDFBF7] border-[#EADFCF] shadow-2xl">
        {/* Modal Header */}
        <div className="bg-[#241E1A] text-[#F9F6F0] p-6 space-y-1 relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#A86B52] shadow-inner">
              <Settings className="size-5 text-[#F9F6F0]" />
            </div>
            <div>
              <DialogTitle className="font-serif-custom text-xl text-[#F9F6F0] font-semibold">
                Lingo Platform Settings
              </DialogTitle>
              <DialogDescription className="text-[#EBE3D5]/70 text-xs mt-0.5">
                Manage real-time language preferences, AI engine defaults &amp; display options.
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Real-Time Language Preference */}
          <div className="space-y-2.5 p-4 rounded-xl bg-[#F7F3EC] border border-[#E6DCC9]">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-bold uppercase tracking-wider text-[#766E65] flex items-center gap-1.5">
                <Globe className="size-3.5 text-[#A86B52]" />
                Real-Time Language Preference
              </Label>
              <span className="text-[11px] font-semibold text-[#A86B52] bg-[#A86B52]/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="size-3" /> Live Active
              </span>
            </div>
            <p className="text-xs text-[#60554A] leading-relaxed">
              Select your primary target language. Quotes, translation suggestions, and AI analyzer tools adapt instantly.
            </p>

            <Select value={preferredLanguage} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-full bg-[#FDFBF7] border-[#D8CCBA] text-sm h-10 font-medium text-[#251F1A]">
                <SelectValue placeholder="Select preferred language" />
              </SelectTrigger>
              <SelectContent className="bg-[#FDFBF7] border-[#D8CCBA]">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code} className="text-sm">
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-xs text-[#766E65]">({lang.nativeName})</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Live Preview Quote Box */}
            <div className="pt-2 border-t border-[#E6DCC9]/60">
              <p className="text-[11px] text-[#766E65] font-medium mb-1">Live Quote Preview:</p>
              <p className="font-serif-custom italic text-xs text-[#251F1A] bg-[#FDFBF7] p-2.5 rounded-lg border border-[#E6DCC9]">
                &ldquo;{selectedLangObj.quote}&rdquo;
              </p>
            </div>
          </div>

          {/* Auto Language Detection Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-[#F7F3EC] border border-[#E6DCC9]">
            <div className="space-y-0.5 pr-4">
              <Label className="text-sm font-semibold text-[#251F1A]">Auto Language Detection</Label>
              <p className="text-xs text-[#60554A]">
                Automatically detect input language in Text &amp; Dataset Analyzer tools.
              </p>
            </div>
            <Switch checked={autoDetect} onCheckedChange={setAutoDetect} />
          </div>

          {/* Footer Action */}
          <div className="flex justify-end pt-2">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="bg-[#251F1A] text-[#F9F6F0] hover:bg-[#3D332B] h-9 text-xs font-semibold px-5 rounded-full"
            >
              Done &amp; Apply
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
