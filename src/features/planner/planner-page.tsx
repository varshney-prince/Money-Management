import { useMemo, useState } from "react";
import { CalendarClock, Flag, PiggyBank, Save, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { FinancialChart } from "@/components/charts/financial-chart";
import { inflatedValue, projectedCorpus, requiredSipForGoal, compoundAmount } from "@/lib/finance";
import { formatINR, formatPctValue } from "@/lib/format";
import { useProgressStore } from "@/stores/progress-store";
import { cn } from "@/lib/utils";

export function PlannerPage() {
  const addNote = useProgressStore((s) => s.addNote);
  const [name, setName] = useState("Financial freedom");
  const [goalToday, setGoalToday] = useState(10000000);
  const [years, setYears] = useState(15);
  const [inflation, setInflation] = useState(6);
  const [returnPct, setReturnPct] = useState(12);
  const [existing, setExisting] = useState(500000);
  const [monthly, setMonthly] = useState(15000);

  const plan = useMemo(() => {
    const futureCost = inflatedValue(goalToday, inflation, years);
    const existingFv = compoundAmount(existing, returnPct, years, "yearly");
    const gap = Math.max(0, futureCost - existingFv);
    const requiredSip = requiredSipForGoal(gap, returnPct, years);
    const current = projectedCorpus(existing, monthly, returnPct, years);
    const required = projectedCorpus(existing, requiredSip, returnPct, years);

    const rows = current.series.map((point, i) => ({
      year: point.year,
      invested: point.invested,
      current: Math.round(point.value),
      required: Math.round(required.series[i]?.value ?? 0),
      goal: Math.round(inflatedValue(goalToday, inflation, point.year)),
    }));

    return {
      futureCost,
      existingFv,
      gap,
      requiredSip,
      currentValue: current.value,
      surplus: current.value - futureCost,
      rows,
    };
  }, [goalToday, years, inflation, returnPct, existing, monthly]);

  const onTrack = plan.surplus >= 0;
  const progress = Math.min(100, (plan.currentValue / Math.max(1, plan.futureCost)) * 100);

  const savePlan = () => {
    addNote({
      title: `Goal plan: ${name || "Untitled goal"}`,
      body: [
        `Target (today's money): ${formatINR(goalToday)}`,
        `Future cost @ ${inflation}% inflation for ${years} yrs: ${formatINR(plan.futureCost)}`,
        `Assumed return: ${returnPct}% p.a.`,
        `Existing corpus: ${formatINR(existing)}`,
        `Current SIP: ${formatINR(monthly)}/month`,
        `Required SIP: ${formatINR(plan.requiredSip)}/month`,
        `Projected corpus: ${formatINR(plan.currentValue)}`,
        onTrack ? "Status: On track (base assumption)" : `Status: Shortfall ${formatINR(-plan.surplus)}`,
        "Educational estimate only — not investment advice.",
      ].join("\n"),
    });
    toast.success("Plan saved to notes");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Goal Planner"
        title="Ek goal, clear numbers"
        description="Inflation-adjusted target, required SIP aur projected corpus — sab ek jagah. Assumptions change karke sensitivity dekhein."
        actions={
          <Button variant="outline" onClick={savePlan}>
            <Save className="h-4 w-4" /> Save to notes
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <Card className="h-fit lg:sticky lg:top-20">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-primary" /> Goal inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="goal-name">Goal name</Label>
              <Input id="goal-name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <Field id="goal-today" label="Goal amount (today's money)" prefix="₹" value={goalToday} step={100000} onChange={setGoalToday} />
            <Field id="goal-years" label="Years to goal" suffix="yrs" value={years} step={1} onChange={(v) => setYears(Math.max(1, Math.min(50, v)))} />
            <Field id="goal-infl" label="Inflation" suffix="%" value={inflation} step={0.5} onChange={setInflation} />
            <Field id="goal-return" label="Expected return" suffix="%" value={returnPct} step={0.5} onChange={setReturnPct} />
            <Field id="goal-existing" label="Existing investments" prefix="₹" value={existing} step={10000} onChange={setExisting} />
            <Field id="goal-sip" label="Current monthly SIP" prefix="₹" value={monthly} step={1000} onChange={setMonthly} />
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card className="border-primary/25 bg-primary/[0.04]">
            <CardContent className="p-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Future cost of {name || "goal"}
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-primary">{formatINR(plan.futureCost)}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatINR(goalToday)} today @ {inflation}% inflation for {years} years
                  </p>
                </div>
                <Badge variant={onTrack ? "success" : "warning"} className="text-xs">
                  {onTrack ? "On track (base case)" : "Shortfall"}
                </Badge>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Projected: {formatINR(plan.currentValue)}</span>
                  <span>{formatPctValue(progress, 0)} of goal</span>
                </div>
                <Progress value={progress} className="mt-1 h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="p-4">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                <PiggyBank className="h-3.5 w-3.5" /> Required SIP
              </p>
              <p className="mt-1 font-display text-xl font-semibold">{formatINR(plan.requiredSip)}/mo</p>
              <p className="text-[11px] text-muted-foreground">To close the gap at {returnPct}% p.a.</p>
            </Card>
            <Card className="p-4">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" /> Current SIP
              </p>
              <p className="mt-1 font-display text-xl font-semibold">{formatINR(monthly)}/mo</p>
              <p className="text-[11px] text-muted-foreground">
                {monthly >= plan.requiredSip ? "Adequate" : `Increase by ${formatINR(plan.requiredSip - monthly)}`}
              </p>
            </Card>
            <Card className="p-4">
              <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
                <CalendarClock className="h-3.5 w-3.5" /> {onTrack ? "Surplus" : "Shortfall"}
              </p>
              <p className={cn("mt-1 font-display text-xl font-semibold", onTrack ? "text-success" : "text-destructive")}>
                {formatINR(Math.abs(plan.surplus))}
              </p>
              <p className="text-[11px] text-muted-foreground">Base case projection</p>
            </Card>
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Flag className="h-4 w-4 text-primary" /> Path to goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FinancialChart
                valueFormat="inr"
                series={{
                  xKey: "year",
                  caption: "Current SIP vs required SIP vs inflation-adjusted goal",
                  data: plan.rows,
                  series: [
                    { dataKey: "invested", label: "Invested", colorKey: 7 },
                    { dataKey: "current", label: "Current SIP path", colorKey: 1 },
                    { dataKey: "required", label: "Required SIP path", colorKey: 0 },
                    { dataKey: "goal", label: "Goal cost", colorKey: 2 },
                  ],
                  type: "line",
                }}
              />
            </CardContent>
          </Card>

          <Card className="p-4">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Existing corpus grows to</p>
                <p className="font-display text-lg font-semibold">{formatINR(plan.existingFv)}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Still to fund (present value gap)</p>
                <p className="font-display text-lg font-semibold">{formatINR(plan.gap)}</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Required SIP existing corpus ke future value ko adjust karke calculate hota hai. Returns
              constant maane gaye hain; actual markets volatile hote hain. Ye educational estimate hai.
            </p>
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
          min={0}
          step={step}
          className={cn(prefix && "pl-7", suffix && "pr-12")}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">{suffix}</span>}
      </div>
    </div>
  );
}
