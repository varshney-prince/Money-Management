import type { Lesson } from "@/types/content";

interface Topic {
  title: string;
  subtitle: string;
}

const phase2: Topic[] = [
  { title: "Savings Accounts", subtitle: "Safety aur liquidity ka base" },
  { title: "Fixed Deposits & Recurring Deposits", subtitle: "Guaranteed returns, limited upside" },
  { title: "PPF, EPF, VPF & NPS", subtitle: "Retirement-focussed government schemes" },
  { title: "Post Office Savings Schemes", subtitle: "Government-backed small savings" },
  { title: "Government Bonds & T-Bills", subtitle: "Sovereign debt basics" },
  { title: "Corporate Bonds", subtitle: "Higher yield, credit risk" },
  { title: "Debt Mutual Funds", subtitle: "Diversified fixed income" },
  { title: "Equity Mutual Funds", subtitle: "Professional equity investing" },
  { title: "Hybrid Mutual Funds", subtitle: "Equity + debt mix" },
  { title: "Index Funds", subtitle: "Low-cost market tracking" },
  { title: "ETFs", subtitle: "Exchange-traded diversification" },
  { title: "Direct vs Regular Plans", subtitle: "Commission ka farq" },
  { title: "Growth vs IDCW", subtitle: "Reinvest ya payout" },
  { title: "Equity Shares", subtitle: "Business ownership" },
  { title: "Gold & Silver", subtitle: "Store of value aur hedge" },
  { title: "Real Estate", subtitle: "Leveraged, illiquid asset" },
  { title: "REITs & InvITs", subtitle: "Property income without buying property" },
  { title: "P2P Lending", subtitle: "High risk, high touch" },
  { title: "Alternative Investments", subtitle: "Beyond mainstream assets" },
  { title: "Investment-Linked Insurance", subtitle: "Insurance + investment ka mix" },
  { title: "Cryptocurrency", subtitle: "Extreme volatility aur risk" },
];

const phase3: Topic[] = [
  { title: "How Stock Markets Work", subtitle: "NSE, BSE aur participants" },
  { title: "SEBI & Market Regulation", subtitle: "Investor protection" },
  { title: "Demat & Trading Accounts", subtitle: "Account structure" },
  { title: "Nifty & Sensex", subtitle: "Market benchmarks" },
  { title: "Market Cap & IPO", subtitle: "Company size aur listing" },
  { title: "Reading Financial Statements", subtitle: "P&L, balance sheet, cash flow" },
  { title: "Key Ratios: EPS, P/E, P/B, PEG", subtitle: "Valuation basics" },
  { title: "ROE, ROCE & Margins", subtitle: "Profitability analysis" },
  { title: "Debt & Free Cash Flow", subtitle: "Balance sheet strength" },
  { title: "Economic Moats", subtitle: "Competitive advantage" },
  { title: "Management & Governance", subtitle: "Quality checks" },
  { title: "Fundamental Analysis", subtitle: "Business-first investing" },
  { title: "Technical Analysis Basics", subtitle: "Price & volume" },
  { title: "Candlesticks, Support & Resistance", subtitle: "Chart reading" },
  { title: "Valuation & Intrinsic Value", subtitle: "Overvalued vs undervalued" },
  { title: "Scams & Common Traps", subtitle: "Stay safe" },
];

const phase4: Topic[] = [
  { title: "Interest Income", subtitle: "Deposits aur bonds" },
  { title: "Dividend Investing", subtitle: "Regular cash flows" },
  { title: "Bond Coupon Income", subtitle: "Fixed income streams" },
  { title: "REIT & InvIT Distributions", subtitle: "Property cash flow" },
  { title: "Rental Income", subtitle: "Real estate cash flow" },
  { title: "Systematic Withdrawal Plans", subtitle: "Periodic income" },
  { title: "Business Ownership & Profit Sharing", subtitle: "Equity cash flow" },
  { title: "Royalties & Digital Assets", subtitle: "Alternative income" },
  { title: "Micro-SaaS & Subscriptions", subtitle: "Recurring revenue" },
  { title: "Arbitrage", subtitle: "Low-risk spreads" },
  { title: "Trading & Its Risks", subtitle: "Reality check" },
  { title: "Sustainable Withdrawal Rates", subtitle: "Capital preservation" },
];

const phase5: Topic[] = [
  { title: "Micro & Macroeconomics", subtitle: "Economy ka framework" },
  { title: "GDP & Economic Cycles", subtitle: "Expansion aur recession" },
  { title: "Inflation, Deflation & Interest Rates", subtitle: "Macro ke drivers" },
  { title: "RBI Monetary Policy", subtitle: "Repo rate aur liquidity" },
  { title: "Fiscal Policy & Government Debt", subtitle: "Government ki role" },
  { title: "Currency & Dollar Index", subtitle: "Exchange rates" },
  { title: "Commodity Cycles", subtitle: "Oil, gold, silver" },
  { title: "FII & DII Flows", subtitle: "Market participants" },
  { title: "DCF & Intrinsic Value", subtitle: "Valuation deep dive" },
  { title: "Margin of Safety", subtitle: "Value investing core" },
  { title: "Diversification & Correlation", subtitle: "Portfolio construction" },
  { title: "Volatility, Beta & Alpha", subtitle: "Risk metrics" },
  { title: "Sharpe Ratio & Drawdown", subtitle: "Performance quality" },
  { title: "Behavioural Finance", subtitle: "Psychology of money" },
  { title: "Futures & Options", subtitle: "Derivatives awareness" },
];

const phase6: Topic[] = [
  { title: "Strategic Asset Allocation", subtitle: "Portfolio ka blueprint" },
  { title: "Portfolio Construction", subtitle: "From plan to products" },
  { title: "Rebalancing", subtitle: "Discipline over prediction" },
  { title: "Tax-Efficient Investing", subtitle: "Keep more of returns" },
  { title: "Retirement Planning", subtitle: "Corpus ki maths" },
  { title: "FIRE Movement", subtitle: "Financial independence" },
  { title: "Insurance Planning", subtitle: "Protect the plan" },
  { title: "Risk Management", subtitle: "Downside control" },
  { title: "Estate Planning Basics", subtitle: "Wealth transfer" },
  { title: "Multiple Income Streams", subtitle: "Resilience" },
  { title: "Investment Policy Statement", subtitle: "Rules that keep you sane" },
  { title: "Generational Wealth", subtitle: "Long-term thinking" },
];

function buildOutline(
  phaseId: Lesson["phaseId"],
  topics: Topic[],
  startOrder: number,
): Lesson[] {
  return topics.map((topic, index) => ({
    id: `${phaseId}-${slugify(topic.title)}`,
    phaseId,
    order: startOrder + index,
    title: topic.title,
    subtitle: topic.subtitle,
    durationMin: 15,
    level: "beginner",
    tags: [phaseId],
    objectives: [
      "Is topic ke core concepts samjhein",
      "Real-life Indian examples samjhein",
      "Common mistakes se bachein",
    ],
    definition:
      "Is lesson ka structured content abhi author kiya ja raha hai. Deep Hinglish explanation, examples, interactive visuals, quiz aur calculator jald aa rahe hain.",
    sections: [
      {
        type: "callout",
        variant: "info",
        title: "Lesson in progress",
        text: "Ye lesson curriculum ka hissa hai. Full content (detailed Hinglish explanation, Indian examples, interactive visual, calculator, quiz aur assignment) is phase ke authoring pass mein publish hoga.",
      },
    ],
    whyItMatters:
      "Ye topic complete wealth-building curriculum ka part hai aur aage ke lessons ki neev banata hai.",
    indianExamples: [],
    formulas: [],
    steps: [],
    misconceptions: [],
    practical: "Lesson publish hone par practical exercise yahan milega.",
    takeaways: [],
    quiz: [],
    assignment: "",
    references: [],
    status: "outline",
  }));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const phase2Outline = buildOutline("phase-2", phase2, 1);
export const phase3Outline = buildOutline("phase-3", phase3, 1);
export const phase4Outline = buildOutline("phase-4", phase4, 1);
export const phase5Outline = buildOutline("phase-5", phase5, 1);
export const phase6Outline = buildOutline("phase-6", phase6, 1);
