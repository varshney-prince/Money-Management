export type PhaseId = "phase-1" | "phase-2" | "phase-3" | "phase-4" | "phase-5" | "phase-6";

export type Difficulty = "easy" | "medium" | "hard";

export type VisualKey =
  | "compound-vs-simple"
  | "inflation-erosion"
  | "asset-liability-flow"
  | "income-types"
  | "risk-reward"
  | "amortization"
  | "mutual-fund-pool"
  | "bond-cashflow"
  | "market-matching"
  | "reit-income"
  | "diversification"
  | "economic-cycle"
  | "fire-journey"
  | "credit-card-debt"
  | "rbi-rates"
  | "dividend-distribution"
  | "stock-crash-recovery";

export type SimulatorRef =
  | { kind: "calculator"; slug: string; title?: string }
  | { kind: "internal"; slug: string; title?: string }
  | { kind: "visual"; visual: VisualKey; title?: string };

export type LessonBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | {
      type: "callout";
      variant: "info" | "warning" | "success" | "danger" | "tip";
      title?: string;
      text: string;
    }
  | { type: "formula"; label: string; expression: string; note?: string }
  | { type: "example"; title: string; lines: string[]; takeaway?: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "steps"; items: { title: string; detail: string }[] }
  | { type: "term"; term: string; meaning: string }
  | {
      type: "visual";
      visual: VisualKey;
      caption?: string;
    };

export interface Reference {
  title: string;
  source: string;
  url?: string;
  note?: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestionBase {
  id: string;
  difficulty: Difficulty;
  topic: string;
  question: string;
  explanation: string;
}

export type QuizQuestion =
  | (QuizQuestionBase & {
      type: "mcq";
      options: QuizOption[];
      correctOptionId: string;
    })
  | (QuizQuestionBase & {
      type: "scenario";
      options: QuizOption[];
      correctOptionId: string;
    })
  | (QuizQuestionBase & {
      type: "truefalse";
      answer: boolean;
    })
  | (QuizQuestionBase & {
      type: "numeric";
      answer: number;
      tolerance?: number;
      unit?: string;
    })
  | (QuizQuestionBase & {
      type: "match";
      pairs: { left: string; right: string }[];
    });

export interface Lesson {
  id: string;
  phaseId: PhaseId;
  order: number;
  title: string;
  subtitle: string;
  durationMin: number;
  level: "beginner" | "intermediate" | "advanced";
  tags: string[];
  objectives: string[];
  definition: string;
  sections: LessonBlock[];
  whyItMatters: string;
  indianExamples: { title: string; text: string }[];
  formulas: { label: string; expression: string; note?: string }[];
  steps: { title: string; detail: string }[];
  simulator?: SimulatorRef;
  misconceptions: { myth: string; truth: string }[];
  prosCons?: { pros: string[]; cons: string[]; risks: string[] };
  practical: string;
  takeaways: string[];
  quiz: QuizQuestion[];
  assignment: string;
  references: Reference[];
  status: "authored" | "outline";
}

export interface Phase {
  id: PhaseId;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  weeks: string;
  accent: string;
}

/* --------------------------- Calculators --------------------------- */

export type FieldKind = "currency" | "percent" | "number" | "months" | "years" | "date";

export interface CalculatorField {
  id: string;
  label: string;
  kind: FieldKind;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  help?: string;
  unit?: string;
}

export type MetricFormat = "inr" | "inr-compact" | "percent" | "number" | "years" | "ratio";

export interface CalcMetric {
  label: string;
  value: number;
  format: MetricFormat;
  hint?: string;
  tone?: "default" | "positive" | "negative" | "warning";
}

export interface CalcTable {
  title: string;
  columns: { key: string; label: string; format: MetricFormat }[];
  rows: Record<string, number | string>[];
}

export interface CalcSeries {
  caption?: string;
  xKey: string;
  data: Array<Record<string, number | string>>;
  series: { dataKey: string; label: string; colorKey?: number }[];
  type?: "line" | "area" | "bar";
}

export interface CalculatorResult {
  headline: CalcMetric;
  metrics: CalcMetric[];
  series?: CalcSeries;
  table?: CalcTable;
  notes?: string[];
}

export interface CalculatorDef {
  id: string;
  slug: string;
  title: string;
  category: "Basics" | "Investing" | "Loans" | "Income" | "Retirement" | "Analysis";
  description: string;
  icon: string;
  fields: CalculatorField[];
  compute: (input: Record<string, number>) => CalculatorResult;
  formulaNotes: { label: string; expression: string; note?: string }[];
  assumptions: string[];
  limitations: string[];
  relatedLesson?: string;
}

/* --------------------------- Instruments --------------------------- */

export type ReturnType = "fixed" | "historical" | "hypothetical";
export type RiskLevel = "very-low" | "low" | "moderate" | "high" | "very-high";

export interface Instrument {
  id: string;
  name: string;
  category: string;
  returnSource: string;
  expectedReturnText: string;
  returnType: ReturnType;
  risk: RiskLevel;
  liquidity: string;
  lockIn: string;
  minInvestment: string;
  taxation: string;
  cashFlowPotential: string;
  capitalProtection: string;
  inflationProtection: string;
  complexity: "low" | "medium" | "high";
  horizon: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  worstCase: string;
}
