import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  Sigma,
  XCircle,
} from "lucide-react";
import type { LessonBlock } from "@/types/content";
import { LessonVisual } from "./visuals";
import { cn } from "@/lib/utils";

const calloutStyles = {
  info: { icon: Info, cls: "border-info/30 bg-info/5", iconCls: "text-info" },
  warning: { icon: AlertTriangle, cls: "border-warning/30 bg-warning/5", iconCls: "text-warning" },
  success: { icon: CheckCircle2, cls: "border-success/30 bg-success/5", iconCls: "text-success" },
  danger: { icon: XCircle, cls: "border-destructive/30 bg-destructive/5", iconCls: "text-destructive" },
  tip: { icon: Lightbulb, cls: "border-primary/30 bg-primary/5", iconCls: "text-primary" },
} as const;

export function BlockRenderer({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-[15px] leading-relaxed text-foreground/90 text-pretty">{block.text}</p>
      );

    case "heading":
      return (
        <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">{block.text}</h3>
      );

    case "callout": {
      const style = calloutStyles[block.variant];
      const Icon = style.icon;
      return (
        <div className={cn("flex gap-3 rounded-lg border p-4", style.cls)}>
          <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", style.iconCls)} aria-hidden />
          <div className="text-sm">
            {block.title && <p className="font-semibold">{block.title}</p>}
            <p className="mt-0.5 text-foreground/80">{block.text}</p>
          </div>
        </div>
      );
    }

    case "formula":
      return (
        <div className="rounded-lg border border-border bg-muted/40 p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <Sigma className="h-3.5 w-3.5" /> {block.label}
          </p>
          <p className="mt-2 overflow-x-auto font-mono text-sm font-medium text-foreground">
            {block.expression}
          </p>
          {block.note && <p className="mt-1.5 text-xs text-muted-foreground">{block.note}</p>}
        </div>
      );

    case "example":
      return (
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="font-display text-sm font-semibold text-primary">{block.title}</p>
          <ul className="mt-2 space-y-1.5">
            {block.lines.map((line, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground/85">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          {block.takeaway && (
            <p className="mt-3 border-t border-primary/15 pt-2 text-xs font-medium text-foreground/80">
              {block.takeaway}
            </p>
          )}
        </div>
      );

    case "table":
      return (
        <div className="overflow-hidden rounded-lg border border-border">
          {block.caption && (
            <p className="border-b border-border bg-muted/40 px-3 py-2 text-xs font-medium text-muted-foreground">
              {block.caption}
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {block.headers.map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    {row.map((cell, j) => (
                      <td key={j} className={cn("px-3 py-2", j === 0 && "font-medium")}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "list":
      return block.ordered ? (
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-foreground/90">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">{item}</li>
          ))}
        </ol>
      ) : (
        <ul className="space-y-1.5 text-sm text-foreground/90">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="space-y-3">
          {block.items.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {i + 1}
              </span>
              <div className="text-sm">
                <p className="font-medium">{step.title}</p>
                <p className="mt-0.5 text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "term":
      return (
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="font-display text-sm font-semibold">{block.term}</p>
          <p className="mt-1 text-sm text-muted-foreground">{block.meaning}</p>
        </div>
      );

    case "visual":
      return (
        <div>
          <LessonVisual visual={block.visual} />
          {block.caption && (
            <p className="mt-2 text-center text-xs text-muted-foreground">{block.caption}</p>
          )}
        </div>
      );

    default:
      return null;
  }
}
