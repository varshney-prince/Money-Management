import type { CalculatorDef, CalculatorResult, MetricFormat } from "@/types/content";
import {
  amortizationSchedule,
  bondCurrentYield,
  bondYtm,
  cagr,
  capitalRequiredForIncome,
  compoundAmount,
  compoundVsSimpleSeries,
  dcf,
  dividendIncome,
  dividendYield,
  fdMaturity,
  feeImpact,
  fireNumber,
  illustrativeAllocation,
  incomeFromCapital,
  inflatedValue,
  inflationSeries,
  loanSummary,
  lumpsumFutureValue,
  monthsOfEmergencyFund,
  netWorth,
  opportunityCost,
  portfolioReturn,
  presentValue,
  projectedCorpus,
  purchasingPower,
  rdMaturity,
  requiredEmergencyFund,
  requiredSipForGoal,
  retirementCorpus,
  roi,
  savingsRate,
  simpleInterest,
  simpleInterestSeries,
  sipFutureValue,
  yearsToReachTarget,
  futureValue,
  xirr,
} from "@/lib/finance";

const num = (input: Record<string, number>, id: string, fallback = 0) => {
  const value = input[id];
  return Number.isFinite(value) ? value : fallback;
};

function metric(
  label: string,
  value: number,
  format: MetricFormat,
  extra?: { hint?: string; tone?: "default" | "positive" | "negative" | "warning" },
) {
  return { label, value, format, ...extra };
}

function yearlyTable(
  rows: Array<Record<string, number>>,
  columns: { key: string; label: string; format: MetricFormat }[],
  title = "Year-by-year breakdown",
) {
  return { title, columns, rows };
}

export const calculators: CalculatorDef[] = [
  {
    id: "simple-interest",
    slug: "simple-interest",
    title: "Simple Interest Calculator",
    category: "Basics",
    description:
      "Simple interest me interest sirf principal par lagta hai. Bank loan ya short-term deposit ka quick estimate.",
    icon: "percent",
    relatedLesson: "simple-interest",
    fields: [
      { id: "principal", label: "Principal", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "rate", label: "Annual rate", kind: "percent", min: 0.5, max: 30, step: 0.1, defaultValue: 8 },
      { id: "years", label: "Time", kind: "years", min: 0.5, max: 30, step: 0.5, defaultValue: 5 },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const r = num(input, "rate");
      const t = num(input, "years");
      const { interest, total } = simpleInterest(p, r, t);
      const series = simpleInterestSeries(p, r, t);
      return {
        headline: metric("Maturity amount", total, "inr"),
        metrics: [
          metric("Interest earned", interest, "inr", { tone: "positive" }),
          metric("Principal", p, "inr"),
          metric("Total return", (interest / p) * 100, "percent"),
        ],
        series: {
          xKey: "year",
          data: series.map((s) => ({ year: s.year, invested: s.invested, value: s.value })),
          series: [
            { dataKey: "invested", label: "Principal", colorKey: 7 },
            { dataKey: "value", label: "Total value", colorKey: 0 },
          ],
          caption: "Simple interest linear growth deta hai.",
        },
        table: yearlyTable(
          series.map((s) => ({
            year: s.year,
            invested: s.invested,
            interest: s.interest,
            total: s.value,
          })),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "invested", label: "Principal", format: "inr" },
            { key: "interest", label: "Interest", format: "inr" },
            { key: "total", label: "Total", format: "inr" },
          ],
        ),
        notes: ["SI = (P × R × T) ÷ 100. Har saal interest same rehta hai."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Simple interest", expression: "SI = (P × R × T) ÷ 100" }],
    assumptions: ["Rate constant rehta hai.", "Koi tax ya fees include nahi."],
    limitations: ["Most bank FDs compound interest use karti hain, SI nahi."],
  },
  {
    id: "compound-interest",
    slug: "compound-interest",
    title: "Compound Interest Calculator",
    category: "Basics",
    description:
      "Interest par interest. Compounding frequency ka asar aur simple interest se comparison dekhein.",
    icon: "trending-up",
    relatedLesson: "compound-interest",
    fields: [
      { id: "principal", label: "Principal", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "rate", label: "Annual rate", kind: "percent", min: 0.5, max: 30, step: 0.1, defaultValue: 10 },
      { id: "years", label: "Time", kind: "years", min: 0.5, max: 40, step: 0.5, defaultValue: 10 },
      { id: "compounds", label: "Compounding / year", kind: "number", min: 1, max: 12, step: 1, defaultValue: 4, help: "1 = yearly, 2 = half-yearly, 4 = quarterly, 12 = monthly" },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const r = num(input, "rate");
      const t = num(input, "years");
      const freq = [1, 2, 4, 12].includes(num(input, "compounds")) ? num(input, "compounds") : 4;
      const frequency = freq === 1 ? "yearly" : freq === 2 ? "half-yearly" : freq === 4 ? "quarterly" : "monthly";
      const total = compoundAmount(p, r, t, frequency as never);
      const series = compoundVsSimpleSeries(p, r, t, frequency as never);
      return {
        headline: metric("Maturity amount", total, "inr"),
        metrics: [
          metric("Interest earned", total - p, "inr", { tone: "positive" }),
          metric("Simple interest total", simpleInterest(p, r, t).total, "inr", { hint: "Comparison" }),
          metric("Extra from compounding", total - simpleInterest(p, r, t).total, "inr", { tone: "positive" }),
        ],
        series: {
          xKey: "year",
          data: series.map((s) => ({ year: s.year, simple: s.simpleValue, compound: s.compoundValue })),
          series: [
            { dataKey: "simple", label: "Simple interest", colorKey: 7 },
            { dataKey: "compound", label: "Compound interest", colorKey: 0 },
          ],
          caption: "Samay ke saath compounding ka farq badhta hai.",
        },
        table: yearlyTable(
          series.map((s) => ({ year: s.year, simple: s.simpleValue, compound: s.compoundValue, gap: s.compoundValue - s.simpleValue })),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "simple", label: "Simple", format: "inr" },
            { key: "compound", label: "Compound", format: "inr" },
            { key: "gap", label: "Difference", format: "inr" },
          ],
        ),
        notes: ["A = P(1 + r/n)^(n×t). Higher frequency = thoda zyada."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Compound amount", expression: "A = P × (1 + r/n)^(n×t)" }],
    assumptions: ["Rate compounding period ke saath constant.", "Tax ignored."],
    limitations: ["Real market returns variable hote hain — fixed rate assumption educational hai."],
  },
  {
    id: "sip",
    slug: "sip",
    title: "SIP Calculator",
    category: "Investing",
    description:
      "Monthly SIP ka future value, invested amount aur estimated returns dekhein (annuity-due convention).",
    icon: "calendar-clock",
    relatedLesson: "compound-interest",
    fields: [
      { id: "monthly", label: "Monthly SIP", kind: "currency", min: 500, max: 1000000, step: 500, defaultValue: 10000 },
      { id: "rate", label: "Expected annual return", kind: "percent", min: 1, max: 25, step: 0.5, defaultValue: 12 },
      { id: "years", label: "Duration", kind: "years", min: 1, max: 40, step: 1, defaultValue: 15 },
    ],
    compute: (input) => {
      const m = num(input, "monthly");
      const r = num(input, "rate");
      const t = num(input, "years");
      const result = sipFutureValue(m, r, t, { annuityDue: true });
      return {
        headline: metric("Projected value", result.value, "inr"),
        metrics: [
          metric("Total invested", result.invested, "inr"),
          metric("Estimated returns", result.gain, "inr", { tone: "positive" }),
          metric("Wealth multiple", result.invested ? result.value / result.invested : 0, "ratio"),
        ],
        series: {
          xKey: "year",
          data: result.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value })),
          series: [
            { dataKey: "invested", label: "Invested", colorKey: 7 },
            { dataKey: "value", label: "Portfolio value", colorKey: 0 },
          ],
          caption: "Returns assume a constant rate — actual mutual fund returns vary.",
        },
        table: yearlyTable(
          result.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value, gain: s.interest })),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "invested", label: "Invested", format: "inr" },
            { key: "value", label: "Value", format: "inr" },
            { key: "gain", label: "Returns", format: "inr" },
          ],
        ),
        notes: ["SIP contributions month ke start par (annuity due) maane gaye hain."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "SIP future value", expression: "FV = P × [((1+i)^n − 1)/i] × (1+i)" }],
    assumptions: ["Return constant rehta hai.", "Income tax aur expense ratio include nahi."],
    limitations: ["Actual returns volatile hote hain. Ye projection guarantee nahi."],
  },
  {
    id: "step-up-sip",
    slug: "step-up-sip",
    title: "Step-up SIP Calculator",
    category: "Investing",
    description:
      "Har saal SIP amount badhane par kya farq padta hai — salary increment ke saath best.",
    icon: "arrow-up-right",
    relatedLesson: "compound-interest",
    fields: [
      { id: "monthly", label: "Starting monthly SIP", kind: "currency", min: 500, max: 1000000, step: 500, defaultValue: 10000 },
      { id: "stepUp", label: "Annual step-up", kind: "percent", min: 0, max: 50, step: 1, defaultValue: 10 },
      { id: "rate", label: "Expected annual return", kind: "percent", min: 1, max: 25, step: 0.5, defaultValue: 12 },
      { id: "years", label: "Duration", kind: "years", min: 1, max: 40, step: 1, defaultValue: 15 },
    ],
    compute: (input) => {
      const m = num(input, "monthly");
      const step = num(input, "stepUp");
      const r = num(input, "rate");
      const t = num(input, "years");
      const stepped = sipFutureValue(m, r, t, { annuityDue: true, stepUpPct: step });
      const flat = sipFutureValue(m, r, t, { annuityDue: true });
      return {
        headline: metric("Projected value (step-up)", stepped.value, "inr"),
        metrics: [
          metric("Total invested", stepped.invested, "inr"),
          metric("Projected returns", stepped.gain, "inr", { tone: "positive" }),
          metric("Extra vs flat SIP", stepped.value - flat.value, "inr", { tone: "positive" }),
        ],
        series: {
          xKey: "year",
          data: stepped.series.map((s, i) => ({
            year: s.year,
            stepped: s.value,
            flat: flat.series[i]?.value ?? 0,
          })),
          series: [
            { dataKey: "flat", label: "Flat SIP", colorKey: 7 },
            { dataKey: "stepped", label: "Step-up SIP", colorKey: 0 },
          ],
        },
        notes: ["Step-up salana contribution ko badhata hai — income growth ke saath realistic."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Step-up", expression: "Year n contribution = Base × (1 + step-up)^(n−1)" }],
    assumptions: ["Step-up har 12 mahine par apply hota hai."],
    limitations: ["Constant return assumption; actual returns vary karte hain."],
  },
  {
    id: "lumpsum",
    slug: "lumpsum",
    title: "Lumpsum Calculator",
    category: "Investing",
    description: "One-time investment ka future value aur gain dekhein.",
    icon: "banknote",
    relatedLesson: "compound-interest",
    fields: [
      { id: "amount", label: "One-time investment", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "rate", label: "Expected annual return", kind: "percent", min: 1, max: 25, step: 0.5, defaultValue: 12 },
      { id: "years", label: "Duration", kind: "years", min: 1, max: 40, step: 1, defaultValue: 10 },
    ],
    compute: (input) => {
      const a = num(input, "amount");
      const r = num(input, "rate");
      const t = num(input, "years");
      const result = lumpsumFutureValue(a, r, t);
      return {
        headline: metric("Projected value", result.value, "inr"),
        metrics: [
          metric("Invested", result.invested, "inr"),
          metric("Estimated returns", result.gain, "inr", { tone: "positive" }),
          metric("Wealth multiple", result.invested ? result.value / result.invested : 0, "ratio"),
        ],
        series: {
          xKey: "year",
          data: result.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value })),
          series: [
            { dataKey: "invested", label: "Invested", colorKey: 7 },
            { dataKey: "value", label: "Value", colorKey: 0 },
          ],
        },
        table: yearlyTable(
          result.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value, gain: s.interest })),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "invested", label: "Invested", format: "inr" },
            { key: "value", label: "Value", format: "inr" },
            { key: "gain", label: "Returns", format: "inr" },
          ],
        ),
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Future value", expression: "FV = PV × (1 + r)^t" }],
    assumptions: ["Annual compounding.", "Tax ignored."],
    limitations: ["Constant return assumption."],
  },
  {
    id: "swp",
    slug: "swp",
    title: "SWP Calculator",
    category: "Income",
    description:
      "Systematic Withdrawal Plan se corpus kitne mahine chalega aur kitna bachega.",
    icon: "arrow-down-circle",
    relatedLesson: "income-types",
    fields: [
      { id: "corpus", label: "Starting corpus", kind: "currency", min: 100000, max: 100000000, step: 10000, defaultValue: 2000000 },
      { id: "rate", label: "Expected annual return", kind: "percent", min: 1, max: 15, step: 0.5, defaultValue: 8 },
      { id: "withdrawal", label: "Monthly withdrawal", kind: "currency", min: 1000, max: 500000, step: 1000, defaultValue: 15000 },
      { id: "years", label: "Time horizon", kind: "years", min: 1, max: 40, step: 1, defaultValue: 10 },
    ],
    compute: (input) => {
      const corpus = num(input, "corpus");
      const r = num(input, "rate");
      const w = num(input, "withdrawal");
      const t = num(input, "years");
      const mi = r / 100 / 12;
      let balance = corpus;
      let totalWithdrawn = 0;
      const data: Array<Record<string, number>> = [{ year: 0, balance: corpus, withdrawn: 0 }];
      let depletedYear = -1;
      const totalMonths = Math.round(t * 12);
      for (let m = 1; m <= totalMonths; m += 1) {
        balance = balance * (1 + mi);
        const take = Math.min(balance, w);
        balance -= take;
        totalWithdrawn += take;
        if (balance <= 0 && depletedYear === -1) depletedYear = m / 12;
        if (m % 12 === 0) data.push({ year: m / 12, balance, withdrawn: totalWithdrawn });
      }
      return {
        headline: metric("Corpus after horizon", Math.max(0, balance), "inr"),
        metrics: [
          metric("Total withdrawn", totalWithdrawn, "inr"),
          metric("Months lasted", depletedYear === -1 ? totalMonths : Math.round(depletedYear * 12), "number", { hint: depletedYear === -1 ? "Corpus survived horizon" : "Corpus depleted" }),
          metric("Monthly income", w, "inr"),
        ],
        series: {
          xKey: "year",
          data,
          series: [{ dataKey: "balance", label: "Remaining corpus", colorKey: 0 }],
        },
        notes: [
          depletedYear === -1
            ? "Corpus aapke horizon tak survive karta hai (constant return assumption)."
            : `Corpus ${Math.round(depletedYear * 12)} mahine mein deplete hota hai — withdrawal ya return adjust karein.`,
        ],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "SWP", expression: "Balance_{m+1} = Balance_m × (1 + r/12) − Withdrawal" }],
    assumptions: ["Monthly returns constant.", "Tax ignored."],
    limitations: ["Returns volatile ho sakte hain; sequence of returns risk important hai."],
  },
  {
    id: "cagr",
    slug: "cagr",
    title: "CAGR Calculator",
    category: "Analysis",
    description: "Lumpsum investment ka annualized (smoothed) growth rate.",
    icon: "line-chart",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "initial", label: "Initial value", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "final", label: "Final value", kind: "currency", min: 1000, max: 500000000, step: 1000, defaultValue: 200000 },
      { id: "years", label: "Time", kind: "years", min: 0.5, max: 40, step: 0.5, defaultValue: 5 },
    ],
    compute: (input) => {
      const begin = num(input, "initial");
      const end = num(input, "final");
      const t = num(input, "years");
      const value = cagr(begin, end, t);
      const absolute = ((end - begin) / begin) * 100;
      return {
        headline: metric("CAGR", value, "percent"),
        metrics: [
          metric("Absolute return", absolute, "percent"),
          metric("Total gain", end - begin, "inr", { tone: end >= begin ? "positive" : "negative" }),
          metric("Time", t, "years"),
        ],
        notes: ["CAGR begin se end tak ka geometric average annual growth hai — yearly volatility nahi dikhata."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "CAGR", expression: "(End/Begin)^(1/t) − 1" }],
    assumptions: ["Single investment, no intermediate cash flows."],
    limitations: ["Irregular cash flows (SIP) ke liye XIRR use karein."],
  },
  {
    id: "xirr",
    slug: "xirr",
    title: "XIRR Calculator",
    category: "Analysis",
    description:
      "Multiple dated cash flows (SIP/lumpsum) ka money-weighted annualized return. Lab mein custom dated rows bhi add kar sakte hain.",
    icon: "calendar-range",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "initial", label: "Initial investment", kind: "currency", min: 0, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "monthly", label: "Monthly SIP", kind: "currency", min: 0, max: 500000, step: 500, defaultValue: 10000 },
      { id: "years", label: "Duration", kind: "years", min: 1, max: 40, step: 1, defaultValue: 5 },
      { id: "current", label: "Current value", kind: "currency", min: 0, max: 500000000, step: 1000, defaultValue: 950000 },
    ],
    compute: (input) => {
      const initial = num(input, "initial");
      const monthly = num(input, "monthly");
      const years = num(input, "years");
      const current = num(input, "current");
      const months = Math.round(years * 12);
      const start = new Date();
      const flows: { date: Date; amount: number }[] = [];
      if (initial > 0) flows.push({ date: start, amount: -initial });
      for (let m = 1; m <= months; m += 1) {
        const d = new Date(start);
        d.setMonth(d.getMonth() + m);
        if (monthly > 0) flows.push({ date: d, amount: -monthly });
      }
      const end = new Date(start);
      end.setMonth(end.getMonth() + months);
      flows.push({ date: end, amount: current });
      const value = xirr(flows);
      const invested = initial + monthly * months;
      return {
        headline: metric("XIRR", value, "percent"),
        metrics: [
          metric("Total invested", invested, "inr"),
          metric("Current value", current, "inr"),
          metric("Absolute return", invested ? ((current - invested) / invested) * 100 : 0, "percent"),
        ],
        notes: ["XIRR irregular dated cash flows ka annualized return hai — SIP ke liye sahi measure."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "XIRR", expression: "Solve Σ CF_i ÷ (1+r)^(days_i/365) = 0" }],
    assumptions: ["Cash flow dates today se generate kiye gaye."],
    limitations: ["Custom dates ke liye lab ka dedicated XIRR tool use karein."],
  },
  {
    id: "roi",
    slug: "roi",
    title: "ROI Calculator",
    category: "Analysis",
    description: "Investment ya project ka return on investment percentage.",
    icon: "percent",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "invested", label: "Amount invested", kind: "currency", min: 100, max: 100000000, step: 100, defaultValue: 50000 },
      { id: "current", label: "Current value", kind: "currency", min: 0, max: 500000000, step: 100, defaultValue: 65000 },
    ],
    compute: (input) => {
      const invested = num(input, "invested");
      const current = num(input, "current");
      const value = roi(current, invested);
      const profit = current - invested;
      return {
        headline: metric("ROI", value, "percent", { tone: value >= 0 ? "positive" : "negative" }),
        metrics: [
          metric("Profit / loss", profit, "inr", { tone: profit >= 0 ? "positive" : "negative" }),
          metric("Invested", invested, "inr"),
          metric("Current value", current, "inr"),
        ],
        notes: ["ROI = (Current − Invested) ÷ Invested × 100. Ye annualized nahi hai."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "ROI", expression: "(Current − Invested) ÷ Invested × 100" }],
    assumptions: ["Koi intermediate cash flow nahi."],
    limitations: ["Annualized comparison ke liye CAGR/XIRR use karein."],
  },
  {
    id: "inflation",
    slug: "inflation",
    title: "Inflation & Purchasing Power",
    category: "Basics",
    description:
      "Inflation ke karan future cost kitna badhega aur aaj ke paise ki value kitni giregi.",
    icon: "flame",
    relatedLesson: "inflation-and-real-returns",
    fields: [
      { id: "amount", label: "Amount / cost today", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "inflation", label: "Inflation rate", kind: "percent", min: 1, max: 20, step: 0.5, defaultValue: 6 },
      { id: "years", label: "Time", kind: "years", min: 1, max: 40, step: 1, defaultValue: 10 },
    ],
    compute: (input) => {
      const amount = num(input, "amount");
      const inf = num(input, "inflation");
      const t = num(input, "years");
      const futureCost = inflatedValue(amount, inf, t);
      const pp = purchasingPower(amount, inf, t);
      const series = inflationSeries(amount, inf, t);
      return {
        headline: metric("Future cost of same basket", futureCost, "inr"),
        metrics: [
          metric("Today's money worth in future", pp, "inr", { tone: "negative" }),
          metric("Purchasing power lost", amount - pp, "inr", { tone: "negative" }),
          metric("Erosion", ((amount - pp) / amount) * 100, "percent", { tone: "negative" }),
        ],
        series: {
          xKey: "year",
          data: series.map((s) => ({ year: s.year, futureCost: s.futureCost, purchasingPower: s.purchasingPower })),
          series: [
            { dataKey: "futureCost", label: "Future cost", colorKey: 3 },
            { dataKey: "purchasingPower", label: "Value of today's ₹", colorKey: 0 },
          ],
        },
        notes: ["Future cost = Amount × (1 + inflation)^years."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [
      { label: "Future cost", expression: "FV = PV × (1 + inflation)^t" },
      { label: "Purchasing power", expression: "PP = Amount ÷ (1 + inflation)^t" },
    ],
    assumptions: ["Constant inflation assumption."],
    limitations: ["Personal inflation basket ke hisaab se alag ho sakti hai."],
  },
  {
    id: "purchasing-power",
    slug: "purchasing-power",
    title: "Purchasing Power Calculator",
    category: "Basics",
    description: "Aaj ke paise ki future purchasing power aur real value.",
    icon: "shopping-cart",
    relatedLesson: "inflation-and-real-returns",
    fields: [
      { id: "amount", label: "Amount today", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "inflation", label: "Inflation rate", kind: "percent", min: 1, max: 20, step: 0.5, defaultValue: 6 },
      { id: "years", label: "Time", kind: "years", min: 1, max: 40, step: 1, defaultValue: 10 },
    ],
    compute: (input) => {
      const amount = num(input, "amount");
      const inf = num(input, "inflation");
      const t = num(input, "years");
      const pp = purchasingPower(amount, inf, t);
      return {
        headline: metric("Real value in future", pp, "inr"),
        metrics: [
          metric("Lost to inflation", amount - pp, "inr", { tone: "negative" }),
          metric("Value retained", (pp / amount) * 100, "percent"),
        ],
        notes: ["Purchasing power formula: Amount ÷ (1 + inflation)^t."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Purchasing power", expression: "PP = Amount ÷ (1 + inflation)^t" }],
    assumptions: ["Constant inflation."],
    limitations: ["Individual spending basket inflation differ karti hai."],
  },
  {
    id: "present-value",
    slug: "present-value",
    title: "Present Value Calculator",
    category: "Basics",
    description: "Future ke paise ki aaj ki value (discounting).",
    icon: "undo-2",
    relatedLesson: "time-value-of-money",
    fields: [
      { id: "futureValue", label: "Future amount", kind: "currency", min: 1000, max: 500000000, step: 1000, defaultValue: 100000 },
      { id: "rate", label: "Discount rate", kind: "percent", min: 1, max: 30, step: 0.5, defaultValue: 8 },
      { id: "years", label: "Time", kind: "years", min: 0.5, max: 40, step: 0.5, defaultValue: 5 },
    ],
    compute: (input) => {
      const fv = num(input, "futureValue");
      const r = num(input, "rate");
      const t = num(input, "years");
      const pv = presentValue(fv, r, t);
      return {
        headline: metric("Present value", pv, "inr"),
        metrics: [
          metric("Discount", fv - pv, "inr"),
          metric("Discount rate", r, "percent"),
          metric("Time", t, "years"),
        ],
        notes: ["PV = FV ÷ (1 + r)^t."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Present value", expression: "PV = FV ÷ (1 + r)^t" }],
    assumptions: ["Annual compounding."],
    limitations: ["Discount rate choice subjective hai."],
  },
  {
    id: "future-value",
    slug: "future-value",
    title: "Future Value Calculator",
    category: "Basics",
    description: "Aaj ke paise ka future value assuming a constant return.",
    icon: "trending-up",
    relatedLesson: "time-value-of-money",
    fields: [
      { id: "presentValue", label: "Amount today", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 100000 },
      { id: "rate", label: "Expected return", kind: "percent", min: 1, max: 30, step: 0.5, defaultValue: 10 },
      { id: "years", label: "Time", kind: "years", min: 0.5, max: 40, step: 0.5, defaultValue: 10 },
    ],
    compute: (input) => {
      const pv = num(input, "presentValue");
      const r = num(input, "rate");
      const t = num(input, "years");
      const fv = futureValue(pv, r, t);
      return {
        headline: metric("Future value", fv, "inr"),
        metrics: [
          metric("Gain", fv - pv, "inr", { tone: "positive" }),
          metric("Multiple", fv / pv, "ratio"),
        ],
        notes: ["FV = PV × (1 + r)^t."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Future value", expression: "FV = PV × (1 + r)^t" }],
    assumptions: ["Annual compounding."],
    limitations: ["Constant return assumption."],
  },
  {
    id: "emi",
    slug: "emi",
    title: "EMI Calculator",
    category: "Loans",
    description: "Loan ki monthly EMI, total interest aur amortization schedule.",
    icon: "landmark",
    relatedLesson: "risk-reward-and-debt",
    fields: [
      { id: "principal", label: "Loan amount", kind: "currency", min: 50000, max: 100000000, step: 10000, defaultValue: 2000000 },
      { id: "rate", label: "Interest rate", kind: "percent", min: 4, max: 30, step: 0.1, defaultValue: 8.5 },
      { id: "years", label: "Tenure", kind: "years", min: 1, max: 30, step: 1, defaultValue: 15 },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const r = num(input, "rate");
      const years = num(input, "years");
      const months = Math.round(years * 12);
      const summary = loanSummary(p, r, months);
      const { schedule } = amortizationSchedule(p, r, months);
      const yearly: Array<Record<string, number>> = [];
      let interestSum = 0;
      let principalSum = 0;
      schedule.forEach((row) => {
        interestSum += row.interest;
        principalSum += row.principal;
        if (row.month % 12 === 0 || row.month === schedule.length) {
          const year = Math.ceil(row.month / 12);
          yearly.push({ year, interest: interestSum, principal: principalSum, balance: row.balance });
          interestSum = 0;
          principalSum = 0;
        }
      });
      return {
        headline: metric("Monthly EMI", summary.emi, "inr"),
        metrics: [
          metric("Total interest", summary.totalInterest, "inr", { tone: "negative" }),
          metric("Total payment", summary.totalPayment, "inr"),
          metric("Interest share", (summary.totalInterest / summary.totalPayment) * 100, "percent", { tone: "warning" }),
        ],
        series: {
          xKey: "year",
          data: yearly.map((y) => ({ year: y.year, principal: y.principal, interest: y.interest })),
          series: [
            { dataKey: "principal", label: "Principal paid", colorKey: 0 },
            { dataKey: "interest", label: "Interest paid", colorKey: 3 },
          ],
          caption: "Shuru mein interest zyada, baad mein principal zyada.",
        },
        table: yearlyTable(yearly, [
          { key: "year", label: "Year", format: "number" },
          { key: "principal", label: "Principal", format: "inr" },
          { key: "interest", label: "Interest", format: "inr" },
          { key: "balance", label: "Balance", format: "inr" },
        ]),
        notes: ["EMI = P·i·(1+i)^n / ((1+i)^n − 1), i = annual rate/12."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "EMI", expression: "EMI = P × i × (1+i)^n ÷ ((1+i)^n − 1)" }],
    assumptions: ["Fixed interest rate, no fees or prepayment."],
    limitations: ["Floating rate loans ka EMI change ho sakta hai."],
  },
  {
    id: "loan-prepayment",
    slug: "loan-prepayment",
    title: "Loan Prepayment Calculator",
    category: "Loans",
    description: "Extra EMI/principal payment se kitne mahine aur kitna interest bachega.",
    icon: "scissors",
    relatedLesson: "risk-reward-and-debt",
    fields: [
      { id: "principal", label: "Loan amount", kind: "currency", min: 50000, max: 100000000, step: 10000, defaultValue: 2000000 },
      { id: "rate", label: "Interest rate", kind: "percent", min: 4, max: 30, step: 0.1, defaultValue: 8.5 },
      { id: "years", label: "Tenure", kind: "years", min: 1, max: 30, step: 1, defaultValue: 15 },
      { id: "extra", label: "Extra per month", kind: "currency", min: 0, max: 200000, step: 1000, defaultValue: 5000 },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const r = num(input, "rate");
      const years = num(input, "years");
      const extra = num(input, "extra");
      const months = Math.round(years * 12);
      const base = amortizationSchedule(p, r, months, 0);
      const withExtra = amortizationSchedule(p, r, months, extra);
      const baseMonths = base.schedule.length;
      const extraMonths = withExtra.schedule.length;
      return {
        headline: metric("Interest saved", base.totalInterest - withExtra.totalInterest, "inr", { tone: "positive" }),
        metrics: [
          metric("Months saved", baseMonths - extraMonths, "number", { tone: "positive" }),
          metric("New tenure", extraMonths, "number", { hint: "months" }),
          metric("Total interest (with extra)", withExtra.totalInterest, "inr"),
        ],
        series: {
          xKey: "month",
          data: base.schedule
            .filter((row) => row.month % 6 === 0)
            .map((row) => ({
              month: row.month,
              base: row.balance,
              withExtra: withExtra.schedule.find((r2) => r2.month === row.month)?.balance ?? 0,
            })),
          series: [
            { dataKey: "base", label: "Without prepayment", colorKey: 7 },
            { dataKey: "withExtra", label: "With extra payment", colorKey: 0 },
          ],
        },
        notes: ["Extra amount har mahine EMI ke saath principal reduce karta hai."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Prepayment", expression: "Extra payment → lower outstanding principal → less interest" }],
    assumptions: ["Prepayment penalty/fees ignored.", "Rate constant."],
    limitations: ["Kuch loans par prepayment charges lag sakte hain — verify karein."],
  },
  {
    id: "opportunity-cost",
    slug: "opportunity-cost",
    title: "Opportunity Cost Calculator",
    category: "Basics",
    description: "Ek kharche ya idle cash ki alternative investment se forgone growth.",
    icon: "scale",
    relatedLesson: "opportunity-cost",
    fields: [
      { id: "amount", label: "Amount", kind: "currency", min: 500, max: 100000000, step: 500, defaultValue: 100000 },
      { id: "rate", label: "Alternative annual return", kind: "percent", min: 1, max: 25, step: 0.5, defaultValue: 10 },
      { id: "years", label: "Time", kind: "years", min: 1, max: 40, step: 1, defaultValue: 10 },
    ],
    compute: (input) => {
      const amount = num(input, "amount");
      const r = num(input, "rate");
      const t = num(input, "years");
      const oc = opportunityCost(amount, r, t);
      return {
        headline: metric("Forgone growth", oc.forgoneGrowth, "inr", { tone: "negative" }),
        metrics: [
          metric("Future value if invested", oc.futureValue, "inr", { tone: "positive" }),
          metric("Total economic cost", amount + oc.forgoneGrowth, "inr"),
          metric("Growth multiple", oc.futureValue / amount, "ratio"),
        ],
        notes: ["Forgone growth = Amount × [(1+r)^t − 1]."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Forgone growth", expression: "Amount × [(1 + r)^t − 1]" }],
    assumptions: ["Alternative return constant."],
    limitations: ["Opportunity cost non-financial factors include nahi karta."],
  },
  {
    id: "fd",
    slug: "fd",
    title: "FD Calculator",
    category: "Investing",
    description: "Fixed deposit maturity aur interest (quarterly compounding).",
    icon: "building-2",
    relatedLesson: "simple-interest",
    fields: [
      { id: "principal", label: "Deposit amount", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 500000 },
      { id: "rate", label: "FD interest rate", kind: "percent", min: 1, max: 15, step: 0.1, defaultValue: 7.5 },
      { id: "years", label: "Tenure", kind: "years", min: 0.5, max: 10, step: 0.5, defaultValue: 5 },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const r = num(input, "rate");
      const t = num(input, "years");
      const { maturity, interest } = fdMaturity(p, r, t, "quarterly");
      return {
        headline: metric("Maturity amount", maturity, "inr"),
        metrics: [
          metric("Interest earned", interest, "inr", { tone: "positive" }),
          metric("Effective annual return", ((maturity / p) ** (1 / t) - 1) * 100, "percent"),
          metric("Deposit", p, "inr"),
        ],
        notes: ["Quarterly compounding use kiya gaya hai. Tax slab ke hisaab se interest par tax lagega — post-tax return kam hoga."],
        table: yearlyTable(
          Array.from({ length: Math.floor(t) + 1 }).map((_, y) => {
            const value = y === 0 ? p : fdMaturity(p, r, y, "quarterly").maturity;
            return { year: y, value, interest: value - p };
          }),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "value", label: "Value", format: "inr" },
            { key: "interest", label: "Interest", format: "inr" },
          ],
        ),
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "FD maturity", expression: "A = P × (1 + r/4)^(4t)" }],
    assumptions: ["Quarterly compounding.", "Tax and TDS ignored — post-tax return kam hoga."],
    limitations: ["Bank rates change hoti hain; premature withdrawal penalty lag sakti hai."],
  },
  {
    id: "rd",
    slug: "rd",
    title: "RD Calculator",
    category: "Investing",
    description: "Recurring deposit ki monthly contribution se maturity value.",
    icon: "calendar-plus",
    relatedLesson: "simple-interest",
    fields: [
      { id: "monthly", label: "Monthly deposit", kind: "currency", min: 500, max: 500000, step: 500, defaultValue: 5000 },
      { id: "rate", label: "RD interest rate", kind: "percent", min: 1, max: 15, step: 0.1, defaultValue: 7 },
      { id: "months", label: "Tenure", kind: "months", min: 6, max: 120, step: 6, defaultValue: 60 },
    ],
    compute: (input) => {
      const m = num(input, "monthly");
      const r = num(input, "rate");
      const n = num(input, "months");
      const { maturity, invested, interest } = rdMaturity(m, r, n);
      return {
        headline: metric("Maturity amount", maturity, "inr"),
        metrics: [
          metric("Total invested", invested, "inr"),
          metric("Interest earned", interest, "inr", { tone: "positive" }),
          metric("Effective gain", (interest / invested) * 100, "percent"),
        ],
        notes: ["Quarterly compounding approximation (bank convention se thoda alag ho sakta hai)."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "RD maturity", expression: "Each installment compounds quarterly for remaining tenure" }],
    assumptions: ["Quarterly interest credit."],
    limitations: ["Bank-specific RD rules se chhota farq ho sakta hai."],
  },
  {
    id: "bond-yield",
    slug: "bond-yield",
    title: "Bond Yield Calculator",
    category: "Analysis",
    description: "Bond ka current yield aur approximate YTM (price se).",
    icon: "receipt",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "faceValue", label: "Face value", kind: "currency", min: 1000, max: 100000, step: 1000, defaultValue: 1000 },
      { id: "coupon", label: "Coupon rate", kind: "percent", min: 1, max: 20, step: 0.1, defaultValue: 8 },
      { id: "years", label: "Years to maturity", kind: "years", min: 1, max: 30, step: 1, defaultValue: 5 },
      { id: "price", label: "Purchase price", kind: "currency", min: 500, max: 200000, step: 50, defaultValue: 950 },
    ],
    compute: (input) => {
      const face = num(input, "faceValue");
      const coupon = num(input, "coupon");
      const years = num(input, "years");
      const price = num(input, "price");
      const annualCoupon = (face * coupon) / 100;
      const currentYield = bondCurrentYield(annualCoupon, price);
      const ytm = bondYtm(face, coupon, years, price, 2);
      return {
        headline: metric("Yield to maturity (approx)", ytm, "percent"),
        metrics: [
          metric("Current yield", currentYield, "percent"),
          metric("Annual coupon", annualCoupon, "inr"),
          metric("Price vs face", (price / face - 1) * 100, "percent", { tone: price >= face ? "positive" : "warning" }),
        ],
        notes: ["Price < face value par yield coupon se zyada hoti hai (discount bond)."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [
      { label: "Current yield", expression: "Annual coupon ÷ Price" },
      { label: "YTM", expression: "Solve price = Σ coupon/(1+y)^t + face/(1+y)^n" },
    ],
    assumptions: ["Semi-annual coupons for YTM.", "No default."],
    limitations: ["YTM approximation price aur coupon par based hai; actual bond math verify karein."],
  },
  {
    id: "dividend-income",
    slug: "dividend-income",
    title: "Dividend Income Calculator",
    category: "Income",
    description: "Shares aur dividend per share se annual/monthly income.",
    icon: "coins",
    relatedLesson: "income-types",
    fields: [
      { id: "shares", label: "Number of shares", kind: "number", min: 1, max: 1000000, step: 1, defaultValue: 1000 },
      { id: "dps", label: "Dividend per share (annual)", kind: "currency", min: 0, max: 10000, step: 1, defaultValue: 12 },
      { id: "price", label: "Share price", kind: "currency", min: 1, max: 100000, step: 1, defaultValue: 300 },
    ],
    compute: (input) => {
      const shares = num(input, "shares");
      const dps = num(input, "dps");
      const price = num(input, "price");
      const annual = dividendIncome(shares, dps);
      return {
        headline: metric("Annual dividend income", annual, "inr"),
        metrics: [
          metric("Monthly equivalent", annual / 12, "inr"),
          metric("Dividend yield", dividendYield(dps, price), "percent"),
          metric("Portfolio value", shares * price, "inr"),
        ],
        notes: ["Dividends guaranteed nahi hote — company performance par depend karte hain. Tax applicable."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Dividend income", expression: "Shares × Dividend per share" }],
    assumptions: ["Dividend constant rehta hai (usually nahi)."],
    limitations: ["Dividend cuts, tax aur price risk ignore."],
  },
  {
    id: "passive-income",
    slug: "passive-income",
    title: "Passive Income Calculator",
    category: "Income",
    description:
      "Target monthly income ke liye kitna capital chahiye, different yields par.",
    icon: "wallet",
    relatedLesson: "income-types",
    fields: [
      { id: "target", label: "Target monthly income", kind: "currency", min: 1000, max: 500000, step: 1000, defaultValue: 20000 },
      { id: "yield", label: "Expected annual yield", kind: "percent", min: 1, max: 15, step: 0.5, defaultValue: 6 },
      { id: "inflation", label: "Inflation (optional adjustment)", kind: "percent", min: 0, max: 15, step: 0.5, defaultValue: 6 },
    ],
    compute: (input) => {
      const target = num(input, "target");
      const yieldPct = num(input, "yield");
      const capital = capitalRequiredForIncome(target, yieldPct);
      const yields = [4, 5, 6, 7, 8, 10, 12];
      return {
        headline: metric("Capital required", capital, "inr"),
        metrics: [
          metric("Annual income needed", target * 12, "inr"),
          metric("Monthly from ₹10L at this yield", incomeFromCapital(1000000, yieldPct), "inr"),
          metric("Yield assumed", yieldPct, "percent"),
        ],
        series: {
          xKey: "yield",
          type: "bar",
          data: yields.map((y) => ({
            yield: y,
            capital: capitalRequiredForIncome(target, y),
          })),
          series: [{ dataKey: "capital", label: "Capital required", colorKey: 1 }],
          caption: "Yield badhne par required capital ghatta hai — par risk badhta hai.",
        },
        notes: [
          "Ye pre-tax, pre-fees estimate hai. Higher yield usually higher risk ke saath aata hai.",
          "Income ko principal withdrawal se confuse na karein.",
        ],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Capital required", expression: "(Monthly × 12) ÷ Annual yield" }],
    assumptions: ["Yield constant.", "Tax aur fees ignored."],
    limitations: ["Yield > 8–9% ke liye zyada risk generally chahiye. Guaranteed high yield = red flag."],
  },
  {
    id: "net-worth",
    slug: "net-worth",
    title: "Net Worth Calculator",
    category: "Basics",
    description: "Assets minus liabilities — aapki real financial position.",
    icon: "scale",
    relatedLesson: "assets-liabilities-net-worth",
    fields: [
      { id: "cash", label: "Cash & savings", kind: "currency", min: 0, max: 100000000, step: 1000, defaultValue: 80000 },
      { id: "investments", label: "Investments (MF, stocks, FD)", kind: "currency", min: 0, max: 500000000, step: 1000, defaultValue: 350000 },
      { id: "property", label: "Property value", kind: "currency", min: 0, max: 500000000, step: 10000, defaultValue: 0 },
      { id: "gold", label: "Gold & other assets", kind: "currency", min: 0, max: 100000000, step: 1000, defaultValue: 150000 },
      { id: "loans", label: "Loans outstanding", kind: "currency", min: 0, max: 500000000, step: 1000, defaultValue: 250000 },
      { id: "creditCard", label: "Credit card dues", kind: "currency", min: 0, max: 10000000, step: 1000, defaultValue: 30000 },
    ],
    compute: (input) => {
      const assets = [
        { label: "Cash", value: num(input, "cash") },
        { label: "Investments", value: num(input, "investments") },
        { label: "Property", value: num(input, "property") },
        { label: "Gold & other", value: num(input, "gold") },
      ];
      const liabilities = [
        { label: "Loans", value: num(input, "loans") },
        { label: "Credit card", value: num(input, "creditCard") },
      ];
      const result = netWorth(assets, liabilities);
      return {
        headline: metric("Net worth", result.netWorth, "inr", { tone: result.netWorth >= 0 ? "positive" : "negative" }),
        metrics: [
          metric("Total assets", result.totalAssets, "inr"),
          metric("Total liabilities", result.totalLiabilities, "inr", { tone: "negative" }),
          metric("Debt-to-asset ratio", (result.totalLiabilities / result.totalAssets) * 100, "percent", { tone: "warning" }),
        ],
        notes: ["Net worth ek snapshot hai — har 3 mahine update karein."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Net worth", expression: "Σ Assets − Σ Liabilities" }],
    assumptions: ["Assets current fair value par.", "Self-occupied property included."],
    limitations: ["Illiquid assets (property, gold) ki value aur sale timing differ ho sakti hai."],
  },
  {
    id: "retirement",
    slug: "retirement",
    title: "Retirement Calculator",
    category: "Retirement",
    description: "Retirement corpus aur required monthly investment ka estimate.",
    icon: "palmtree",
    relatedLesson: "financial-goals",
    fields: [
      { id: "currentAge", label: "Current age", kind: "number", min: 18, max: 65, step: 1, defaultValue: 26 },
      { id: "retireAge", label: "Retirement age", kind: "number", min: 30, max: 80, step: 1, defaultValue: 60 },
      { id: "monthlyExpense", label: "Monthly expense (today)", kind: "currency", min: 5000, max: 1000000, step: 1000, defaultValue: 30000 },
      { id: "inflation", label: "Inflation", kind: "percent", min: 2, max: 12, step: 0.5, defaultValue: 6 },
      { id: "returnRate", label: "Post-retirement return", kind: "percent", min: 3, max: 12, step: 0.5, defaultValue: 7 },
      { id: "lifeExpectancy", label: "Life expectancy", kind: "number", min: 70, max: 100, step: 1, defaultValue: 85 },
      { id: "preReturn", label: "Pre-retirement return", kind: "percent", min: 4, max: 15, step: 0.5, defaultValue: 10 },
    ],
    compute: (input) => {
      const currentAge = num(input, "currentAge");
      const retireAge = num(input, "retireAge");
      const monthlyExpense = num(input, "monthlyExpense");
      const inflation = num(input, "inflation");
      const postReturn = num(input, "returnRate");
      const life = num(input, "lifeExpectancy");
      const preReturn = num(input, "preReturn");
      const yearsToRetire = Math.max(1, retireAge - currentAge);
      const retirementYears = Math.max(1, life - retireAge);
      const corpus = retirementCorpus(monthlyExpense, inflation, yearsToRetire, retirementYears, postReturn);
      const monthlySip = requiredSipForGoal(corpus, preReturn, yearsToRetire);
      const futureMonthlyExpense = inflatedValue(monthlyExpense, inflation, yearsToRetire);
      return {
        headline: metric("Retirement corpus needed", corpus, "inr"),
        metrics: [
          metric("Required monthly SIP", monthlySip, "inr", { tone: "warning" }),
          metric("Monthly expense at retirement", futureMonthlyExpense, "inr"),
          metric("Years to retirement", yearsToRetire, "years"),
        ],
        notes: [
          "Corpus inflation-adjusted withdrawals ke liye calculate kiya gaya hai.",
          "Returns guaranteed nahi. Conservative assumptions use karein aur periodic review karein.",
        ],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Retirement corpus", expression: "PV of inflation-adjusted expenses over retirement years" }],
    assumptions: ["Constant inflation and returns.", "No pension/EPF offset.", "No tax."],
    limitations: ["Sequence-of-returns risk aur healthcare costs ignore. Actual planning ke liye advisor se verify karein."],
  },
  {
    id: "fire",
    slug: "fire",
    title: "FIRE Calculator",
    category: "Retirement",
    description: "Financial Independence, Retire Early — required corpus aur timeline.",
    icon: "rocket",
    relatedLesson: "financial-goals",
    fields: [
      { id: "monthlyExpense", label: "Monthly expenses", kind: "currency", min: 5000, max: 1000000, step: 1000, defaultValue: 30000 },
      { id: "swr", label: "Safe withdrawal rate", kind: "percent", min: 2, max: 8, step: 0.5, defaultValue: 4 },
      { id: "savings", label: "Current savings", kind: "currency", min: 0, max: 500000000, step: 10000, defaultValue: 500000 },
      { id: "monthlySip", label: "Monthly investment", kind: "currency", min: 0, max: 1000000, step: 1000, defaultValue: 15000 },
      { id: "returnRate", label: "Expected annual return", kind: "percent", min: 4, max: 15, step: 0.5, defaultValue: 10 },
    ],
    compute: (input) => {
      const monthlyExpense = num(input, "monthlyExpense");
      const swr = num(input, "swr");
      const savings = num(input, "savings");
      const sip = num(input, "monthlySip");
      const ret = num(input, "returnRate");
      const target = fireNumber(monthlyExpense * 12, swr);
      const years = yearsToReachTarget(savings, sip, ret, target);
      return {
        headline: metric("FIRE number", target, "inr"),
        metrics: [
          metric("Years to FI", Number.isFinite(years) ? years : NaN, "years", { tone: "warning" }),
          metric("Monthly expenses", monthlyExpense, "inr"),
          metric("Safe withdrawal", swr, "percent"),
        ],
        notes: ["4% SWR ek common heuristic hai, guarantee nahi. India context mein conservative assumptions better."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "FIRE number", expression: "Annual expense ÷ Safe withdrawal rate" }],
    assumptions: ["Constant returns, constant expenses.", "4% SWR heuristic."],
    limitations: ["Inflation, taxes aur sequence risk ignore. SWR assumptions ko critically evaluate karein."],
  },
  {
    id: "asset-allocation",
    slug: "asset-allocation",
    title: "Asset Allocation Calculator",
    category: "Investing",
    description: "Age aur risk profile ke hisaab se illustrative equity/debt/gold split.",
    icon: "pie-chart",
    relatedLesson: "financial-goals",
    fields: [
      { id: "amount", label: "Amount to allocate", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 500000 },
      { id: "age", label: "Your age", kind: "number", min: 18, max: 80, step: 1, defaultValue: 30 },
      { id: "risk", label: "Risk appetite (1 low – 10 high)", kind: "number", min: 1, max: 10, step: 1, defaultValue: 6 },
    ],
    compute: (input) => {
      const amount = num(input, "amount");
      const age = num(input, "age");
      const risk = num(input, "risk");
      const base = illustrativeAllocation(age);
      const riskAdjust = (risk - 5) * 2;
      const equity = Math.max(20, Math.min(90, base.equity + riskAdjust));
      const gold = 10;
      const debt = Math.max(0, 100 - equity - gold);
      return {
        headline: metric("Equity allocation", equity, "percent"),
        metrics: [
          metric("Equity", amount * (equity / 100), "inr"),
          metric("Debt", amount * (debt / 100), "inr"),
          metric("Gold", amount * (gold / 100), "inr"),
        ],
        series: {
          xKey: "asset",
          type: "bar",
          data: [
            { asset: "Equity", value: amount * (equity / 100) },
            { asset: "Debt", value: amount * (debt / 100) },
            { asset: "Gold", value: amount * (gold / 100) },
          ],
          series: [{ dataKey: "value", label: "Allocation (₹)", colorKey: 0 }],
        },
        notes: ["Ye illustrative guideline hai (100 − age heuristic + risk adjustment), personalised advice nahi."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Illustrative equity", expression: "100 − age, risk se adjusted" }],
    assumptions: ["Simple heuristic.", "Gold fixed 10%."],
    limitations: ["Individual goals, horizon aur liabilities matter karte hain. Professional advice optional."],
  },
  {
    id: "portfolio-return",
    slug: "portfolio-return",
    title: "Portfolio Return Calculator",
    category: "Analysis",
    description: "Multiple assets ke weights aur returns se weighted portfolio return.",
    icon: "layers",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "w1", label: "Weight 1 (%)", kind: "percent", min: 0, max: 100, step: 1, defaultValue: 40 },
      { id: "r1", label: "Return 1 (%)", kind: "percent", min: -50, max: 50, step: 0.5, defaultValue: 12 },
      { id: "w2", label: "Weight 2 (%)", kind: "percent", min: 0, max: 100, step: 1, defaultValue: 30 },
      { id: "r2", label: "Return 2 (%)", kind: "percent", min: -50, max: 50, step: 0.5, defaultValue: 7 },
      { id: "w3", label: "Weight 3 (%)", kind: "percent", min: 0, max: 100, step: 1, defaultValue: 20 },
      { id: "r3", label: "Return 3 (%)", kind: "percent", min: -50, max: 50, step: 0.5, defaultValue: 9 },
      { id: "w4", label: "Weight 4 (%)", kind: "percent", min: 0, max: 100, step: 1, defaultValue: 10 },
      { id: "r4", label: "Return 4 (%)", kind: "percent", min: -50, max: 50, step: 0.5, defaultValue: 6 },
    ],
    compute: (input) => {
      const weights = [num(input, "w1"), num(input, "w2"), num(input, "w3"), num(input, "w4")];
      const returns = [num(input, "r1"), num(input, "r2"), num(input, "r3"), num(input, "r4")];
      const totalWeight = weights.reduce((a, b) => a + b, 0);
      const value = portfolioReturn(weights, returns);
      return {
        headline: metric("Weighted portfolio return", value, "percent"),
        metrics: [
          metric("Total weight", totalWeight, "percent", { tone: Math.abs(totalWeight - 100) < 0.01 ? "positive" : "warning" }),
          metric("Assets", 4, "number"),
          metric("Best asset return", Math.max(...returns), "percent"),
        ],
        notes: ["Weights 100% ke aas-paas rakhein. Return weighted average hai — diversification risk kam karta hai, return guarantee nahi."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Portfolio return", expression: "Σ (Weight_i × Return_i) ÷ Σ Weight_i" }],
    assumptions: ["Weights fixed.", "Correlation/volatility ignore."],
    limitations: ["Actual portfolio volatility aur rebalancing effects ignore."],
  },
  {
    id: "fee-impact",
    slug: "fee-impact",
    title: "Investment Fee Impact",
    category: "Analysis",
    description: "Expense ratio aur fees long-term returns ko kitna kha jaate hain.",
    icon: "receipt",
    relatedLesson: "measuring-returns",
    fields: [
      { id: "principal", label: "Investment", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 500000 },
      { id: "grossReturn", label: "Gross annual return", kind: "percent", min: 1, max: 20, step: 0.5, defaultValue: 12 },
      { id: "years", label: "Years", kind: "years", min: 1, max: 40, step: 1, defaultValue: 20 },
      { id: "fees", label: "Total annual fees (%)", kind: "percent", min: 0, max: 5, step: 0.05, defaultValue: 1.2 },
    ],
    compute: (input) => {
      const p = num(input, "principal");
      const gross = num(input, "grossReturn");
      const t = num(input, "years");
      const fees = num(input, "fees");
      const result = feeImpact(p, gross, t, fees);
      return {
        headline: metric("Fee drag over period", result.feeDrag, "inr", { tone: "negative" }),
        metrics: [
          metric("Gross value", result.grossValue, "inr"),
          metric("Net value", result.netValue, "inr"),
          metric("Net return", result.netReturnPct, "percent"),
        ],
        series: {
          xKey: "year",
          data: Array.from({ length: Math.floor(t) + 1 }).map((_, y) => ({
            year: y,
            gross: compoundAmount(p, gross, y, "yearly"),
            net: compoundAmount(p, Math.max(0, gross - fees), y, "yearly"),
          })),
          series: [
            { dataKey: "gross", label: "Before fees", colorKey: 7 },
            { dataKey: "net", label: "After fees", colorKey: 0 },
          ],
        },
        notes: ["Chhota fee difference lambi avadhi mein bada drag ban jaata hai."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Fee impact", expression: "Net return = Gross − Fees" }],
    assumptions: ["Fees constant.", "Direct plan vs regular difference illustrate karta hai."],
    limitations: ["Tax ignore."],
  },
  {
    id: "dcf",
    slug: "dcf",
    title: "DCF Valuation Calculator",
    category: "Analysis",
    description: "Discounted cash flow se business ki intrinsic value (simplified).",
    icon: "building",
    relatedLesson: "time-value-of-money",
    fields: [
      { id: "fcf", label: "Base free cash flow", kind: "currency", min: 1000, max: 100000000, step: 1000, defaultValue: 10000000 },
      { id: "growth", label: "FCF growth rate", kind: "percent", min: -10, max: 30, step: 0.5, defaultValue: 10 },
      { id: "years", label: "Forecast years", kind: "number", min: 3, max: 15, step: 1, defaultValue: 5 },
      { id: "discount", label: "Discount rate", kind: "percent", min: 6, max: 25, step: 0.5, defaultValue: 12 },
      { id: "terminal", label: "Terminal growth", kind: "percent", min: 0, max: 8, step: 0.5, defaultValue: 3 },
      { id: "netDebt", label: "Net debt", kind: "currency", min: 0, max: 100000000, step: 100000, defaultValue: 0 },
      { id: "shares", label: "Shares outstanding", kind: "number", min: 1000, max: 100000000, step: 1000, defaultValue: 1000000 },
    ],
    compute: (input) => {
      const result = dcf({
        baseFreeCashFlow: num(input, "fcf"),
        growthRatePct: num(input, "growth"),
        years: num(input, "years"),
        discountRatePct: num(input, "discount"),
        terminalGrowthPct: num(input, "terminal"),
        netDebt: num(input, "netDebt"),
        sharesOutstanding: num(input, "shares"),
      });
      return {
        headline: metric("Intrinsic value / share", result.intrinsicValuePerShare, "inr"),
        metrics: [
          metric("Enterprise value", result.enterpriseValue, "inr"),
          metric("Equity value", result.equityValue, "inr"),
          metric("Terminal value", result.terminalValue, "inr"),
        ],
        series: {
          xKey: "year",
          data: result.yearly.map((y) => ({ year: y.year, fcf: y.fcf, pv: y.presentValue })),
          series: [
            { dataKey: "fcf", label: "Projected FCF", colorKey: 2 },
            { dataKey: "pv", label: "Present value", colorKey: 0 },
          ],
        },
        notes: ["DCF highly sensitive hai assumptions par. Terminal growth < discount rate hona chahiye."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [
      { label: "Enterprise value", expression: "Σ FCF_t/(1+r)^t + Terminal/(1+r)^n" },
      { label: "Terminal value", expression: "FCF_n × (1+g) ÷ (r − g)" },
    ],
    assumptions: ["Constant growth in forecast period.", "Terminal growth perpetuity."],
    limitations: ["Garbage in, garbage out — assumptions matter sabse zyada. Educational only."],
  },
  {
    id: "crore-goal",
    slug: "crore-goal",
    title: "₹1 Crore Goal Calculator",
    category: "Investing",
    description: "Target corpus tak pahunchne ke liye required monthly SIP.",
    icon: "target",
    relatedLesson: "financial-goals",
    fields: [
      { id: "target", label: "Target corpus", kind: "currency", min: 100000, max: 1000000000, step: 100000, defaultValue: 10000000 },
      { id: "current", label: "Current savings", kind: "currency", min: 0, max: 100000000, step: 10000, defaultValue: 0 },
      { id: "rate", label: "Expected annual return", kind: "percent", min: 4, max: 20, step: 0.5, defaultValue: 12 },
      { id: "years", label: "Time horizon", kind: "years", min: 1, max: 40, step: 1, defaultValue: 5 },
    ],
    compute: (input) => {
      const target = num(input, "target");
      const current = num(input, "current");
      const rate = num(input, "rate");
      const years = num(input, "years");
      const currentFV = compoundAmount(current, rate, years, "yearly");
      const remaining = Math.max(0, target - currentFV);
      const sip = requiredSipForGoal(remaining, rate, years);
      const projection = projectedCorpus(current, sip, rate, years);
      return {
        headline: metric("Required monthly SIP", sip, "inr", { tone: "warning" }),
        metrics: [
          metric("Current savings future value", currentFV, "inr"),
          metric("Remaining gap", remaining, "inr"),
          metric("Projected corpus", projection.value, "inr"),
        ],
        series: {
          xKey: "year",
          data: projection.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value })),
          series: [
            { dataKey: "invested", label: "Invested", colorKey: 7 },
            { dataKey: "value", label: "Projected value", colorKey: 0 },
          ],
        },
        table: yearlyTable(
          projection.series.map((s) => ({ year: s.year, invested: s.invested, value: s.value })),
          [
            { key: "year", label: "Year", format: "number" },
            { key: "invested", label: "Invested", format: "inr" },
            { key: "value", label: "Value", format: "inr" },
          ],
        ),
        notes: [
          "Agar required SIP aapki capacity se zyada hai, to timeline badhayein ya goal adjust karein. Unrealistic returns mat maanein.",
        ],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Required SIP", expression: "SIP = Remaining gap ÷ annuity factor" }],
    assumptions: ["Constant return.", "Monthly contributions annuity due."],
    limitations: ["Inflation-adjusted target separately calculate karna chahiye (goal inflation calculator)."],
  },
  {
    id: "emergency-fund",
    slug: "emergency-fund",
    title: "Emergency Fund Calculator",
    category: "Basics",
    description: "Kitna emergency buffer chahiye aur abhi kitna shortfall hai.",
    icon: "shield-check",
    relatedLesson: "emergency-fund-and-liquidity",
    fields: [
      { id: "expenses", label: "Monthly essential expenses", kind: "currency", min: 1000, max: 1000000, step: 1000, defaultValue: 35000 },
      { id: "months", label: "Months of buffer", kind: "number", min: 3, max: 18, step: 1, defaultValue: 6 },
      { id: "liquid", label: "Current liquid savings", kind: "currency", min: 0, max: 100000000, step: 1000, defaultValue: 80000 },
    ],
    compute: (input) => {
      const expenses = num(input, "expenses");
      const months = num(input, "months");
      const liquid = num(input, "liquid");
      const target = requiredEmergencyFund(expenses, months);
      const shortfall = Math.max(0, target - liquid);
      return {
        headline: metric("Emergency fund target", target, "inr"),
        metrics: [
          metric("Current shortfall", shortfall, "inr", { tone: shortfall > 0 ? "warning" : "positive" }),
          metric("Months currently covered", monthsOfEmergencyFund(liquid, expenses), "years", { hint: "months" }),
          metric("Monthly expenses", expenses, "inr"),
        ],
        notes: ["Emergency fund liquid aur safe rakhein — savings/sweep FD/liquid fund."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Target", expression: "Monthly expenses × Months" }],
    assumptions: ["Essential expenses fixed."],
    limitations: ["Variable income walon ko zyada buffer chahiye."],
  },
  {
    id: "savings-rate",
    slug: "savings-rate",
    title: "Savings Rate Simulator",
    category: "Basics",
    description: "Income aur expenses se savings rate aur monthly investable amount.",
    icon: "piggy-bank",
    relatedLesson: "budgeting-and-saving-rate",
    fields: [
      { id: "income", label: "Monthly income", kind: "currency", min: 5000, max: 5000000, step: 1000, defaultValue: 60000 },
      { id: "expenses", label: "Monthly expenses", kind: "currency", min: 0, max: 5000000, step: 1000, defaultValue: 42000 },
    ],
    compute: (input) => {
      const income = num(input, "income");
      const expenses = num(input, "expenses");
      const rate = savingsRate(income, expenses);
      const savings = income - expenses;
      return {
        headline: metric("Savings rate", rate, "percent", { tone: rate >= 20 ? "positive" : "warning" }),
        metrics: [
          metric("Monthly savings", savings, "inr"),
          metric("Annual savings", savings * 12, "inr"),
          metric("Expense ratio", (expenses / income) * 100, "percent"),
        ],
        notes: ["Savings rate early wealth ka biggest lever hai."],
      } satisfies CalculatorResult;
    },
    formulaNotes: [{ label: "Savings rate", expression: "(Income − Expenses) ÷ Income × 100" }],
    assumptions: ["Take-home income."],
    limitations: ["Irregular income walon ke liye average use karein."],
  },
];

export function getCalculator(slug: string): CalculatorDef | undefined {
  return calculators.find((c) => c.slug === slug);
}

export const calculatorCategories = Array.from(
  new Set(calculators.map((c) => c.category)),
);
