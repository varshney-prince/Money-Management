import { describe, expect, it } from "vitest";
import {
  amortizationSchedule,
  cagr,
  capitalRequiredForIncome,
  compoundAmount,
  compoundInterest,
  dividendYield,
  emi,
  fdMaturity,
  fireNumber,
  inflatedValue,
  irr,
  maxDrawdown,
  monthsOfEmergencyFund,
  netWorth,
  npv,
  projectedCorpus,
  purchasingPower,
  realReturn,
  requiredEmergencyFund,
  requiredSipForGoal,
  ruleOf72,
  savingsRate,
  sharpeRatio,
  simpleInterest,
  simulatePortfolio,
  sipFutureValue,
  xirr,
  yearsToReachTarget,
} from "@/lib/finance";

describe("simple & compound interest", () => {
  it("computes simple interest", () => {
    const result = simpleInterest(100_000, 10, 2);
    expect(result.interest).toBeCloseTo(20_000, 6);
    expect(result.total).toBeCloseTo(120_000, 6);
  });

  it("computes yearly compound amount", () => {
    expect(compoundAmount(100_000, 10, 2)).toBeCloseTo(121_000, 6);
    expect(compoundInterest(100_000, 10, 2).interest).toBeCloseTo(21_000, 6);
  });

  it("quarterly compounding beats yearly", () => {
    const quarterly = compoundAmount(100_000, 10, 1, "quarterly");
    const yearly = compoundAmount(100_000, 10, 1, "yearly");
    expect(quarterly).toBeGreaterThan(yearly);
    expect(quarterly).toBeCloseTo(110_381.29, 1);
  });

  it("computes CAGR", () => {
    expect(cagr(100_000, 121_000, 2)).toBeCloseTo(10, 6);
  });
});

describe("SIP and goals", () => {
  it("grows SIP corpus beyond invested amount", () => {
    const result = sipFutureValue(10_000, 12, 10);
    expect(result.invested).toBeCloseTo(1_200_000, 6);
    expect(result.value).toBeGreaterThan(result.invested);
    expect(result.gain).toBeCloseTo(result.value - result.invested, 6);
  });

  it("required SIP inverse matches target", () => {
    const target = 5_000_000;
    const sip = requiredSipForGoal(target, 12, 10);
    const projected = sipFutureValue(sip, 12, 10).value;
    expect(projected).toBeCloseTo(target, 0);
  });

  it("projects a combined corpus", () => {
    const result = projectedCorpus(100_000, 10_000, 10, 10);
    expect(result.value).toBeGreaterThan(result.invested);
    expect(result.series.at(-1)?.value).toBeCloseTo(result.value, 0);
  });

  it("estimates years to reach a target", () => {
    const years = yearsToReachTarget(0, 10_000, 12, 1_000_000);
    expect(years).toBeGreaterThan(5);
    expect(years).toBeLessThan(7);
  });
});

describe("loans", () => {
  it("computes EMI", () => {
    expect(emi(1_000_000, 12, 12)).toBeCloseTo(88_848.79, 1);
  });

  it("amortizes to zero balance", () => {
    const { schedule } = amortizationSchedule(100_000, 12, 12);
    expect(schedule).toHaveLength(12);
    expect(schedule.at(-1)?.balance).toBeCloseTo(0, 4);
  });
});

describe("discounting & returns", () => {
  it("computes NPV that zeros out at IRR", () => {
    expect(npv(10, [-1000, 1100])).toBeCloseTo(0, 6);
    expect(irr([-1000, 1100])).toBeCloseTo(10, 4);
  });

  it("computes XIRR for a one-year flow", () => {
    const rate = xirr([
      { date: "2023-01-01", amount: -1000 },
      { date: "2024-01-01", amount: 1100 },
    ]);
    expect(rate).toBeCloseTo(10, 1);
  });

  it("computes real return", () => {
    expect(realReturn(12, 6)).toBeCloseTo(5.66, 1);
  });
});

describe("inflation", () => {
  it("inflates and discounts consistently", () => {
    const future = inflatedValue(100_000, 6, 10);
    const power = purchasingPower(100_000, 6, 10);
    expect(future).toBeCloseTo(179_084.77, 0);
    expect(power).toBeCloseTo(55_839.48, 0);
    expect(future * power).toBeCloseTo(100_000 * 100_000, -2);
  });
});

describe("income & safety", () => {
  it("computes dividend yield", () => {
    expect(dividendYield(5, 100)).toBeCloseTo(5, 6);
  });

  it("computes capital required for income", () => {
    expect(capitalRequiredForIncome(50_000, 8)).toBeCloseTo(7_500_000, 4);
  });

  it("counts emergency fund months", () => {
    expect(monthsOfEmergencyFund(300_000, 50_000)).toBeCloseTo(6, 6);
    expect(requiredEmergencyFund(50_000, 6)).toBeCloseTo(300_000, 6);
  });

  it("computes savings rate", () => {
    expect(savingsRate(100_000, 70_000)).toBeCloseTo(30, 6);
  });
});

describe("risk & retirement", () => {
  it("computes max drawdown", () => {
    expect(maxDrawdown([100, 120, 90, 110])).toBeCloseTo(25, 6);
  });

  it("computes Sharpe ratio", () => {
    expect(sharpeRatio(15, 7, 10)).toBeCloseTo(0.8, 6);
  });

  it("computes rule of 72", () => {
    expect(ruleOf72(8)).toBeCloseTo(9, 6);
    expect(ruleOf72(0)).toBe(Infinity);
  });

  it("computes FIRE number", () => {
    expect(fireNumber(1_200_000, 4)).toBeCloseTo(30_000_000, 6);
  });

  it("computes net worth", () => {
    const result = netWorth(
      [{ label: "cash", value: 500_000 }, { label: "equity", value: 200_000 }],
      [{ label: "loan", value: 100_000 }],
    );
    expect(result.totalAssets).toBe(700_000);
    expect(result.netWorth).toBe(600_000);
  });
});

describe("fixed deposits", () => {
  it("computes FD maturity with quarterly compounding", () => {
    const result = fdMaturity(100_000, 7, 1, "quarterly");
    expect(result.maturity).toBeCloseTo(107_185.9, 1);
    expect(result.interest).toBeCloseTo(7_185.9, 1);
  });
});

describe("portfolio simulator", () => {
  it("orders bear, base and bull scenarios", () => {
    const result = simulatePortfolio({
      initial: 100_000,
      monthly: 10_000,
      years: 10,
      equityPct: 60,
      debtPct: 30,
      goldPct: 10,
      stepUpPct: 0,
    });
    const [bear, base, bull] = result.scenarios;
    expect(result.rows).toHaveLength(11);
    expect(bear.finalValue).toBeLessThan(base.finalValue);
    expect(base.finalValue).toBeLessThan(bull.finalValue);
    expect(base.finalValue).toBeGreaterThan(result.invested);
  });
});
