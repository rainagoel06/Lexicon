"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Feather, Shield } from "lucide-react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/login";
  const isLandingPage = pathname === "/";

  React.useEffect(() => {
    if (!hasHydrated) return;

    // Require authentication only for internal app workspace routes
    if (!user && !isLoginPage && !isLandingPage) {
      router.replace("/login?tab=signup");
    } else if (user && isLoginPage) {
      router.replace("/");
    }
  }, [user, hasHydrated, isLoginPage, isLandingPage, router]);

  // Loading state while store hydrates
  if (!hasHydrated) {
    return (
      <div className="min-h-screen w-full bg-[#241E1A] flex flex-col items-center justify-center text-[#F9F6F0] p-4">
        <div className="flex flex-col items-center space-y-4 animate-pulse">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-clay/90 shadow-xl">
            <Feather className="size-7 text-cream animate-bounce" />
          </div>
          <div className="text-center">
            <h2 className="font-display text-xl font-semibold text-cream">Lingo</h2>
            <p className="text-xs text-cream/60 mt-1">Loading Lingo Platform…</p>
          </div>
        </div>
      </div>
    );
  }

  // Redirecting state when unauthenticated user tries to view protected internal pages
  if (!user && !isLoginPage && !isLandingPage) {
    return (
      <div className="min-h-screen w-full bg-[#241E1A] flex flex-col items-center justify-center text-[#F9F6F0] p-4">
        <div className="flex flex-col items-center space-y-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-clay/30 border border-clay/50">
            <Shield className="size-6 text-cream" />
          </div>
          <p className="text-sm font-medium text-cream/80">Authentication required</p>
          <p className="text-xs text-cream/50">Redirecting to sign in page…</p>
        </div>
      </div>
    );
  }

  // For landing page & login page, render full-width without sidebar layout
  if (isLoginPage || isLandingPage) {
    return <main className="min-h-screen w-full bg-[#F7F3EC]">{children}</main>;
  }

  // For authenticated app workspace pages (/analyzer, /dataset, /history), render full app layout with Sidebar & MobileNav
  return (
    <div className="min-h-screen flex flex-col">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
        <MobileNav />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
