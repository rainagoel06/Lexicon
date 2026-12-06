import type { SentimentLabel } from "@/lib/types";

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return `${d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })} · ${d.toLocaleTimeString(
    undefined,
    { hour: "2-digit", minute: "2-digit" }
  )}`;
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return "just now";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 30) return `${day}d ago`;
  return formatDate(iso);
}

export function truncate(text: string, len = 90): string {
  const t = text.trim().replace(/\s+/g, " ");
  return t.length > len ? t.slice(0, len - 1) + "…" : t;
}

export function formatSeconds(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export const SENTIMENT_COLORS: Record<SentimentLabel, string> = {
  Positive: "var(--sage)",
  Negative: "var(--destructive)",
  Neutral: "var(--stone)",
};

export const SENTIMENT_BADGE: Record<SentimentLabel, "success" | "destructive" | "muted"> = {
  Positive: "success",
  Negative: "destructive",
  Neutral: "muted",
};
