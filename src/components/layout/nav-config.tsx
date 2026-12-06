import { LayoutDashboard, Sparkles, Database, History } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, description: "KPIs & insights" },
  { href: "/analyzer", label: "Text Analyzer", icon: Sparkles, description: "Sentiment · Topic · Spam" },
  { href: "/dataset", label: "Dataset Analyzer", icon: Database, description: "Batch CSV / Excel" },
  { href: "/history", label: "History", icon: History, description: "Past analyses" },
] as const;
