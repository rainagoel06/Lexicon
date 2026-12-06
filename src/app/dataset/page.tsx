"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  UploadCloud,
  FileSpreadsheet,
  Loader2,
  Download,
  RotateCcw,
  AlertTriangle,
  Database,
  X,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
import { SentimentBarChart } from "@/components/charts/sentiment-bar-chart";
import { TopicBarChart } from "@/components/charts/topic-bar-chart";
import { SpamPieChart } from "@/components/charts/spam-pie-chart";
import { parseDatasetFile, type ParsedDataset } from "@/lib/dataset";
import { analyzeBatch } from "@/lib/api";
import { useAppStore } from "@/lib/store";
import { downloadDatasetCsv } from "@/lib/export";
import { truncate, formatDateTime } from "@/lib/format";
import type { DatasetRow, DatasetSummary, SentimentLabel } from "@/lib/types";

const MAX_ROWS = 500;

export default function DatasetPage() {
  const [file, setFile] = React.useState<File | null>(null);
  const [parsed, setParsed] = React.useState<ParsedDataset | null>(null);
  const [textColumn, setTextColumn] = React.useState<string>("");
  const [dragOver, setDragOver] = React.useState(false);
  const [processing, setProcessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [error, setError] = React.useState<string | null>(null);
  const [summary, setSummary] = React.useState<DatasetSummary | null>(null);

  const addAnalyses = useAppStore((s) => s.addAnalyses);
  const addDataset = useAppStore((s) => s.addDataset);
  const datasets = useAppStore((s) => s.datasets);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  async function handleFile(f: File) {
    setError(null);
    setSummary(null);
    const validExt = /\.(csv|xlsx|xls)$/i.test(f.name);
    if (!validExt) {
      setError("Unsupported file type. Please upload a .csv, .xlsx, or .xls file.");
      return;
    }
    try {
      const result = await parseDatasetFile(f);
      if (result.rows.length === 0) {
        setError("No data rows were found in this file.");
        return;
      }
      setFile(f);
      setParsed(result);
      setTextColumn(result.suggestedTextColumn ?? result.headers[0] ?? "");
    } catch {
      setError("Could not parse this file. Make sure it's a valid CSV or Excel spreadsheet.");
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }

  function reset() {
    setFile(null);
    setParsed(null);
    setTextColumn("");
    setSummary(null);
    setError(null);
    setProgress(0);
  }

  async function runAnalysis() {
    if (!parsed || !textColumn || !file) return;
    const rowsToUse = parsed.rows.slice(0, MAX_ROWS);
    const texts = rowsToUse.map((r) => String(r[textColumn] ?? ""));

    setProcessing(true);
    setProgress(0);
    try {
      const results = await analyzeBatch(texts, {
        datasetName: file.name,
        onProgress: (done, total) => setProgress(Math.round((done / total) * 100)),
      });

      const datasetRows: DatasetRow[] = results.map((r, i) => ({
        id: r.id,
        index: i + 1,
        text: r.text,
        sentiment: r.sentiment.label,
        sentimentConfidence: r.sentiment.confidence,
        topic: r.topic.topic,
        spamLabel: r.spam.label,
        spamProbability: r.spam.probability,
        wordCount: r.processing.statistics.words,
      }));

      const sentimentBreakdown: Record<SentimentLabel, number> = { Positive: 0, Negative: 0, Neutral: 0 };
      const spamBreakdown: Record<"Spam" | "Not Spam", number> = { Spam: 0, "Not Spam": 0 };
      const topicBreakdown: Record<string, number> = {};

      for (const row of datasetRows) {
        sentimentBreakdown[row.sentiment]++;
        spamBreakdown[row.spamLabel]++;
        topicBreakdown[row.topic] = (topicBreakdown[row.topic] ?? 0) + 1;
      }

      const newSummary: DatasetSummary = {
        id: `ds_${Date.now().toString(36)}`,
        fileName: file.name,
        createdAt: new Date().toISOString(),
        totalRows: datasetRows.length,
        textColumn,
        rows: datasetRows,
        sentimentBreakdown,
        spamBreakdown,
        topicBreakdown,
      };

      setSummary(newSummary);
      addDataset(newSummary);
      addAnalyses(results);
      toast.success("Batch analysis complete", {
        description: `${datasetRows.length} rows analyzed and added to history.`,
      });
    } catch {
      toast.error("Batch analysis failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  const sentimentChartData = summary
    ? (["Positive", "Negative", "Neutral"] as const).map((k) => ({ name: k, value: summary.sentimentBreakdown[k] }))
    : [];
  const spamChartData = summary
    ? (["Spam", "Not Spam"] as const).map((k) => ({ name: k, value: summary.spamBreakdown[k] }))
    : [];
  const topicChartData = summary
    ? Object.entries(summary.topicBreakdown)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, value]) => ({ name, value }))
    : [];

  const removeDataset = useAppStore((s) => s.removeDataset);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        eyebrow="Batch Processing"
        title="Dataset Analyzer"
        description="Upload a CSV or Excel file and run sentiment, topic, and spam analysis across every row at once."
      />

      {!parsed ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`rounded-xl border-2 border-dashed px-6 py-16 text-center transition-colors ${
            dragOver ? "border-clay bg-cream/60" : "border-border bg-muted/30"
          }`}
        >
          <input
            id="file-upload"
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
          />
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-cream-deep/70 mb-4">
            <UploadCloud className="size-6 text-clay" />
          </div>
          <h3 className="font-display text-lg font-semibold text-espresso">Drag & drop your dataset</h3>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-sm mx-auto">
            Supports .csv, .xlsx, and .xls files. We&rsquo;ll auto-detect the text column and analyze up to {MAX_ROWS} rows.
          </p>
          <label htmlFor="file-upload">
            <Button asChild className="mt-5">
              <span>
                <FileSpreadsheet />
                Choose a file
              </span>
            </Button>
          </label>
          {error && (
            <div className="flex items-center justify-center gap-2 mt-5 text-sm text-destructive">
              <AlertTriangle className="size-4" />
              {error}
            </div>
          )}
        </div>
      ) : (
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="size-4 text-clay" />
                  {file?.name}
                </CardTitle>
                <CardDescription>
                  {parsed.rows.length} rows detected
                  {parsed.rows.length > MAX_ROWS ? ` · analyzing first ${MAX_ROWS}` : ""}
                </CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={reset} disabled={processing}>
                <X className="size-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-sm text-muted-foreground shrink-0">Text column</span>
              <Select value={textColumn} onValueChange={setTextColumn} disabled={processing}>
                <SelectTrigger className="w-full sm:w-64">
                  <SelectValue placeholder="Select column" />
                </SelectTrigger>
                <SelectContent>
                  {parsed.headers.map((h) => (
                    <SelectItem key={h} value={h}>
                      {h}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={runAnalysis} disabled={processing || !textColumn} className="sm:ml-auto">
                {processing ? <Loader2 className="animate-spin" /> : <Database />}
                {processing ? `Analyzing… ${progress}%` : "Run Batch Analysis"}
              </Button>
            </div>

            {processing && <Progress value={progress} />}

            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    {parsed.headers.map((h) => (
                      <TableHead key={h} className={h === textColumn ? "text-clay" : ""}>
                        {h}
                        {h === textColumn && " (text)"}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {parsed.rows.slice(0, 4).map((r, i) => (
                    <TableRow key={i}>
                      {parsed.headers.map((h) => (
                        <TableCell key={h} className="max-w-[220px] truncate text-xs text-muted-foreground">
                          {truncate(String(r[h] ?? ""), 60)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-xs text-muted-foreground">Previewing first 4 of {parsed.rows.length} rows.</p>
          </CardContent>
        </Card>
      )}

      {summary && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="font-display text-lg font-semibold text-espresso">Batch Results</h2>
            <Button variant="outline" size="sm" onClick={() => downloadDatasetCsv(summary.rows, summary.fileName)}>
              <Download />
              Export CSV
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent>
                <p className="text-xs text-muted-foreground">Total rows</p>
                <p className="font-display text-2xl font-semibold text-espresso mt-1">{summary.totalRows}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-xs text-muted-foreground">Spam detected</p>
                <p className="font-display text-2xl font-semibold text-destructive mt-1">
                  {summary.spamBreakdown.Spam}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-xs text-muted-foreground">Positive sentiment</p>
                <p className="font-display text-2xl font-semibold text-sage mt-1">
                  {summary.sentimentBreakdown.Positive}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-xs text-muted-foreground">Top topic</p>
                <p className="font-display text-2xl font-semibold text-clay mt-1 truncate">
                  {Object.entries(summary.topicBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—"}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Sentiment breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <SentimentBarChart data={sentimentChartData} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Spam ratio</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <SpamPieChart data={spamChartData} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Top topics</CardTitle>
              </CardHeader>
              <CardContent>
                <TopicBarChart data={topicChartData} />
              </CardContent>
            </Card>
          </div>

          <Card className="py-0 overflow-hidden">
            <div className="max-h-[420px] overflow-y-auto scrollbar-thin">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Text</TableHead>
                    <TableHead>Sentiment</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead>Spam</TableHead>
                    <TableHead className="text-right">Words</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {summary.rows.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="text-xs text-muted-foreground">{r.index}</TableCell>
                      <TableCell className="max-w-[320px] whitespace-normal">
                        <p className="text-sm text-foreground/90 line-clamp-2">{truncate(r.text, 130)}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={r.sentiment === "Positive" ? "success" : r.sentiment === "Negative" ? "destructive" : "muted"}>
                          {r.sentiment}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{r.topic}</TableCell>
                      <TableCell>
                        <Badge variant={r.spamLabel === "Spam" ? "destructive" : "success"}>{r.spamLabel}</Badge>
                      </TableCell>
                      <TableCell className="text-right text-xs tabular-nums text-muted-foreground">{r.wordCount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      )}

      {!parsed && hasHydrated && datasets.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-base font-semibold text-espresso mb-3">Previous datasets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {datasets.map((d) => (
              <Card key={d.id} className="transition-colors hover:border-clay/50">
                <CardContent className="flex items-center justify-between">
                  <div className="cursor-pointer flex-1 mr-2" onClick={() => setSummary(d)}>
                    <p className="text-sm font-medium text-espresso">{d.fileName}</p>
                    <p className="text-xs text-muted-foreground">
                      {d.totalRows} rows · {formatDateTime(d.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground" onClick={() => setSummary(d)} title="Reopen dataset">
                      <RotateCcw className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeDataset(d.id);
                        toast.success("Dataset removed from history");
                      }}
                      title="Remove dataset"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!parsed && !summary && !error && hasHydrated && datasets.length === 0 && (
        <div className="mt-2" />
      )}
    </div>
  );
}
