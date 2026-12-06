import * as React from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: React.ElementType;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-border bg-muted/40 px-6 py-14",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-cream-deep/70 mb-4">
        <Icon className="size-5.5 text-clay" />
      </div>
      <h3 className="font-display text-base font-semibold text-espresso">{title}</h3>
      {description && <p className="text-sm text-muted-foreground mt-1.5 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
