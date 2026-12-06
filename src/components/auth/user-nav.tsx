"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogIn, LogOut, ShieldCheck, ChevronUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/lib/auth-store";
import { AuthModal } from "./auth-modal";

interface UserNavProps {
  compact?: boolean;
}

export function UserNav({ compact = false }: UserNavProps) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalTab] = React.useState<"login" | "signup">("login");

  if (!hasHydrated) return null;

  function handleLogout() {
    logout();
    toast.info("Logged out", { description: "You have been signed out." });
    router.replace("/login?tab=signup");
  }

  function openAuth(tab: "login" | "signup" = "login") {
    router.push(`/login?tab=${tab}`);
  }

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "LX";

  return (
    <>
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2.5 w-full rounded-lg px-2.5 py-2 text-left hover:bg-white/10 transition-colors outline-none cursor-pointer group"
            >
              <Avatar className="size-8 border border-white/20 shrink-0">
                {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
                <AvatarFallback className="bg-clay text-cream text-xs font-semibold">
                  {initials}
                </AvatarFallback>
              </Avatar>

              {!compact && (
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-cream truncate">{user.name}</p>
                  <p className="text-[11px] text-cream/60 truncate">{user.email}</p>
                </div>
              )}

              {!compact && <ChevronUp className="size-3.5 text-cream/40 group-hover:text-cream" />}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 p-1.5 bg-card border-clay/30">
            <DropdownMenuLabel className="font-normal p-2">
              <div className="flex flex-col space-y-1">
                <p className="text-xs font-semibold text-espresso">{user.name}</p>
                <p className="text-[11px] text-stone truncate">{user.email}</p>
                <Badge variant="success" className="w-fit text-[10px] gap-1 mt-1">
                  <ShieldCheck className="size-3" /> Active Session
                </Badge>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-xs text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer gap-2"
            >
              <LogOut className="size-3.5" />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="flex items-center gap-1.5 w-full">
          <Button
            type="button"
            size="sm"
            onClick={() => openAuth("login")}
            className="w-full text-xs font-semibold gap-1.5 bg-clay hover:bg-clay-light text-cream h-8"
          >
            <LogIn className="size-3.5" />
            Sign In / Register
          </Button>
        </div>
      )}

      <AuthModal open={modalOpen} onOpenChange={setModalOpen} defaultTab={modalTab} />
    </>
  );
}

