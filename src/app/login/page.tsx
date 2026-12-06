"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  Sparkles,
  Feather,
  AlertCircle,
  ShieldCheck,
  BrainCircuit,
  PieChart,
  Tag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/auth-store";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultTabParam = searchParams.get("tab");

  const user = useAuthStore((s) => s.user);
  const login = useAuthStore((s) => s.login);
  const signup = useAuthStore((s) => s.signup);
  const demoLogin = useAuthStore((s) => s.demoLogin);

  const [tab, setTab] = React.useState<"login" | "signup">(
    defaultTabParam === "login" ? "login" : "signup"
  );
  const [prevTabParam, setPrevTabParam] = React.useState<string | null>(defaultTabParam);

  if (defaultTabParam !== prevTabParam) {
    setPrevTabParam(defaultTabParam);
    if (defaultTabParam === "login" || defaultTabParam === "signup") {
      setTab(defaultTabParam);
    }
  }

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

  React.useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);

    const res = login(loginEmail, loginPassword);
    if (!res.success) {
      setLoginError(res.error || "Invalid email or password.");
      return;
    }

    toast.success("Welcome back!", { description: `Signed in as ${loginEmail}` });
    router.replace("/");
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
    router.replace("/");
  }

  function handleDemoLogin() {
    demoLogin();
    toast.success("Signed in with Demo Account", {
      description: "Welcome back, Raina Goel!",
    });
    router.replace("/");
  }

  return (
    <div className="min-h-screen w-full bg-paper flex flex-col justify-between selection:bg-clay selection:text-cream">
      {/* Top Navbar */}
      <header className="w-full border-b border-border/60 bg-paper/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-clay text-cream shadow-md">
              <Feather className="size-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold text-espresso tracking-tight">Lexicon</span>
              <span className="text-[10px] uppercase font-semibold text-clay ml-2 tracking-wider bg-clay/10 px-2 py-0.5 rounded-full">
                AI Platform
              </span>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleDemoLogin} className="gap-1.5 text-xs font-semibold">
            <Sparkles className="size-3.5 text-clay" />
            Quick Demo Access
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Form Card */}
          <div className="lg:col-span-6 w-full">
            <Card className="shadow-xl border-clay/20 bg-card overflow-hidden">
              <div className="bg-espresso text-cream p-6 text-center relative overflow-hidden">
                <div className="absolute -right-6 -top-6 size-24 rounded-full bg-clay/20 blur-xl" />
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-clay/90 shadow-md mb-3">
                  <Feather className="size-6 text-cream" />
                </div>
                <h1 className="font-display text-2xl font-bold text-cream">
                  {tab === "signup" ? "Create Your Lexicon Account" : "Sign In to Lexicon"}
                </h1>
                <p className="text-cream/70 text-xs mt-1 max-w-sm mx-auto">
                  Access your text analytics, sentiment trends, spam detection & saved history.
                </p>
              </div>

              <CardContent className="p-6 sm:p-8 space-y-6">
                <Tabs value={tab} onValueChange={(v) => setTab(v as "login" | "signup")} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-muted/60 p-1 mb-4">
                    <TabsTrigger value="signup" className="gap-2 text-xs font-semibold">
                      <UserPlus className="size-3.5" /> Register
                    </TabsTrigger>
                    <TabsTrigger value="login" className="gap-2 text-xs font-semibold">
                      <LogIn className="size-3.5" /> Sign In
                    </TabsTrigger>
                  </TabsList>

                  {/* Sign Up Form */}
                  <TabsContent value="signup" className="space-y-4 focus-visible:outline-none">
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                      {signupError && (
                        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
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
                          className="h-10 text-xs"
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
                          className="h-10 text-xs"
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
                            className="h-10 text-xs pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignupPassword(!showSignupPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showSignupPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          </button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full h-10 text-xs font-semibold gap-2 bg-clay hover:bg-clay-light text-cream shadow">
                        <UserPlus className="size-4" />
                        Create Account
                      </Button>
                    </form>
                  </TabsContent>

                  {/* Sign In Form */}
                  <TabsContent value="login" className="space-y-4 focus-visible:outline-none">
                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                      {loginError && (
                        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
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
                          className="h-10 text-xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="login-password" className="text-xs text-stone font-medium">
                            Password
                          </Label>
                        </div>
                        <div className="relative">
                          <Input
                            id="login-password"
                            type={showLoginPassword ? "text" : "password"}
                            required
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="••••••••"
                            className="h-10 text-xs pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showLoginPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          </button>
                        </div>
                      </div>

                      <Button type="submit" className="w-full h-10 text-xs font-semibold gap-2 bg-clay hover:bg-clay-light text-cream shadow">
                        <LogIn className="size-4" />
                        Sign In to Lexicon
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>

                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <span className="relative bg-card px-3 text-[11px] text-muted-foreground uppercase font-medium">
                    Or continue with
                  </span>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDemoLogin}
                  className="w-full h-10 text-xs font-semibold gap-2 border-clay/30 hover:border-clay hover:bg-clay/5 transition-all"
                >
                  <Sparkles className="size-4 text-clay" />
                  1-Click Instant Demo Sign In
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Feature Showcase Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Badge variant="outline" className="mb-3 border-clay/40 text-clay font-semibold gap-1.5 px-3 py-1">
                <BrainCircuit className="size-3.5" /> Next-Gen NLP Suite
              </Badge>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso leading-tight">
                Unlock deep insights from any text payload.
              </h2>
              <p className="text-sm text-stone mt-2 leading-relaxed">
                Lexicon processes single passages or bulk CSV/Excel files using multi-layered NLP pipelines — detecting sentiment, topic categorizations, and spam indicators in milliseconds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FeatureCard
                icon={PieChart}
                title="Sentiment Engine"
                description="Fine-grained classification with confidence scoring & polarity breakdowns."
              />
              <FeatureCard
                icon={ShieldCheck}
                title="Spam Classification"
                description="Detect promotional noise, phish patterns & spam instantly."
              />
              <FeatureCard
                icon={Tag}
                title="Topic Clustering"
                description="Automatic categorization across tech, finance, support & custom tags."
              />
              <FeatureCard
                icon={CheckCircle2}
                title="Secure Sessioning"
                description="Your workspace and history remain strictly private to your session."
              />
            </div>

            <div className="p-4 rounded-xl bg-espresso text-cream flex items-center justify-between border border-white/10 shadow-lg">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-cream flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-sage" /> Ready to test instantly?
                </p>
                <p className="text-[11px] text-cream/70">Click Demo Access above to explore without registration.</p>
              </div>
              <Button size="sm" onClick={handleDemoLogin} className="bg-clay text-cream hover:bg-clay-light text-xs gap-1">
                Try Demo <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lexicon AI Intelligence Platform. All rights reserved.
      </footer>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-card border border-border/80 shadow-sm hover:border-clay/40 transition-colors">
      <div className="flex size-8 items-center justify-center rounded-lg bg-clay/10 text-clay mb-2.5">
        <Icon className="size-4" />
      </div>
      <h3 className="font-display text-xs font-bold text-espresso">{title}</h3>
      <p className="text-[11px] text-stone mt-1 leading-relaxed">{description}</p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen w-full bg-paper flex items-center justify-center text-sm text-stone">
          Loading authentication page…
        </div>
      }
    >
      <LoginFormContent />
    </React.Suspense>
  );
}
