"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS: Record<string, string> = {
  Spam: "var(--destructive)",
  "Not Spam": "var(--sage)",
};

export function SpamPieChart({ data }: { data: { name: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const spamPct = total > 0 ? Math.round(((data.find((d) => d.name === "Spam")?.value ?? 0) / total) * 100) : 0;

  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3} strokeWidth={0}>
            {data.map((d) => (
              <Cell key={d.name} fill={COLORS[d.name] ?? "var(--clay)"} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-display text-xl font-semibold text-espresso">{spamPct}%</span>
        <span className="text-[10px] text-muted-foreground">spam</span>
      </div>
    </div>
  );
}
