"use client";

import * as React from "react";
import { toast } from "sonner";
import { LogIn, UserPlus, Eye, EyeOff, Sparkles, Feather, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/auth-store";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: "login" | "signup";
}

export function AuthModal({ open, onOpenChange, defaultTab = "login" }: AuthModalProps) {
  const [tab, setTab] = React.useState<"login" | "signup">(defaultTab);

  // Login form state
  const [loginEmail, setLoginEmail] = React.useState("raina@lexicon.ai");
  const [loginPassword, setLoginPassword] = React.useState("password123");
  const [showLoginPassword, setShowLoginPassword] = React.useState(false);
  const [loginError, setLoginError] = React.useState<string | null>(null);

  // Signup form state
  const [signupName, setSignupName] = React.useState("");
  const [signupEmail, setSignupEmail] = React.useState("");
  const [signupPassword, setSignupPassword] = React.useState("");
  const [showSignupPassword, setShowSignupPassword] = React.useState(false);
  const [signupError, setSignupError] = React.useState<string | null>(null);

  const login = useAuthStore((s) => s.login);
  const signup = useAuthStore((s) => s.signup);
  const demoLogin = useAuthStore((s) => s.demoLogin);

  const [prevDefaultTab, setPrevDefaultTab] = React.useState(defaultTab);
  if (prevDefaultTab !== defaultTab) {
    setPrevDefaultTab(defaultTab);
    setTab(defaultTab);
  }

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);

    const res = login(loginEmail, loginPassword);
    if (!res.success) {
      setLoginError(res.error || "Login failed.");
      return;
    }

    toast.success("Welcome back!", { description: `Logged in as ${loginEmail}` });
    onOpenChange(false);
  }

  function handleSignupSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSignupError(null);

    const res = signup(signupName, signupEmail, signupPassword);
    if (!res.success) {
      setSignupError(res.error || "Sign up failed.");
      return;
    }

    toast.success("Account created successfully!", {
      description: `Welcome to Lexicon, ${signupName}!`,
    });
    onOpenChange(false);
  }

  function handleDemoLogin() {
    demoLogin();
    toast.success("Signed in with Demo Account", {
      description: "Welcome back, Raina Goel!",
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-card border-clay/30 shadow-2xl">
        {/* Header decoration */}
        <div className="bg-espresso text-cream p-6 text-center space-y-2 relative overflow-hidden">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-clay/90 shadow-inner">
            <Feather className="size-6 text-cream" />
          </div>
          <DialogHeader className="p-0">
            <DialogTitle className="font-display text-xl text-cream font-semibold text-center">
              Welcome to Lexicon
            </DialogTitle>
            <DialogDescription className="text-cream/70 text-xs text-center">
              Sign in or create an account to save your analysis history & preferences.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6 space-y-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as "login" | "signup")}>
            <TabsList className="grid w-full grid-cols-2 bg-cream/50 p-1">
              <TabsTrigger value="login" className="gap-1.5 text-xs font-semibold">
                <LogIn className="size-3.5" /> Log In
              </TabsTrigger>
              <TabsTrigger value="signup" className="gap-1.5 text-xs font-semibold">
                <UserPlus className="size-3.5" /> Sign Up
              </TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login" className="pt-3">
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                {loginError && (
                  <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="login-email" className="text-xs text-stone font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="text-xs h-9"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="login-password" className="text-xs text-stone font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showLoginPassword ? "text" : "password"}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="text-xs h-9 pr-9"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-espresso"
                    >
                      {showLoginPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-9 text-xs font-semibold gap-2 mt-2">
                  <LogIn className="size-3.5" />
                  Log In to Lexicon
                </Button>
              </form>
            </TabsContent>

            {/* Signup Tab */}
            <TabsContent value="signup" className="pt-3">
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                {signupError && (
                  <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{signupError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <Label htmlFor="signup-name" className="text-xs text-stone font-medium">
                    Full Name
                  </Label>
                  <Input
                    id="signup-name"
                    type="text"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="e.g. Raina Goel"
                    className="text-xs h-9"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-email" className="text-xs text-stone font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="text-xs h-9"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="signup-password" className="text-xs text-stone font-medium">
                    Password (min. 6 characters)
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showSignupPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="••••••••"
                      className="text-xs h-9 pr-9"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-espresso"
                    >
                      {showSignupPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full h-9 text-xs font-semibold gap-2 mt-2">
                  <UserPlus className="size-3.5" />
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="relative flex items-center justify-center pt-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <span className="relative bg-card px-2 text-[11px] text-muted-foreground uppercase">Or</span>
          </div>

          {/* Quick Demo Login Button */}
          <Button
            type="button"
            variant="secondary"
            onClick={handleDemoLogin}
            className="w-full h-9 text-xs font-semibold gap-2 border border-clay/30 hover:border-clay"
          >
            <Sparkles className="size-3.5 text-clay" />
            Instant 1-Click Demo Login
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
