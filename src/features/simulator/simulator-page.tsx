import { useMemo, useState } from "react";
import { AlertTriangle, FlaskConical, Sparkles, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FinancialChart } from "@/components/charts/financial-chart";
import { simulatePortfolio } from "@/lib/finance/market";
import { formatINR, formatPctValue } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SimulatorPage() {
  const [initial, setInitial] = useState(100000);
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(20);
  const [equity, setEquity] = useState(60);
  const [debt, setDebt] = useState(30);
  const [gold, setGold] = useState(10);
  const [stepUp, setStepUp] = useState(10);

  const result = useMemo(
    () =>
      simulatePortfolio({
        initial,
        monthly,
        years,
        equityPct: equity,
        debtPct: debt,
        goldPct: gold,
        stepUpPct: stepUp,
      }),
    [initial, monthly, years, equity, debt, gold, stepUp],
  );

  const weightTotal = equity + debt + gold;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Invest Simulator"
        title="Virtual portfolio, real lessons"
        description="Synthetic market scenarios ke saath dekhein ki allocation, SIP aur time corpus ko kaise badalte hain. Ye historical data ya future guarantee nahi hai."
      />

      <Card className="border-warning/30 bg-warning/5">
        <CardContent className="flex items-start gap-3 p-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Educational simulation.</span> Returns
            illustrative assumptions par based hain (equity 12%, debt 7%, gold 8%). Actual markets
            volatile hote hain — bear scenario bhi dikhaya gaya hai.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <Card className="h-fit lg:sticky lg:top-20">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" /> Simulation inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field id="initial" label="Starting corpus" prefix="₹" value={initial} step={10000} onChange={setInitial} />
            <Field id="monthly" label="Monthly SIP" prefix="₹" value={monthly} step={1000} onChange={setMonthly} />
            <Field id="years" label="Investment period" suffix="years" value={years} step={1} onChange={(v) => setYears(Math.min(40, Math.max(1, v)))} />
            <Field id="stepUp" label="Annual SIP step-up" suffix="%" value={stepUp} step={1} onChange={(v) => setStepUp(Math.max(0, Math.min(50, v)))} />

            <div className="space-y-2 border-t border-border pt-3">
              <div className="flex items-center justify-between">
                <Label>Asset allocation</Label>
                <span className={cn("text-xs", weightTotal === 100 ? "text-success" : "text-warning")}>
                  {weightTotal}%
                </span>
              </div>
              <AllocRow label="Equity" value={equity} onChange={setEquity} color="bg-emerald-500" />
              <AllocRow label="Debt" value={debt} onChange={setDebt} color="bg-blue-500" />
              <AllocRow label="Gold" value={gold} onChange={setGold} color="bg-amber-500" />
              {weightTotal !== 100 && (
                <p className="text-[11px] text-warning">Weights automatically normalize to 100%.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-4">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Total invested</p>
              <p className="mt-1 font-display text-xl font-semibold">{formatINR(result.invested)}</p>
            </Card>
            <Card className="border-primary/25 bg-primary/[0.04] p-4">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Base estimate</p>
              <p className="mt-1 font-display text-xl font-semibold text-primary">{formatINR(result.scenarios[1].finalValue)}</p>
            </Card>
            <Card className="p-4">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Est. gain</p>
              <p className="mt-1 font-display text-xl font-semibold text-success">{formatINR(result.baseGain)}</p>
            </Card>
            <Card className="p-4">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Multiple</p>
              <p className="mt-1 font-display text-xl font-semibold">{result.baseMultiple.toFixed(2)}x</p>
            </Card>
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-primary" /> Corpus projection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FinancialChart
                series={{
                  xKey: "year",
                  caption: "Bear / Base / Bull synthetic scenarios",
                  data: result.rows,
                  series: [
                    { dataKey: "invested", label: "Invested", colorKey: 7 },
                    { dataKey: "bear", label: "Bear", colorKey: 3 },
                    { dataKey: "base", label: "Base", colorKey: 1 },
                    { dataKey: "bull", label: "Bull", colorKey: 0 },
                  ],
                  type: "line",
                }}
              />
            </CardContent>
          </Card>

          <div className="grid gap-3 sm:grid-cols-3">
            {result.scenarios.map((s) => (
              <Card key={s.key} className={cn("p-4", s.key === "base" && "border-primary/30")}>
                <div className="flex items-center justify-between">
                  <Badge variant={s.key === "bear" ? "destructive" : s.key === "bull" ? "success" : "secondary"}>
                    {s.label}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">{formatPctValue(s.annualReturn, 1)} p.a.</span>
                </div>
                <p className="mt-2 font-display text-lg font-semibold">{formatINR(s.finalValue)}</p>
                <p className="text-[11px] text-muted-foreground">
                  {s.finalValue >= result.invested ? "Gain " : "Loss "}
                  {formatINR(Math.abs(s.finalValue - result.invested))}
                </p>
              </Card>
            ))}
          </div>

          <Card className="border-info/25 bg-info/[0.04] p-4">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-info" />
              <p className="text-sm text-muted-foreground">
                Blended expected return: <span className="font-medium text-foreground">{formatPctValue(result.blendedReturn, 1)} p.a.</span>.
                Isse zyada practical seekhne ke liye lesson 6 (Compound interest) aur calculator lab
                try karein. Ye koi recommendation nahi hai.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step: number;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{prefix}</span>}
        <Input
          id={id}
          type="number"
          className={cn(prefix && "pl-7", suffix && "pr-14")}
          value={value}
          step={step}
          min={0}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">{suffix}</span>}
      </div>
    </div>
  );
}

function AllocRow({
  label,
  value,
  onChange,
  color,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
      <span className="w-14 text-xs">{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 flex-1 cursor-pointer accent-primary"
        aria-label={`${label} allocation`}
      />
      <span className="w-9 text-right text-xs tabular-nums">{value}%</span>
    </div>
  );
}
