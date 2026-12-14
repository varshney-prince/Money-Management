export interface SimulatorInput {
  initial: number;
  monthly: number;
  years: number;
  equityPct: number;
  debtPct: number;
  goldPct: number;
  stepUpPct: number;
}

export type ScenarioKey = "bear" | "base" | "bull";

export interface Scenario {
  key: ScenarioKey;
  label: string;
  colorKey: number;
  annualReturn: number;
  finalValue: number;
}

export interface SimulationResult {
  rows: Array<Record<string, number>>;
  scenarios: Scenario[];
  invested: number;
  baseGain: number;
  baseMultiple: number;
  blendedReturn: number;
}

const EXPECTED = { equity: 12, debt: 7, gold: 8 };
const ADJUSTMENT: Record<ScenarioKey, number> = { bear: -5, base: 0, bull: 4 };

export function simulatePortfolio(input: SimulatorInput): SimulationResult {
  const {
    initial,
    monthly,
    years,
    equityPct,
    debtPct,
    goldPct,
    stepUpPct,
  } = input;

  const total = equityPct + debtPct + goldPct;
  const weights =
    total > 0
      ? { equity: equityPct / total, debt: debtPct / total, gold: goldPct / total }
      : { equity: 1, debt: 0, gold: 0 };

  const blendedReturn =
    weights.equity * EXPECTED.equity +
    weights.debt * EXPECTED.debt +
    weights.gold * EXPECTED.gold;

  const wholeYears = Math.max(0, Math.round(years));

  const scenarios: Scenario[] = (["bear", "base", "bull"] as ScenarioKey[]).map(
    (key) => ({
      key,
      label: key === "bear" ? "Bear" : key === "bull" ? "Bull" : "Base",
      colorKey: key === "bear" ? 3 : key === "bull" ? 0 : 1,
      annualReturn: blendedReturn + ADJUSTMENT[key],
      finalValue: 0,
    }),
  );

  const balances = { bear: initial, base: initial, bull: initial };
  let invested = initial;
  let currentContribution = monthly;

  const rows: Array<Record<string, number>> = [
    { year: 0, invested, bear: initial, base: initial, bull: initial },
  ];

  for (let year = 1; year <= wholeYears; year += 1) {
    if (year > 1) currentContribution *= 1 + Math.max(0, stepUpPct) / 100;
    for (let m = 0; m < 12; m += 1) {
      for (const s of scenarios) {
        const monthlyRate = s.annualReturn / 100 / 12;
        balances[s.key] = balances[s.key] * (1 + monthlyRate) + currentContribution;
      }
      invested += currentContribution;
    }
    rows.push({
      year,
      invested,
      bear: Math.round(balances.bear),
      base: Math.round(balances.base),
      bull: Math.round(balances.bull),
    });
  }

  for (const s of scenarios) s.finalValue = balances[s.key];

  const base = scenarios.find((s) => s.key === "base")!;

  return {
    rows,
    scenarios,
    invested,
    baseGain: base.finalValue - invested,
    baseMultiple: invested > 0 ? base.finalValue / invested : 0,
    blendedReturn,
  };
}
