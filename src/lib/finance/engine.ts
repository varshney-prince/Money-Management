/**
 * Money Mastery — pure financial calculation engine.
 *
 * Conventions
 * -----------
 * - Rates are passed as *percent per year* (e.g. 12 means 12% p.a.) unless the
 *   function name ends with `Fraction` or documents otherwise.
 * - Amounts are plain INR numbers (not paise).
 * - All functions are pure and side-effect free, with guard rails for
 *   non-finite / impossible inputs. Throwing is avoided; degenerate cases return
 *   safe values so the UI never crashes.
 *
 * These functions are unit-tested in `tests/finance.test.ts`.
 */

export interface CashFlow {
  /** ISO date string or Date. */
  date: string | Date;
  /** Negative = invested/outflow, positive = received/inflow. */
  amount: number;
}

export interface YearPoint {
  year: number;
  invested: number;
  value: number;
  interest: number;
}

const EPS = 1e-9;

function safe(value: number, fallback = 0) {
  return Number.isFinite(value) ? value : fallback;
}

function toDate(value: string | Date): Date | null {
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/* ------------------------------------------------------------------ */
/* Simple interest                                                     */
/* ------------------------------------------------------------------ */

export function simpleInterest(
  principal: number,
  ratePct: number,
  years: number,
): { interest: number; total: number } {
  const p = Math.max(0, safe(principal));
  const r = Math.max(0, safe(ratePct)) / 100;
  const t = Math.max(0, safe(years));
  const interest = p * r * t;
  return { interest, total: p + interest };
}

export function simpleInterestSeries(
  principal: number,
  ratePct: number,
  years: number,
): YearPoint[] {
  const points: YearPoint[] = [];
  const wholeYears = Math.max(0, Math.floor(safe(years)));
  for (let y = 0; y <= wholeYears; y += 1) {
    const { interest, total } = simpleInterest(principal, ratePct, y);
    points.push({ year: y, invested: principal, value: total, interest });
  }
  return points;
}

/* ------------------------------------------------------------------ */
/* Compound interest                                                   */
/* ------------------------------------------------------------------ */

export type CompoundingFrequency =
  | "yearly"
  | "half-yearly"
  | "quarterly"
  | "monthly"
  | "daily";

export const compoundingPeriods: Record<CompoundingFrequency, number> = {
  yearly: 1,
  "half-yearly": 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

/** Future value with periodic compounding: A = P(1 + r/n)^(n·t). */
export function compoundAmount(
  principal: number,
  ratePct: number,
  years: number,
  frequency: CompoundingFrequency = "yearly",
): number {
  const p = Math.max(0, safe(principal));
  const r = Math.max(0, safe(ratePct)) / 100;
  const t = Math.max(0, safe(years));
  const n = compoundingPeriods[frequency] ?? 1;
  if (p === 0 || t === 0) return p;
  return p * (1 + r / n) ** (n * t);
}

export function compoundInterest(
  principal: number,
  ratePct: number,
  years: number,
  frequency: CompoundingFrequency = "yearly",
): { interest: number; total: number } {
  const total = compoundAmount(principal, ratePct, years, frequency);
  return { interest: total - Math.max(0, safe(principal)), total };
}

/** Year-by-year simple vs compound comparison. */
export function compoundVsSimpleSeries(
  principal: number,
  ratePct: number,
  years: number,
  frequency: CompoundingFrequency = "yearly",
): Array<YearPoint & { simpleValue: number; compoundValue: number }> {
  const points: Array<
    YearPoint & { simpleValue: number; compoundValue: number }
  > = [];
  const p = Math.max(0, safe(principal));
  const wholeYears = Math.max(0, Math.floor(safe(years)));
  for (let y = 0; y <= wholeYears; y += 1) {
    const simple = simpleInterest(p, ratePct, y).total;
    const compound = compoundAmount(p, ratePct, y, frequency);
    points.push({
      year: y,
      invested: p,
      value: compound,
      interest: compound - p,
      simpleValue: simple,
      compoundValue: compound,
    });
  }
  return points;
}

/* ------------------------------------------------------------------ */
/* Present / future value                                              */
/* ------------------------------------------------------------------ */

export function futureValue(pv: number, ratePct: number, years: number): number {
  const r = safe(ratePct) / 100;
  return Math.max(0, safe(pv)) * (1 + r) ** Math.max(0, safe(years));
}

export function presentValue(fv: number, ratePct: number, years: number): number {
  const r = safe(ratePct) / 100;
  const t = Math.max(0, safe(years));
  if (1 + r <= EPS) return safe(fv);
  return safe(fv) / (1 + r) ** t;
}

/* ------------------------------------------------------------------ */
/* Inflation & purchasing power                                        */
/* ------------------------------------------------------------------ */

/** Future cost of something that costs `amount` today. */
export function inflatedValue(
  amount: number,
  inflationPct: number,
  years: number,
): number {
  return futureValue(amount, inflationPct, years);
}

/** What `amount` today will be worth (in today's rupees) after `years`. */
export function purchasingPower(
  amount: number,
  inflationPct: number,
  years: number,
): number {
  return presentValue(amount, inflationPct, years);
}

/** Convert a nominal return to a real (inflation-adjusted) return. */
export function realReturn(nominalPct: number, inflationPct: number): number {
  const nominal = safe(nominalPct) / 100;
  const inflation = safe(inflationPct) / 100;
  const real = (1 + nominal) / (1 + inflation) - 1;
  return real * 100;
}

export function inflationSeries(
  amount: number,
  inflationPct: number,
  years: number,
): Array<{ year: number; futureCost: number; purchasingPower: number }> {
  const points: Array<{
    year: number;
    futureCost: number;
    purchasingPower: number;
  }> = [];
  const wholeYears = Math.max(0, Math.floor(safe(years)));
  for (let y = 0; y <= wholeYears; y += 1) {
    points.push({
      year: y,
      futureCost: inflatedValue(amount, inflationPct, y),
      purchasingPower: purchasingPower(amount, inflationPct, y),
    });
  }
  return points;
}

/* ------------------------------------------------------------------ */
/* SIP, lumpsum & step-up SIP                                          */
/* ------------------------------------------------------------------ */

export interface SipOptions {
  /** Annual step-up percentage applied to the monthly amount each year. */
  stepUpPct?: number;
  /** true = contribution at start of month (annuity due, Indian convention). */
  annuityDue?: boolean;
}

export interface SipResult {
  invested: number;
  value: number;
  gain: number;
  series: YearPoint[];
}

/**
 * SIP future value with optional annual step-up.
 * Uses month-by-month simulation so step-up and timing stay exact.
 */
export function sipFutureValue(
  monthly: number,
  annualRatePct: number,
  years: number,
  options: SipOptions = {},
): SipResult {
  const due = options.annuityDue ?? true;
  const stepUp = Math.max(0, safe(options.stepUpPct ?? 0));
  const monthlyRate = Math.max(0, safe(annualRatePct)) / 100 / 12;
  const totalMonths = Math.max(0, Math.round(safe(years) * 12));
  if (!Number.isFinite(monthly) || monthly <= 0 || totalMonths <= 0) {
    return { invested: 0, value: 0, gain: 0, series: [] };
  }

  let balance = 0;
  let invested = 0;
  let currentContribution = monthly;
  const series: YearPoint[] = [
    { year: 0, invested: 0, value: 0, interest: 0 },
  ];

  for (let month = 1; month <= totalMonths; month += 1) {
    if (month > 1 && (month - 1) % 12 === 0) {
      currentContribution *= 1 + stepUp / 100;
    }
    if (due) {
      balance = (balance + currentContribution) * (1 + monthlyRate);
      invested += currentContribution;
    } else {
      balance = balance * (1 + monthlyRate) + currentContribution;
      invested += currentContribution;
    }
    if (month % 12 === 0) {
      series.push({
        year: month / 12,
        invested,
        value: balance,
        interest: balance - invested,
      });
    }
  }

  // Handle fractional years for the final partial year.
  if (totalMonths % 12 !== 0) {
    series.push({
      year: totalMonths / 12,
      invested,
      value: balance,
      interest: balance - invested,
    });
  }

  return { invested, value: balance, gain: balance - invested, series };
}

export function lumpsumFutureValue(
  amount: number,
  annualRatePct: number,
  years: number,
): { invested: number; value: number; gain: number; series: YearPoint[] } {
  const invested = Math.max(0, safe(amount));
  const series: YearPoint[] = [];
  const wholeYears = Math.max(0, Math.floor(safe(years)));
  for (let y = 0; y <= wholeYears; y += 1) {
    const value = compoundAmount(invested, annualRatePct, y, "yearly");
    series.push({ year: y, invested, value, interest: value - invested });
  }
  const value = compoundAmount(invested, annualRatePct, years, "yearly");
  return { invested, value, gain: value - invested, series };
}

/** Required monthly SIP to reach a target corpus (annuity due). */
export function requiredSipForGoal(
  target: number,
  annualRatePct: number,
  years: number,
): number {
  const i = Math.max(0, safe(annualRatePct)) / 100 / 12;
  const n = Math.max(1, Math.round(safe(years) * 12));
  const goal = Math.max(0, safe(target));
  if (goal === 0) return 0;
  if (i <= EPS) return goal / n;
  const factor = (((1 + i) ** n - 1) / i) * (1 + i);
  return goal / factor;
}

/* ------------------------------------------------------------------ */
/* Returns: CAGR, ROI, IRR, XIRR                                        */
/* ------------------------------------------------------------------ */

export function cagr(
  beginValue: number,
  endValue: number,
  years: number,
): number {
  const begin = safe(beginValue);
  const end = safe(endValue);
  const t = safe(years);
  if (begin <= 0 || t <= 0) return 0;
  return ((end / begin) ** (1 / t) - 1) * 100;
}

export function roi(gainOrCurrent: number, cost: number, isProfit = false): number {
  const c = safe(cost);
  if (c <= 0) return 0;
  const profit = isProfit ? safe(gainOrCurrent) : safe(gainOrCurrent) - c;
  return (profit / c) * 100;
}

export function npv(ratePct: number, cashflows: number[]): number {
  const r = safe(ratePct) / 100;
  return cashflows.reduce((acc, cf, t) => acc + safe(cf) / (1 + r) ** t, 0);
}

/** Periodic IRR via bisection (robust, no external deps). Returns % per period. */
export function irr(cashflows: number[], guess = 0.1): number {
  const f = (r: number) => npv(r * 100, cashflows);
  let low = -0.9999;
  let high = 10;
  let fLow = f(low);
  const fHigh = f(high);
  if (!Number.isFinite(fLow) || !Number.isFinite(fHigh)) return guess * 100;
  if (fLow * fHigh > 0) return NaN;
  for (let i = 0; i < 200; i += 1) {
    const mid = (low + high) / 2;
    const fMid = f(mid);
    if (Math.abs(fMid) < 1e-7) return mid * 100;
    if (fLow * fMid < 0) {
      high = mid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }
  return ((low + high) / 2) * 100;
}

/**
 * XIRR — money-weighted annualised return for irregular dated cash flows.
 * Solves Σ amountᵢ / (1+r)^((dᵢ − d₀)/365) = 0 for r.
 */
export function xirr(cashflows: CashFlow[]): number {
  const flows = cashflows
    .map((cf) => ({ date: toDate(cf.date), amount: safe(cf.amount) }))
    .filter((cf): cf is { date: Date; amount: number } => cf.date !== null)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  if (flows.length < 2) return NaN;
  const hasPositive = flows.some((f) => f.amount > 0);
  const hasNegative = flows.some((f) => f.amount < 0);
  if (!hasPositive || !hasNegative) return NaN;

  const start = flows[0].date.getTime();
  const yearFraction = (d: Date) =>
    (d.getTime() - start) / (365 * 24 * 60 * 60 * 1000);

  const f = (rate: number) =>
    flows.reduce(
      (acc, cf) => acc + cf.amount / (1 + rate) ** yearFraction(cf.date),
      0,
    );

  // Newton-Raphson first.
  let rate = 0.1;
  for (let i = 0; i < 100; i += 1) {
    const fx = f(rate);
    const h = 1e-6;
    const derivative = (f(rate + h) - f(rate - h)) / (2 * h);
    if (!Number.isFinite(derivative) || Math.abs(derivative) < 1e-12) break;
    const next = rate - fx / derivative;
    if (!Number.isFinite(next) || next <= -0.9999) break;
    if (Math.abs(next - rate) < 1e-9) return next * 100;
    rate = next;
  }

  // Bisection fallback.
  let low = -0.9999;
  let high = 10;
  let fLow = f(low);
  const fHigh = f(high);
  if (!Number.isFinite(fLow) || !Number.isFinite(fHigh) || fLow * fHigh > 0) {
    return NaN;
  }
  for (let i = 0; i < 300; i += 1) {
    const mid = (low + high) / 2;
    const fMid = f(mid);
    if (Math.abs(fMid) < 1e-7) return mid * 100;
    if (fLow * fMid < 0) {
      high = mid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }
  return ((low + high) / 2) * 100;
}

export function absoluteReturn(invested: number, current: number): number {
  const i = safe(invested);
  if (i <= 0) return 0;
  return ((safe(current) - i) / i) * 100;
}

/* ------------------------------------------------------------------ */
/* Loans & EMI                                                         */
/* ------------------------------------------------------------------ */

export interface AmortizationRow {
  month: number;
  emi: number;
  interest: number;
  principal: number;
  balance: number;
}

export function emi(
  principal: number,
  annualRatePct: number,
  months: number,
): number {
  const p = Math.max(0, safe(principal));
  const n = Math.max(1, Math.round(safe(months)));
  const i = Math.max(0, safe(annualRatePct)) / 100 / 12;
  if (p === 0) return 0;
  if (i <= EPS) return p / n;
  return (p * i * (1 + i) ** n) / ((1 + i) ** n - 1);
}

export function amortizationSchedule(
  principal: number,
  annualRatePct: number,
  months: number,
  extraMonthly = 0,
): { schedule: AmortizationRow[]; totalInterest: number; totalPayment: number } {
  const p = Math.max(0, safe(principal));
  const n = Math.max(1, Math.round(safe(months)));
  const i = Math.max(0, safe(annualRatePct)) / 100 / 12;
  const baseEmi = emi(p, annualRatePct, n);
  const schedule: AmortizationRow[] = [];

  let balance = p;
  let totalInterest = 0;
  let totalPayment = 0;

  for (let month = 1; month <= n && balance > EPS; month += 1) {
    const interest = balance * i;
    let principalPaid = baseEmi + extraMonthly - interest;
    if (principalPaid > balance) principalPaid = balance;
    const payment = principalPaid + interest;
    balance = Math.max(0, balance - principalPaid);
    totalInterest += interest;
    totalPayment += payment;
    schedule.push({
      month,
      emi: payment,
      interest,
      principal: principalPaid,
      balance,
    });
  }

  return { schedule, totalInterest, totalPayment };
}

export function loanSummary(principal: number, annualRatePct: number, months: number) {
  const baseEmi = emi(principal, annualRatePct, months);
  const totalPayment = baseEmi * Math.max(1, Math.round(months));
  return {
    emi: baseEmi,
    totalPayment,
    totalInterest: totalPayment - Math.max(0, safe(principal)),
  };
}

/* ------------------------------------------------------------------ */
/* Deposits: FD & RD                                                   */
/* ------------------------------------------------------------------ */

export function fdMaturity(
  principal: number,
  ratePct: number,
  years: number,
  frequency: CompoundingFrequency = "quarterly",
): { maturity: number; interest: number } {
  const maturity = compoundAmount(principal, ratePct, years, frequency);
  return { maturity, interest: maturity - Math.max(0, safe(principal)) };
}

/** RD maturity with quarterly interest compounding (typical bank convention). */
export function rdMaturity(
  monthly: number,
  ratePct: number,
  months: number,
): { maturity: number; invested: number; interest: number } {
  const r = Math.max(0, safe(ratePct)) / 100;
  const n = Math.max(0, Math.round(safe(months)));
  const quarterlyRate = r / 4;
  let balance = 0;

  for (let m = 1; m <= n; m += 1) {
    balance += Math.max(0, safe(monthly));
    // Credit quarterly interest at months 3, 6, 9, ...
    if (m % 3 === 0) {
      balance *= 1 + quarterlyRate;
    }
  }
  const invested = Math.max(0, safe(monthly)) * n;
  return { maturity: balance, invested, interest: balance - invested };
}

/* ------------------------------------------------------------------ */
/* Bonds                                                               */
/* ------------------------------------------------------------------ */

export function bondPrice(
  faceValue: number,
  couponRatePct: number,
  yearsToMaturity: number,
  ytmPct: number,
  frequency = 2,
): number {
  const face = Math.max(0, safe(faceValue));
  const couponRate = Math.max(0, safe(couponRatePct)) / 100;
  const ytm = Math.max(0, safe(ytmPct)) / 100;
  const years = Math.max(0, safe(yearsToMaturity));
  const f = Math.max(1, Math.round(frequency));
  const periods = Math.max(1, Math.round(years * f));
  const coupon = (face * couponRate) / f;
  const perPeriodYield = ytm / f;
  let price = 0;
  for (let t = 1; t <= periods; t += 1) {
    price += coupon / (1 + perPeriodYield) ** t;
  }
  price += face / (1 + perPeriodYield) ** periods;
  return price;
}

export function bondCurrentYield(annualCoupon: number, price: number): number {
  if (safe(price) <= 0) return 0;
  return (safe(annualCoupon) / safe(price)) * 100;
}

/** Solve yield-to-maturity given a clean price (bisection). */
export function bondYtm(
  faceValue: number,
  couponRatePct: number,
  yearsToMaturity: number,
  price: number,
  frequency = 2,
): number {
  const target = safe(price);
  if (target <= 0) return NaN;
  let low = 0;
  let high = 100;
  const diff = (y: number) =>
    bondPrice(faceValue, couponRatePct, yearsToMaturity, y, frequency) - target;
  if (diff(low) * diff(high) > 0) return NaN;
  for (let i = 0; i < 200; i += 1) {
    const mid = (low + high) / 2;
    const d = diff(mid);
    if (Math.abs(d) < 1e-6) return mid;
    if (diff(low) * d < 0) high = mid;
    else low = mid;
  }
  return (low + high) / 2;
}

/* ------------------------------------------------------------------ */
/* Income & passive income                                             */
/* ------------------------------------------------------------------ */

export function dividendIncome(shares: number, dividendPerShare: number): number {
  return Math.max(0, safe(shares)) * Math.max(0, safe(dividendPerShare));
}

export function dividendYield(dividendPerShare: number, price: number): number {
  if (safe(price) <= 0) return 0;
  return (safe(dividendPerShare) / safe(price)) * 100;
}

/** Capital needed to generate a target monthly income at a given pre-tax yield. */
export function capitalRequiredForIncome(
  monthlyIncome: number,
  annualYieldPct: number,
): number {
  const annualIncome = Math.max(0, safe(monthlyIncome)) * 12;
  const yieldFraction = Math.max(0, safe(annualYieldPct)) / 100;
  if (yieldFraction <= EPS) return Infinity;
  return annualIncome / yieldFraction;
}

/** Monthly income generated by given capital at a yield (pre-tax). */
export function incomeFromCapital(
  capital: number,
  annualYieldPct: number,
): number {
  return (Math.max(0, safe(capital)) * Math.max(0, safe(annualYieldPct))) / 100 / 12;
}

/** Monthly income a corpus can sustain for a fixed period, exhausting it. */
export function sustainableMonthlyWithdrawal(
  corpus: number,
  annualReturnPct: number,
  years: number,
): number {
  const c = Math.max(0, safe(corpus));
  const months = Math.max(1, Math.round(safe(years) * 12));
  const i = Math.max(0, safe(annualReturnPct)) / 100 / 12;
  if (c === 0) return 0;
  if (i <= EPS) return c / months;
  return (c * i) / (1 - (1 + i) ** -months);
}

/** Inflation-adjusted monthly income for a nominal withdrawal (tax ignored). */
export function realMonthlyIncome(
  monthly: number,
  inflationPct: number,
  years: number,
): number {
  return presentValue(monthly, inflationPct, years);
}

/** Capital required for a perpetual inflation-adjusted income (perpetuity). */
export function perpetualInflationAdjustedCapital(
  monthlyIncome: number,
  returnPct: number,
  inflationPct: number,
): number {
  const rr = (1 + safe(returnPct) / 100) / (1 + safe(inflationPct) / 100) - 1;
  const annual = Math.max(0, safe(monthlyIncome)) * 12;
  if (rr <= EPS) return Infinity;
  return annual / rr;
}

/* ------------------------------------------------------------------ */
/* Net worth                                                           */
/* ------------------------------------------------------------------ */

export interface BalanceItem {
  label: string;
  value: number;
}

export function netWorth(assets: BalanceItem[], liabilities: BalanceItem[]) {
  const totalAssets = assets.reduce((sum, a) => sum + safe(a.value), 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + safe(l.value), 0);
  return {
    totalAssets,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

/* ------------------------------------------------------------------ */
/* Retirement, FIRE & goal planning                                    */
/* ------------------------------------------------------------------ */

export function retirementCorpus(
  monthlyExpense: number,
  inflationPct: number,
  yearsToRetirement: number,
  retirementYears: number,
  postRetirementReturnPct: number,
): number {
  const futureMonthly = inflatedValue(
    monthlyExpense,
    inflationPct,
    yearsToRetirement,
  );
  const annualExpense = futureMonthly * 12;
  const realRate =
    (1 + safe(postRetirementReturnPct) / 100) /
      (1 + safe(inflationPct) / 100) -
    1;
  const n = Math.max(1, safe(retirementYears));
  if (Math.abs(realRate) < EPS) return annualExpense * n;
  return (annualExpense * (1 - (1 + realRate) ** -n)) / realRate;
}

export function fireNumber(
  annualExpense: number,
  safeWithdrawalRatePct = 4,
): number {
  const swr = Math.max(0, safe(safeWithdrawalRatePct)) / 100;
  if (swr <= EPS) return Infinity;
  return Math.max(0, safe(annualExpense)) / swr;
}

export function yearsToReachTarget(
  current: number,
  monthlySip: number,
  annualRatePct: number,
  target: number,
): number {
  const c = Math.max(0, safe(current));
  const targetValue = Math.max(0, safe(target));
  if (c >= targetValue) return 0;
  const i = Math.max(0, safe(annualRatePct)) / 100 / 12;
  const sip = Math.max(0, safe(monthlySip));
  if (sip <= 0) return Infinity;
  let balance = c;
  for (let month = 1; month <= 12 * 100; month += 1) {
    balance = (balance + sip) * (1 + i);
    if (balance >= targetValue) return month / 12;
  }
  return Infinity;
}

/** Projected portfolio value given current corpus + monthly SIP. */
export function projectedCorpus(
  current: number,
  monthlySip: number,
  annualRatePct: number,
  years: number,
): { value: number; invested: number; gain: number; series: YearPoint[] } {
  const sip = sipFutureValue(monthlySip, annualRatePct, years, { annuityDue: true });
  const lumpsum = compoundAmount(current, annualRatePct, years, "yearly");
  const series = sip.series.map((p) => ({
    year: p.year,
    invested: current + p.invested,
    value: lumpsum * (sip.value > 0 ? p.value / sip.value : 1),
    interest: 0,
  }));
  // Rebuild an accurate combined series instead of scaling.
  const accurate: YearPoint[] = [];
  const wholeYears = Math.max(0, Math.floor(safe(years)));
  for (let y = 0; y <= wholeYears; y += 1) {
    const ls = compoundAmount(current, annualRatePct, y, "yearly");
    const s = sipFutureValue(monthlySip, annualRatePct, y, { annuityDue: true });
    accurate.push({
      year: y,
      invested: Math.max(0, safe(current)) + s.invested,
      value: ls + s.value,
      interest: ls + s.value - (Math.max(0, safe(current)) + s.invested),
    });
  }
  const value = lumpsum + sip.value;
  const invested = Math.max(0, safe(current)) + sip.invested;
  return { value, invested, gain: value - invested, series: accurate.length ? accurate : series };
}

/* ------------------------------------------------------------------ */
/* Portfolio & fees                                                    */
/* ------------------------------------------------------------------ */

export function portfolioReturn(
  weights: number[],
  returnsPct: number[],
): number {
  const n = Math.min(weights.length, returnsPct.length);
  let totalWeight = 0;
  let weighted = 0;
  for (let i = 0; i < n; i += 1) {
    totalWeight += safe(weights[i]);
    weighted += safe(weights[i]) * safe(returnsPct[i]);
  }
  if (totalWeight <= 0) return 0;
  return weighted / totalWeight;
}

export function weightedAllocation(values: number[]): number[] {
  const total = values.reduce((s, v) => s + Math.max(0, safe(v)), 0);
  if (total <= 0) return values.map(() => 0);
  return values.map((v) => (Math.max(0, safe(v)) / total) * 100);
}

export function feeImpact(
  principal: number,
  grossReturnPct: number,
  years: number,
  totalFeePct: number,
): { grossValue: number; netValue: number; feeDrag: number; netReturnPct: number } {
  const gross = compoundAmount(principal, grossReturnPct, years, "yearly");
  const net = compoundAmount(
    principal,
    Math.max(0, safe(grossReturnPct) - Math.max(0, safe(totalFeePct))),
    years,
    "yearly",
  );
  return {
    grossValue: gross,
    netValue: net,
    feeDrag: gross - net,
    netReturnPct: Math.max(0, safe(grossReturnPct) - Math.max(0, safe(totalFeePct))),
  };
}

export function annualizedVolatility(monthlyReturns: number[]): number {
  const clean = monthlyReturns.map((r) => safe(r) / 100).filter((r) => r !== -1);
  if (clean.length < 2) return 0;
  const mean = clean.reduce((s, r) => s + r, 0) / clean.length;
  const variance =
    clean.reduce((s, r) => s + (r - mean) ** 2, 0) / (clean.length - 1);
  return Math.sqrt(variance) * Math.sqrt(12) * 100;
}

export function maxDrawdown(values: number[]): number {
  let peak = -Infinity;
  let maxDd = 0;
  for (const v of values) {
    if (!Number.isFinite(v)) continue;
    if (v > peak) peak = v;
    if (peak > 0) {
      const dd = (v - peak) / peak;
      if (dd < maxDd) maxDd = dd;
    }
  }
  return Math.abs(maxDd) * 100;
}

export function sharpeRatio(
  annualReturnPct: number,
  riskFreePct: number,
  volatilityPct: number,
): number {
  if (safe(volatilityPct) <= EPS) return 0;
  return (safe(annualReturnPct) - safe(riskFreePct)) / safe(volatilityPct);
}

/* ------------------------------------------------------------------ */
/* DCF valuation                                                       */
/* ------------------------------------------------------------------ */

export interface DcfInput {
  baseFreeCashFlow: number;
  growthRatePct: number;
  years: number;
  discountRatePct: number;
  terminalGrowthPct: number;
  netDebt: number;
  sharesOutstanding: number;
}

export interface DcfResult {
  presentValueOfFcf: number;
  terminalValue: number;
  presentValueOfTerminal: number;
  enterpriseValue: number;
  equityValue: number;
  intrinsicValuePerShare: number;
  yearly: Array<{ year: number; fcf: number; presentValue: number }>;
}

export function dcf(input: DcfInput): DcfResult {
  const base = safe(input.baseFreeCashFlow);
  const g = safe(input.growthRatePct) / 100;
  const discount = safe(input.discountRatePct) / 100;
  const tg = safe(input.terminalGrowthPct) / 100;
  const years = Math.max(1, Math.round(safe(input.years)));

  const yearly: Array<{ year: number; fcf: number; presentValue: number }> = [];
  let pvFcf = 0;
  let lastFcf = base;
  for (let y = 1; y <= years; y += 1) {
    const fcf = base * (1 + g) ** y;
    const pv = fcf / (1 + discount) ** y;
    pvFcf += pv;
    lastFcf = fcf;
    yearly.push({ year: y, fcf, presentValue: pv });
  }
  const terminalValue =
    discount > tg ? (lastFcf * (1 + tg)) / (discount - tg) : NaN;
  const pvTerminal = Number.isFinite(terminalValue)
    ? terminalValue / (1 + discount) ** years
    : NaN;
  const enterpriseValue = pvFcf + (Number.isFinite(pvTerminal) ? pvTerminal : 0);
  const equityValue = enterpriseValue - safe(input.netDebt);
  const intrinsicValuePerShare =
    safe(input.sharesOutstanding) > 0 ? equityValue / safe(input.sharesOutstanding) : NaN;

  return {
    presentValueOfFcf: pvFcf,
    terminalValue,
    presentValueOfTerminal: pvTerminal,
    enterpriseValue,
    equityValue,
    intrinsicValuePerShare,
    yearly,
  };
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export function opportunityCost(
  amount: number,
  alternativeReturnPct: number,
  years: number,
): { forgoneGrowth: number; futureValue: number } {
  const fv = futureValue(amount, alternativeReturnPct, years);
  return { forgoneGrowth: fv - Math.max(0, safe(amount)), futureValue: fv };
}

export function savingsRate(
  monthlyIncome: number,
  monthlyExpenses: number,
): number {
  if (safe(monthlyIncome) <= 0) return 0;
  return ((safe(monthlyIncome) - safe(monthlyExpenses)) / safe(monthlyIncome)) * 100;
}

export function monthsOfEmergencyFund(
  liquidSavings: number,
  monthlyExpenses: number,
): number {
  if (safe(monthlyExpenses) <= 0) return Infinity;
  return safe(liquidSavings) / safe(monthlyExpenses);
}

export function requiredEmergencyFund(
  monthlyExpenses: number,
  months: number,
): number {
  return Math.max(0, safe(monthlyExpenses)) * Math.max(0, safe(months));
}

export function ruleOf72(ratePct: number): number {
  if (safe(ratePct) <= 0) return Infinity;
  return 72 / safe(ratePct);
}

/** Simple illustrative equity/debt split by age (educational only). */
export function illustrativeAllocation(age: number) {
  const equity = Math.max(20, Math.min(90, 100 - Math.max(0, safe(age))));
  return { equity, debt: 100 - equity };
}
