import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calculator as CalcIcon, Info, RotateCcw, Table2 } from "lucide-react";
import type { CalculatorDef, CalculatorField } from "@/types/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FinancialChart } from "@/components/charts/financial-chart";
import { formatMetric } from "@/lib/metric-format";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";

function defaults(calc: CalculatorDef) {
  return Object.fromEntries(calc.fields.map((f) => [f.id, f.defaultValue]));
}

function suffix(field: CalculatorField) {
  switch (field.kind) {
    case "currency":
      return "₹";
    case "percent":
      return "%";
    case "months":
      return "months";
    case "years":
      return "years";
    default:
      return field.unit ?? "";
  }
}

export function CalculatorRunner({ calc }: { calc: CalculatorDef }) {
  const [input, setInput] = useState<Record<string, number>>(() => defaults(calc));
  const result = useMemo(() => calc.compute(input), [calc, input]);
  const headline = result.headline;
  const headlineTone =
    headline.tone === "positive"
      ? "text-success"
      : headline.tone === "negative"
        ? "text-destructive"
        : headline.tone === "warning"
          ? "text-warning"
          : "text-primary";

  return (
    <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
      <Card className="h-fit lg:sticky lg:top-20">
        <CardHeader className="flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <CalcIcon className="h-4 w-4 text-primary" /> Your inputs
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setInput(defaults(calc))}
            aria-label="Reset inputs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {calc.fields.map((field) => (
            <div key={field.id} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <Label htmlFor={`${calc.slug}-${field.id}`}>{field.label}</Label>
                <span className="text-[11px] text-muted-foreground">{suffix(field)}</span>
              </div>
              <Input
                id={`${calc.slug}-${field.id}`}
                type="number"
                inputMode="decimal"
                min={field.min}
                max={field.max}
                step={field.step}
                value={Number.isFinite(input[field.id]) ? input[field.id] : ""}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, [field.id]: Number(e.target.value) }))
                }
              />
              {field.help && (
                <p className="text-[11px] text-muted-foreground">{field.help}</p>
              )}
            </div>
          ))}
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Results live update hote hain. Ye calculator educational estimates deta hai — actual
            returns market, taxes aur fees par depend karte hain.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card className="border-primary/25 bg-primary/[0.04]">
          <CardContent className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {headline.label}
            </p>
            <p className={cn("mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl", headlineTone)}>
              {formatMetric(headline.value, headline.format)}
            </p>
            {headline.hint && <p className="mt-1 text-sm text-muted-foreground">{headline.hint}</p>}
          </CardContent>
        </Card>

        {result.metrics.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {result.metrics.map((m) => (
              <Card key={m.label} className="p-4">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {m.label}
                </p>
                <p
                  className={cn(
                    "mt-1 font-display text-lg font-semibold",
                    m.tone === "positive" && "text-success",
                    m.tone === "negative" && "text-destructive",
                    m.tone === "warning" && "text-warning",
                  )}
                >
                  {formatMetric(m.value, m.format)}
                </p>
                {m.hint && <p className="mt-0.5 text-[11px] text-muted-foreground">{m.hint}</p>}
              </Card>
            ))}
          </div>
        )}

        {result.series && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{result.series.caption ?? "Projection"}</CardTitle>
            </CardHeader>
            <CardContent>
              <FinancialChart series={result.series} />
            </CardContent>
          </Card>
        )}

        {result.table && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Table2 className="h-4 w-4 text-muted-foreground" /> {result.table.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    {result.table.columns.map((col) => (
                      <TableHead key={col.key} className="text-right first:text-left">
                        {col.label}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.table.rows.map((row, i) => (
                    <TableRow key={i}>
                      {result.table!.columns.map((col) => (
                        <TableCell key={col.key} className="text-right tabular-nums first:text-left">
                          {typeof row[col.key] === "number"
                            ? formatMetric(row[col.key] as number, col.format)
                            : (row[col.key] as string)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {result.notes && result.notes.length > 0 && (
          <Card className="border-info/25 bg-info/[0.04]">
            <CardContent className="flex gap-2.5 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" />
              <ul className="space-y-1 text-sm text-muted-foreground">
                {result.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <Accordion type="multiple" className="rounded-xl border border-border px-4">
          {calc.formulaNotes.length > 0 && (
            <AccordionItem value="formulas">
              <AccordionTrigger>Formulas used</AccordionTrigger>
              <AccordionContent className="space-y-3 pb-4">
                {calc.formulaNotes.map((f) => (
                  <div key={f.label}>
                    <p className="text-sm font-medium">{f.label}</p>
                    <p className="mt-0.5 overflow-x-auto font-mono text-xs text-primary">{f.expression}</p>
                    {f.note && <p className="mt-0.5 text-xs text-muted-foreground">{f.note}</p>}
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          )}
          <AccordionItem value="assumptions">
            <AccordionTrigger>Assumptions & limitations</AccordionTrigger>
            <AccordionContent className="space-y-3 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Assumptions</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                  {calc.assumptions.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Limitations</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                  {calc.limitations.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {calc.relatedLesson && (
          <p className="text-sm text-muted-foreground">
            Isse related lesson:{" "}
            <Link to={`/lessons/${calc.relatedLesson}`} className="font-medium text-primary hover:underline">
              padhein →
            </Link>
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          Sample amount example: {formatINR(100000)} · Estimates only, not investment advice.
        </p>
      </div>
    </div>
  );
}
