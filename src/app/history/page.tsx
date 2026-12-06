"use client";

import * as React from "react";
import { toast } from "sonner";
import { History as HistoryIcon, Search, Trash2, Eye, X } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AnalysisResultView } from "@/components/analysis/analysis-result-view";
import { useAppStore } from "@/lib/store";
import { SENTIMENT_BADGE, formatDateTime, timeAgo, truncate } from "@/lib/format";
import type { AnalysisResult, SentimentLabel } from "@/lib/types";

export default function HistoryPage() {
  const history = useAppStore((s) => s.history);
  const removeAnalysis = useAppStore((s) => s.removeAnalysis);
  const clearHistory = useAppStore((s) => s.clearHistory);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  const [query, setQuery] = React.useState("");
  const [sentimentFilter, setSentimentFilter] = React.useState<string>("all");
  const [spamFilter, setSpamFilter] = React.useState<string>("all");
  const [selected, setSelected] = React.useState<AnalysisResult | null>(null);

  const filtered = React.useMemo(() => {
    return history.filter((h) => {
      if (query && !h.text.toLowerCase().includes(query.toLowerCase())) return false;
      if (sentimentFilter !== "all" && h.sentiment.label !== sentimentFilter) return false;
      if (spamFilter !== "all" && h.spam.label !== spamFilter) return false;
      return true;
    });
  }, [history, query, sentimentFilter, spamFilter]);

  function handleDelete(id: string) {
    removeAnalysis(id);
    toast.success("Analysis removed from history");
  }

  function handleClearAll() {
    clearHistory();
    toast.success("History cleared");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        eyebrow="Analysis Log"
        title="History"
        description="Search, filter, and revisit every analysis you've run — saved automatically on this device."
        actions={
          history.length > 0 ? (
            <Button variant="outline" size="sm" onClick={handleClearAll}>
              <Trash2 />
              Clear all
            </Button>
          ) : undefined
        }
      />

      {!hasHydrated ? (
        <div className="text-sm text-muted-foreground py-16 text-center">Loading history…</div>
      ) : history.length === 0 ? (
        <EmptyState
          icon={HistoryIcon}
          title="No analyses yet"
          description="Run a text through the Analyzer or Dataset tool and it will show up here for review later."
        />
      ) : (
        <>
          <Card className="mb-5">
            <div className="flex flex-col sm:flex-row gap-3 px-5">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search analyzed text…"
                  className="pl-9"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
              <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Sentiment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All sentiments</SelectItem>
                  <SelectItem value="Positive">Positive</SelectItem>
                  <SelectItem value="Negative">Negative</SelectItem>
                  <SelectItem value="Neutral">Neutral</SelectItem>
                </SelectContent>
              </Select>
              <Select value={spamFilter} onValueChange={setSpamFilter}>
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Spam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All results</SelectItem>
                  <SelectItem value="Spam">Spam</SelectItem>
                  <SelectItem value="Not Spam">Not Spam</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {filtered.length === 0 ? (
            <EmptyState icon={Search} title="No matches" description="Try adjusting your search or filters." />
          ) : (
            <Card className="py-0 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Text</TableHead>
                    <TableHead>Sentiment</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead>Spam</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell className="max-w-[280px] whitespace-normal">
                        <p className="text-sm text-foreground/90 line-clamp-2">{truncate(h.text, 110)}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={SENTIMENT_BADGE[h.sentiment.label as SentimentLabel]}>
                          {h.sentiment.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{h.topic.topic}</TableCell>
                      <TableCell>
                        <Badge variant={h.spam.label === "Spam" ? "destructive" : "success"}>{h.spam.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {h.source}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground" title={formatDateTime(h.createdAt)}>
                        {timeAgo(h.createdAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="size-8" onClick={() => setSelected(h)}>
                            <Eye className="size-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="size-8" onClick={() => handleDelete(h.id)}>
                            <Trash2 className="size-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
          <p className="text-xs text-muted-foreground mt-3">
            Showing {filtered.length} of {history.length} saved analyses.
          </p>
        </>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selected ? truncate(selected.text, 80) : ""}</DialogTitle>
            <DialogDescription>
              {selected ? formatDateTime(selected.createdAt) : ""}
            </DialogDescription>
          </DialogHeader>
          {selected && <AnalysisResultView result={selected} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
