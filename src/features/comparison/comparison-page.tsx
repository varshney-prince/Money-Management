import { useState } from "react";
import { Scale } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Disclaimer } from "@/components/common/disclaimer";
import {
  comparisonPresets,
  getInstrument,
  instruments,
} from "@/content/instruments";
import type { Instrument, RiskLevel } from "@/types/content";
import { cn } from "@/lib/utils";

const riskMeta: Record<RiskLevel, { label: string; className: string }> = {
  "very-low": { label: "Very low", className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  low: { label: "Low", className: "bg-green-500/15 text-green-600 dark:text-green-400" },
  moderate: { label: "Moderate", className: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  high: { label: "High", className: "bg-orange-500/15 text-orange-600 dark:text-orange-400" },
  "very-high": { label: "Very high", className: "bg-red-500/15 text-red-600 dark:text-red-400" },
};

const returnTypeLabel = {
  fixed: "Fixed / contractual",
  historical: "Historical / market-linked",
  hypothetical: "Hypothetical / speculative",
} as const;

const attributes: { label: string; key: keyof Instrument }[] = [
  { label: "Category", key: "category" },
  { label: "Return source", key: "returnSource" },
  { label: "Expected return", key: "expectedReturnText" },
  { label: "Liquidity", key: "liquidity" },
  { label: "Lock-in", key: "lockIn" },
  { label: "Minimum investment", key: "minInvestment" },
  { label: "Taxation", key: "taxation" },
  { label: "Cash-flow potential", key: "cashFlowPotential" },
  { label: "Capital protection", key: "capitalProtection" },
  { label: "Inflation protection", key: "inflationProtection" },
  { label: "Complexity", key: "complexity" },
  { label: "Time horizon", key: "horizon" },
  { label: "Best for", key: "bestFor" },
];

export function ComparisonPage() {
  const [selected, setSelected] = useState<string[]>(["fd", "equity-mf", "none"]);
  const chosen = selected
    .map((id) => (id === "none" ? undefined : getInstrument(id)))
    .filter((i): i is Instrument => Boolean(i));

  const setAt = (index: number, value: string) => {
    setSelected((prev) => prev.map((id, i) => (i === index ? value : id)));
  };

  const applyPreset = (ids: string[]) => {
    setSelected([ids[0], ids[1], "none"]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Compare"
        title="Instruments, side by side"
        description="Risk, liquidity, lock-in, taxation aur return type compare karke apne goal ke hisaab se samjhein. Ye recommendation nahi hai."
      />

      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {selected.map((value, index) => (
              <div key={index} className="space-y-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  {index === 2 ? "Optional third" : `Instrument ${index + 1}`}
                </p>
                <Select value={value} onValueChange={(v) => setAt(index, v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select instrument" />
                  </SelectTrigger>
                  <SelectContent>
                    {index === 2 && <SelectItem value="none">None</SelectItem>}
                    {instruments.map((ins) => (
                      <SelectItem
                        key={ins.id}
                        value={ins.id}
                        disabled={selected.some((id, i) => i !== index && id === ins.id)}
                      >
                        {ins.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {comparisonPresets.map((preset) => (
              <Button
                key={preset.id}
                variant="outline"
                size="sm"
                onClick={() => applyPreset(preset.ids)}
              >
                {preset.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {chosen.length < 2 ? (
        <Card className="p-8 text-center">
          <Scale className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">Compare karne ke liye kam se kam 2 instruments chunein.</p>
        </Card>
      ) : (
        <>
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${chosen.length}, minmax(0, 1fr))` }}>
            {chosen.map((ins) => {
              const risk = riskMeta[ins.risk];
              return (
                <Card key={ins.id} className="p-4">
                  <p className="font-display text-sm font-semibold">{ins.name}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", risk.className)}>
                      Risk: {risk.label}
                    </span>
                    <Badge variant="outline" className="text-[10px]">{returnTypeLabel[ins.returnType]}</Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{ins.expectedReturnText}</p>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-40">Attribute</TableHead>
                    {chosen.map((ins) => (
                      <TableHead key={ins.id}>{ins.name}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attributes.map((attr) => (
                    <TableRow key={attr.key}>
                      <TableCell className="align-top text-xs font-medium text-muted-foreground">
                        {attr.label}
                      </TableCell>
                      {chosen.map((ins) => (
                        <TableCell key={ins.id} className="align-top text-sm">
                          {String(ins[attr.key])}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell className="align-top text-xs font-medium text-muted-foreground">Pros</TableCell>
                    {chosen.map((ins) => (
                      <TableCell key={ins.id} className="align-top">
                        <ul className="space-y-0.5 text-xs">
                          {ins.pros.map((p) => <li key={p} className="flex gap-1"><span className="text-success">+</span>{p}</li>)}
                        </ul>
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="align-top text-xs font-medium text-muted-foreground">Cons</TableCell>
                    {chosen.map((ins) => (
                      <TableCell key={ins.id} className="align-top">
                        <ul className="space-y-0.5 text-xs">
                          {ins.cons.map((c) => <li key={c} className="flex gap-1"><span className="text-destructive">−</span>{c}</li>)}
                        </ul>
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow>
                    <TableCell className="align-top text-xs font-medium text-muted-foreground">Worst case</TableCell>
                    {chosen.map((ins) => (
                      <TableCell key={ins.id} className="align-top text-xs text-muted-foreground">
                        {ins.worstCase}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      <Disclaimer />
    </div>
  );
}
