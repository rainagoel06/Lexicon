import Papa from "papaparse";
import * as XLSX from "xlsx";

export interface ParsedDataset {
  headers: string[];
  rows: Record<string, string>[];
  suggestedTextColumn: string | null;
}

function suggestTextColumn(headers: string[], rows: Record<string, string>[]): string | null {
  if (headers.length === 0) return null;
  const preferredNames = ["text", "review", "comment", "message", "content", "description", "tweet", "feedback", "body"];
  const lowerHeaders = headers.map((h) => h.toLowerCase());
  for (const name of preferredNames) {
    const idx = lowerHeaders.findIndex((h) => h.includes(name));
    if (idx !== -1) return headers[idx];
  }
  // fall back to the column with the highest average string length
  let best = headers[0];
  let bestAvg = -1;
  const sample = rows.slice(0, 50);
  for (const h of headers) {
    const total = sample.reduce((sum, r) => sum + String(r[h] ?? "").length, 0);
    const avg = sample.length > 0 ? total / sample.length : 0;
    if (avg > bestAvg) {
      bestAvg = avg;
      best = h;
    }
  }
  return best;
}

export async function parseDatasetFile(file: File): Promise<ParsedDataset> {
  const name = file.name.toLowerCase();

  if (name.endsWith(".csv") || file.type === "text/csv") {
    const text = await file.text();
    const parsed = Papa.parse<Record<string, string>>(text, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
    });
    const headers = parsed.meta.fields ?? [];
    const rows = (parsed.data ?? []).filter((r) => Object.values(r).some((v) => String(v ?? "").trim() !== ""));
    return { headers, rows, suggestedTextColumn: suggestTextColumn(headers, rows) };
  }

  // Excel formats
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const json = XLSX.utils.sheet_to_json<Record<string, string>>(sheet, { defval: "" });
  const headers = json.length > 0 ? Object.keys(json[0]) : [];
  const rows = json.filter((r) => Object.values(r).some((v) => String(v ?? "").trim() !== ""));
  return { headers, rows, suggestedTextColumn: suggestTextColumn(headers, rows) };
}
