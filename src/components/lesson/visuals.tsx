import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  Coins,
  CreditCard,
  Home,
  ShieldAlert,
  TrendingUp,
  Wallet,
} from "lucide-react";
import type { VisualKey } from "@/types/content";
import {
  amortizationSchedule,
  compoundVsSimpleSeries,
  emi,
  inflationSeries,
  loanSummary,
} from "@/lib/finance";
import { formatCompactINR, formatINR, formatPercent } from "@/lib/format";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const CHART = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

function Frame({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <p className="mb-3 font-display text-sm font-semibold">{title}</p>
      {children}
      {caption && <p className="mt-3 text-xs text-muted-foreground">{caption}</p>}
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <Label className="text-xs">{label}</Label>
        <span className="text-xs font-semibold tabular-nums">{display}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        aria-label={label}
      />
    </div>
  );
}

function CompoundVisual() {
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(15);
  const data = useMemo(
    () => compoundVsSimpleSeries(100000, rate, years, "yearly"),
    [rate, years],
  );
  return (
    <Frame
      title="₹1,00,000 par simple vs compound interest"
      caption="Rate ya time badhayein — compound line tezi se upar jaati hai kyunki interest par bhi interest milta hai."
    >
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <SliderRow label="Annual return" value={rate} min={4} max={20} step={1} onChange={setRate} display={`${rate}%`} />
        <SliderRow label="Years" value={years} min={1} max={30} step={1} onChange={setYears} display={`${years} yrs`} />
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="vis-comp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART[0]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={CHART[0]} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} width={60} />
          <Tooltip
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
            formatter={(v, n) => [formatINR(Number(v)), String(n ?? "")] as [string, string]}
            labelFormatter={(l) => `Year ${l}`}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="simpleValue" name="Simple interest" stroke="#64748b" strokeWidth={2} fill="transparent" />
          <Area type="monotone" dataKey="compoundValue" name="Compound interest" stroke={CHART[0]} strokeWidth={2.5} fill="url(#vis-comp)" />
        </AreaChart>
      </ResponsiveContainer>
    </Frame>
  );
}

function InflationVisual() {
  const [inflation, setInflation] = useState(6);
  const [years, setYears] = useState(10);
  const data = useMemo(() => inflationSeries(100000, inflation, years), [inflation, years]);
  const last = data[data.length - 1];
  return (
    <Frame
      title="₹1,00,000 ki purchasing power"
      caption="Inflation badhne par aaj ke ₹1,00,000 kal kam cheezein khareedte hain. Ye 'safe cash' ka hidden cost hai."
    >
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <SliderRow label="Inflation" value={inflation} min={2} max={12} step={0.5} onChange={setInflation} display={`${inflation}%`} />
        <SliderRow label="Years" value={years} min={1} max={30} step={1} onChange={setYears} display={`${years} yrs`} />
      </div>
      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-destructive/10 px-2.5 py-1 text-destructive">
          Tomorrow's cost: {formatINR(last.futureCost)}
        </span>
        <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
          Today's ₹1L worth: {formatINR(last.purchasingPower)}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} width={60} />
          <Tooltip
            contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
            formatter={(v, n) => [formatINR(Number(v)), String(n ?? "")] as [string, string]}
            labelFormatter={(l) => `Year ${l}`}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="futureCost" name="Cost of same basket" stroke="#ef4444" fill="#ef4444" fillOpacity={0.12} strokeWidth={2} />
          <Area type="monotone" dataKey="purchasingPower" name="Value of today's ₹1L" stroke="#10b981" fill="#10b981" fillOpacity={0.12} strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </Frame>
  );
}

const flowNodes = [
  { icon: Banknote, label: "Income", detail: "Salary, business, interest", tone: "text-primary" },
  { icon: Wallet, label: "Expenses", detail: "Rent, food, EMI", tone: "text-destructive" },
  { icon: Coins, label: "Savings", detail: "Emergency fund, cash", tone: "text-info" },
  { icon: Building2, label: "Assets", detail: "Mutual funds, FD, property", tone: "text-success" },
];

function AssetLiabilityVisual() {
  return (
    <Frame
      title="Paisa kis direction mein flow hota hai?"
      caption="Income se expenses nikalo, savings bachao, aur savings ko productive assets mein lagao. Liabilities paisa bahar le jaati hain."
    >
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {flowNodes.map((node, i) => (
          <div key={node.label} className="flex flex-1 items-center gap-2">
            <div className="flex-1 rounded-lg border border-border bg-background p-3">
              <node.icon className={cn("mb-1.5 h-5 w-5", node.tone)} aria-hidden />
              <p className="text-sm font-medium">{node.label}</p>
              <p className="text-[11px] text-muted-foreground">{node.detail}</p>
            </div>
            {i < flowNodes.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" aria-hidden />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
        <CreditCard className="h-4 w-4 text-destructive" aria-hidden />
        <span>
          <strong>Liabilities</strong> (loans, credit cards) paisa bahar le jaati hain — net worth ghatati hain.
        </span>
      </div>
    </Frame>
  );
}

const incomeCards = [
  { title: "Active", icon: Briefcase, example: "Salary, freelance, consulting", note: "Time bechta hai — 24h ceiling.", color: "text-info" },
  { title: "Portfolio", icon: TrendingUp, example: "FD interest, dividends, rent", note: "Capital kaam karta hai.", color: "text-primary" },
  { title: "Passive", icon: Home, example: "Digital product, micro-SaaS", note: "System chalta hai — setup effort chahiye.", color: "text-warning" },
];

function IncomeTypesVisual() {
  return (
    <Frame title="Teen tarah ki income" caption="Wealth ke liye teeno ko samajhna zaroori hai.">
      <div className="grid gap-3 sm:grid-cols-3">
        {incomeCards.map((card) => (
          <div key={card.title} className="rounded-lg border border-border bg-background p-4">
            <card.icon className={cn("mb-2 h-5 w-5", card.color)} aria-hidden />
            <p className="font-display text-sm font-semibold">{card.title} income</p>
            <p className="mt-1 text-xs text-muted-foreground">{card.example}</p>
            <p className="mt-2 text-[11px] text-muted-foreground">{card.note}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function RiskRewardVisual() {
  const [risk, setRisk] = useState(5);
  const expected = 3 + risk * 1.3;
  const low = Math.max(0, expected - risk * 2.2);
  const high = expected + risk * 2.2;
  return (
    <Frame
      title="Risk aur expected return ka trade-off"
      caption="Risk badhne par expected return ka range widen hota hai — upar aur neeche dono. Ye guarantee nahi, possibility hai."
    >
      <div className="mb-3">
        <SliderRow label="Risk level" value={risk} min={1} max={10} step={1} onChange={setRisk} display={`${risk}/10`} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-[11px] text-muted-foreground">Expected return (illustrative)</p>
          <p className="font-display text-lg font-semibold">{formatPercent(expected / 100, 1)}</p>
        </div>
        <div className="rounded-lg bg-destructive/10 p-3">
          <p className="text-[11px] text-muted-foreground">Potential downside</p>
          <p className="font-display text-lg font-semibold text-destructive">−{formatPercent(risk * 2.2 / 100, 1)}</p>
        </div>
        <div className="rounded-lg bg-success/10 p-3">
          <p className="text-[11px] text-muted-foreground">Potential upside</p>
          <p className="font-display text-lg font-semibold text-success">+{formatPercent((expected + risk * 2.2) / 100, 1)}</p>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/5 p-3 text-xs">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden />
        <span>
          {risk <= 3
            ? "Low risk: capital safety zyada, par inflation beat karna mushkil (cash/FD)."
            : risk <= 7
              ? "Moderate risk: balanced allocation, market ups-downs expect karein."
              : "High risk: returns volatile, capital loss possible. Sirf long-term aur surplus capital."}
        </span>
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">
        Illustrative range: {formatPercent(low / 100, 1)} to {formatPercent(high / 100, 1)}. Educational, not a forecast.
      </p>
    </Frame>
  );
}

function AmortizationVisual() {
  const [principal, setPrincipal] = useState(2000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(15);
  const months = years * 12;
  const monthlyEmi = emi(principal, rate, months);
  const summary = loanSummary(principal, rate, months);
  const { schedule } = amortizationSchedule(principal, rate, months);
  const yearly: Array<Record<string, number>> = [];
  let ip = 0;
  let pp = 0;
  schedule.forEach((row) => {
    ip += row.interest;
    pp += row.principal;
    if (row.month % 12 === 0) {
      yearly.push({ year: row.month / 12, interest: ip, principal: pp });
      ip = 0;
      pp = 0;
    }
  });
  return (
    <Frame
      title="Loan amortization — interest vs principal"
      caption="Shuru mein EMI ka bada hissa interest hota hai. Time ke saath principal share badhta hai."
    >
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <SliderRow label="Loan" value={principal} min={100000} max={10000000} step={100000} onChange={setPrincipal} display={formatCompactINR(principal)} />
        <SliderRow label="Rate" value={rate} min={5} max={20} step={0.5} onChange={setRate} display={`${rate}%`} />
        <SliderRow label="Years" value={years} min={1} max={30} step={1} onChange={setYears} display={`${years} yrs`} />
      </div>
      <div className="mb-3 rounded-lg bg-muted p-3 text-sm">
        <span className="text-muted-foreground">Monthly EMI: </span>
        <span className="font-semibold">{formatINR(monthlyEmi)}</span>
        <span className="text-muted-foreground"> · Total interest: </span>
        <span className="font-semibold text-destructive">{formatINR(summary.totalInterest)}</span>
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={yearly} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={(v) => formatCompactINR(v)} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} width={60} />
          <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }} formatter={(v) => formatINR(Number(v))} labelFormatter={(l) => `Year ${l}`} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="principal" name="Principal" stackId="a" fill={CHART[0]} radius={[0, 0, 0, 0]} />
          <Bar dataKey="interest" name="Interest" stackId="a" fill={CHART[3]} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Frame>
  );
}

const registry: Partial<Record<VisualKey, () => React.ReactElement>> = {
  "compound-vs-simple": CompoundVisual,
  "inflation-erosion": InflationVisual,
  "asset-liability-flow": AssetLiabilityVisual,
  "income-types": IncomeTypesVisual,
  "risk-reward": RiskRewardVisual,
  amortization: AmortizationVisual,
};

export function LessonVisual({ visual, caption }: { visual: VisualKey; caption?: string }) {
  const Component = registry[visual];
  if (!Component) {
    return (
      <Frame title="Visual explanation" caption={caption}>
        <p className="text-sm text-muted-foreground">
          Is visual ka interactive version is lesson ke authoring pass mein aa raha hai.
        </p>
      </Frame>
    );
  }
  return <Component />;
}
