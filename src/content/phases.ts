import type { Phase } from "@/types/content";

export const phases: Phase[] = [
  {
    id: "phase-1",
    number: 1,
    title: "Financial Literacy",
    subtitle: "Money ki ABC",
    description:
      "Paisa kaise kaam karta hai — income, expenses, assets, liabilities, interest, inflation aur financial goals ki strong foundation.",
    weeks: "Weeks 1–4",
    accent: "emerald",
  },
  {
    id: "phase-2",
    number: 2,
    title: "Investment Instruments",
    subtitle: "Kahan invest karein",
    description:
      "FD se lekar mutual funds, bonds, gold, real estate, REITs — har instrument ka return, risk, liquidity aur taxation.",
    weeks: "Weeks 5–8",
    accent: "sky",
  },
  {
    id: "phase-3",
    number: 3,
    title: "Stock Market Mastery",
    subtitle: "Business ko kaise samjhein",
    description:
      "Stock markets, financial statements, ratios, valuation aur company analysis — fundamentals se technicals tak.",
    weeks: "Weeks 9–12",
    accent: "violet",
  },
  {
    id: "phase-4",
    number: 4,
    title: "Earning From Money",
    subtitle: "Capital se income",
    description:
      "Dividends, interest, rent, REIT distributions aur systematic withdrawals — paise se paisa banana.",
    weeks: "Weeks 13–16",
    accent: "amber",
  },
  {
    id: "phase-5",
    number: 5,
    title: "Advanced Investing & Economics",
    subtitle: "Macro aur risk",
    description:
      "Inflation, interest rates, RBI policy, economic cycles, valuation, risk metrics aur behavioural finance.",
    weeks: "Weeks 17–20",
    accent: "rose",
  },
  {
    id: "phase-6",
    number: 6,
    title: "Wealth Management & FIRE",
    subtitle: "Wealth build aur preserve",
    description:
      "Asset allocation, rebalancing, tax-efficient investing, retirement, insurance aur generational wealth.",
    weeks: "Weeks 21–24",
    accent: "teal",
  },
];

export function getPhase(id: string): Phase | undefined {
  return phases.find((p) => p.id === id);
}
