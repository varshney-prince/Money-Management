export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export const glossary: GlossaryTerm[] = [
  { term: "Asset", definition: "Aisi cheez jiske aap owner ho aur jo value rakhti hai; cash-flow view mein jo paisa andar laati hai.", category: "Basics" },
  { term: "Liability", definition: "Jo aapko dena hai, ya jo paisa bahar le jaata hai (loan, credit card, EMI).", category: "Basics" },
  { term: "Net Worth", definition: "Total assets minus total liabilities. Aapki real financial position.", category: "Basics" },
  { term: "Principal", definition: "Original invested ya borrowed amount, jis par interest calculate hota hai.", category: "Basics" },
  { term: "Interest", definition: "Paisa use karne ka cost (loan par) ya reward (deposit par), usually percentage mein.", category: "Basics" },
  { term: "Compound Interest", definition: "Interest par interest — earned interest principal mein add hota hai aur phir us par bhi interest milta hai.", category: "Basics" },
  { term: "Inflation", definition: "Prices ka general rise, jisse purchasing power ghatti hai.", category: "Economics" },
  { term: "Purchasing Power", definition: "Ek rupee se kitni cheezein khareed sakte hain — inflation se ghatti hai.", category: "Economics" },
  { term: "Nominal Return", definition: "Gross return before inflation and tax.", category: "Returns" },
  { term: "Real Return", definition: "Inflation-adjusted return: (1+nominal)/(1+inflation) − 1.", category: "Returns" },
  { term: "CAGR", definition: "Compound Annual Growth Rate — lumpsum investment ka smoothed annual growth.", category: "Returns" },
  { term: "XIRR", definition: "Money-weighted annualized return for irregular dated cash flows (jaise SIP).", category: "Returns" },
  { term: "ROI", definition: "Return on Investment — profit ÷ cost × 100.", category: "Returns" },
  { term: "SIP", definition: "Systematic Investment Plan — fixed amount regular intervals par invest karna.", category: "Investing" },
  { term: "Lumpsum", definition: "Ek saath bada amount invest karna.", category: "Investing" },
  { term: "Mutual Fund", definition: "Pooled investment vehicle jahan bahut investors ka paisa professional manager invest karta hai.", category: "Investing" },
  { term: "NAV", definition: "Net Asset Value — mutual fund unit ki per-unit value.", category: "Investing" },
  { term: "Expense Ratio", definition: "Annual fee jo mutual fund/ETF apne assets ka percentage ke roop mein leta hai.", category: "Investing" },
  { term: "Index Fund", definition: "Fund jo kisi market index (jaise Nifty 50) ko replicate karta hai, low cost par.", category: "Investing" },
  { term: "ETF", definition: "Exchange Traded Fund — index fund jaisa par exchange par share ki tarah trade hota hai.", category: "Investing" },
  { term: "Dividend", definition: "Company ke profit ka hissa jo shareholders ko distribute hota hai.", category: "Stocks" },
  { term: "Market Cap", definition: "Company ka market value = share price × shares outstanding.", category: "Stocks" },
  { term: "P/E Ratio", definition: "Price-to-Earnings ratio = share price ÷ EPS. Valuation ka common measure.", category: "Stocks" },
  { term: "EPS", definition: "Earnings Per Share = company profit ÷ shares outstanding.", category: "Stocks" },
  { term: "ROE", definition: "Return on Equity = net profit ÷ shareholders' equity.", category: "Stocks" },
  { term: "ROCE", definition: "Return on Capital Employed — profit relative to total capital used.", category: "Stocks" },
  { term: "Free Cash Flow", definition: "Operating cash flow minus capital expenditure — business ke paas available cash.", category: "Stocks" },
  { term: "Economic Moat", definition: "Competitive advantage jo company ko long-term profits protect karne deta hai.", category: "Stocks" },
  { term: "Bond", definition: "Debt instrument jisme issuer coupon (interest) aur principal repay karta hai.", category: "Debt" },
  { term: "YTM", definition: "Yield to Maturity — bond par expected annual return agar maturity tak hold kiya jaye.", category: "Debt" },
  { term: "REIT", definition: "Real Estate Investment Trust — property se rental income distribute karta hai, exchange par trade hota hai.", category: "Property" },
  { term: "InvIT", definition: "Infrastructure Investment Trust — infrastructure assets se cash flow distribute karta hai.", category: "Property" },
  { term: "Asset Allocation", definition: "Portfolio ko different asset classes (equity, debt, gold) mein divide karna.", category: "Portfolio" },
  { term: "Diversification", definition: "Risk kam karne ke liye investments ko alag-alag assets mein phailana.", category: "Portfolio" },
  { term: "Rebalancing", definition: "Target allocation maintain karne ke liye portfolio ko periodically adjust karna.", category: "Portfolio" },
  { term: "Volatility", definition: "Returns ke up-down ki degree; risk ka common measure.", category: "Risk" },
  { term: "Beta", definition: "Market ke against asset ki sensitivity.", category: "Risk" },
  { term: "Alpha", definition: "Benchmark ke against excess return.", category: "Risk" },
  { term: "Sharpe Ratio", definition: "Risk-adjusted return = (return − risk-free) ÷ volatility.", category: "Risk" },
  { term: "Max Drawdown", definition: "Peak se biggest fall — downside risk ka measure.", category: "Risk" },
  { term: "SWP", definition: "Systematic Withdrawal Plan — regular intervals par corpus se paisa nikalna.", category: "Income" },
  { term: "SWR", definition: "Safe Withdrawal Rate — retirement mein sustainable annual withdrawal percentage.", category: "Retirement" },
  { term: "FIRE", definition: "Financial Independence, Retire Early — expenses cover karne layak corpus build karna.", category: "Retirement" },
  { term: "Opportunity Cost", definition: "Best alternative ka forgone benefit jo aapne ek choice ke karan chhoda.", category: "Basics" },
  { term: "Liquidity", definition: "Asset ko jaldi, fair price par cash mein badalne ki ability.", category: "Basics" },
  { term: "Emergency Fund", definition: "3–12 months ke expenses ka liquid buffer unexpected events ke liye.", category: "Basics" },
  { term: "Leverage", definition: "Borrowed money se investment badhana — returns aur losses dono amplify hote hain.", category: "Risk" },
  { term: "DCF", definition: "Discounted Cash Flow — future cash flows ko discount karke valuation.", category: "Valuation" },
  { term: "Margin of Safety", definition: "Intrinsic value se kaafi kam price par kharidna — errors ke against buffer.", category: "Valuation" },
  { term: "TDS", definition: "Tax Deducted at Source — payer dwara tax pehle hi deduct karna.", category: "Tax" },
  { term: "Capital Gains", definition: "Asset bechne par hua profit; holding period ke hisaab se short/long-term.", category: "Tax" },
];

export interface FormulaEntry {
  name: string;
  expression: string;
  explanation: string;
  category: string;
}

export const formulas: FormulaEntry[] = [
  { name: "Simple Interest", expression: "SI = (P × R × T) ÷ 100", explanation: "Interest sirf principal par.", category: "Basics" },
  { name: "Compound Amount", expression: "A = P(1 + r/n)^(n×t)", explanation: "Interest par interest ke saath future value.", category: "Basics" },
  { name: "Rule of 72", expression: "Doubling years ≈ 72 ÷ Rate%", explanation: "Mental math approximation for doubling time.", category: "Basics" },
  { name: "Future Value", expression: "FV = PV(1 + r)^t", explanation: "Aaj ke paise ka future value.", category: "TVM" },
  { name: "Present Value", expression: "PV = FV ÷ (1 + r)^t", explanation: "Future cash flow ki aaj ki value (discounting).", category: "TVM" },
  { name: "NPV", expression: "NPV = Σ CF_t/(1+r)^t − Cost", explanation: "Project/investment ka net present value.", category: "TVM" },
  { name: "SIP Future Value", expression: "FV = P × [((1+i)^n − 1)/i] × (1+i)", explanation: "Monthly SIP corpus (annuity due).", category: "Investing" },
  { name: "CAGR", expression: "CAGR = (End/Begin)^(1/t) − 1", explanation: "Annualized growth for lumpsum.", category: "Returns" },
  { name: "ROI", expression: "ROI = (Gain ÷ Cost) × 100", explanation: "Simple return on investment.", category: "Returns" },
  { name: "Real Return", expression: "Real = (1+nominal)/(1+inflation) − 1", explanation: "Inflation-adjusted return.", category: "Returns" },
  { name: "EMI", expression: "EMI = P·i·(1+i)^n ÷ ((1+i)^n − 1)", explanation: "Loan ki monthly payment; i = annual/12.", category: "Loans" },
  { name: "Capital for Income", expression: "Capital = (Monthly × 12) ÷ Yield", explanation: "Target income ke liye required capital.", category: "Income" },
  { name: "FIRE Number", expression: "FIRE = Annual Expense ÷ SWR", explanation: "Financial independence ke liye corpus.", category: "Retirement" },
  { name: "Sharpe Ratio", expression: "Sharpe = (Return − RiskFree) ÷ Volatility", explanation: "Risk-adjusted performance.", category: "Risk" },
  { name: "DCF Terminal Value", expression: "TV = FCF_n × (1+g) ÷ (r − g)", explanation: "Perpetuity growth method for terminal value.", category: "Valuation" },
  { name: "Savings Rate", expression: "SR = (Income − Expenses) ÷ Income × 100", explanation: "Income ka percentage jo bachta hai.", category: "Basics" },
];

export interface ScamEntry {
  title: string;
  description: string;
  redFlags: string[];
}

export const scamWarnings: ScamEntry[] = [
  {
    title: "Guaranteed high returns",
    description: "Koi bhi 'risk-free 20–30% guaranteed' return ka wada kare to almost certainly fraud hai. Markets mein high return ke liye risk hota hai.",
    redFlags: ["Guaranteed returns", "Pressure to invest fast", "No SEBI/RBI registration"],
  },
  {
    title: "Ponzi / MLM schemes",
    description: "Purane investors ko naye investors ke paise se pay karna — eventually collapse hota hai.",
    redFlags: ["Referral-based payouts", "Unrealistic consistent returns", "Vague business model"],
  },
  {
    title: "Fake trading gurus / signal groups",
    description: "Paid Telegram/WhatsApp groups 'sure-shot' tips bechte hain. Screenshots easily fake hote hain.",
    redFlags: ["Profit screenshots", "Ask for upfront fees", "No track record verification"],
  },
  {
    title: "Unregistered advisors",
    description: "SEBI-registered investment advisor check karein. Unregistered 'experts' se advice risky hai.",
    redFlags: ["No registration number", "Guarantees", "Off-platform payments"],
  },
  {
    title: "Phishing / fake apps",
    description: "Bank/KYC ke naam par fake links aur apps. OTP kabhi share na karein.",
    redFlags: ["Urgency", "Links via SMS", "Requests for OTP/password"],
  },
  {
    title: "Crypto 'doubling' schemes",
    description: "Send crypto and receive double — classic scam. Irreversible transactions.",
    redFlags: ["Double your money", "Celebrity endorsements", "Limited-time"],
  },
];

export interface OfficialResource {
  title: string;
  description: string;
  url: string;
}

export const officialResources: OfficialResource[] = [
  { title: "SEBI Investor Education", description: "Regulator ka official investor education portal.", url: "https://investor.sebi.gov.in" },
  { title: "SEBI (main site)", description: "Regulations, investor protection, complaints.", url: "https://www.sebi.gov.in" },
  { title: "Reserve Bank of India", description: "Monetary policy, banking, financial education.", url: "https://www.rbi.org.in" },
  { title: "RBI Financial Education", description: "Financial literacy resources.", url: "https://www.rbi.org.in/financialeducation" },
  { title: "AMFI Investor Corner", description: "Mutual fund industry body and investor resources.", url: "https://www.amfiindia.com/investor-corner" },
  { title: "NSE India", description: "National Stock Exchange — market data and education.", url: "https://www.nseindia.com" },
  { title: "BSE India", description: "Bombay Stock Exchange — listings and data.", url: "https://www.bseindia.com" },
  { title: "Income Tax Department", description: "Official tax rules, slabs and filing.", url: "https://www.incometax.gov.in" },
  { title: "PFRDA", description: "Pension Fund Regulatory and Development Authority (NPS).", url: "https://www.pfrda.org.in" },
  { title: "Zerodha Varsity", description: "Free, well-regarded financial education (independent).", url: "https://zerodha.com/varsity" },
];

export interface BookEntry {
  title: string;
  author: string;
  note: string;
}

export const bookRecommendations: BookEntry[] = [
  { title: "The Psychology of Money", author: "Morgan Housel", note: "Behaviour aur money ke emotions ke baare mein." },
  { title: "The Intelligent Investor", author: "Benjamin Graham", note: "Value investing ka classic; advanced." },
  { title: "Let's Talk Money", author: "Monika Halan", note: "Indian personal finance ka practical guide." },
  { title: "The Little Book of Common Sense Investing", author: "John C. Bogle", note: "Index investing ka case." },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", note: "Assets/liabilities ka mindset (concept-based)." },
  { title: "Coffee Can Investing", author: "Saurabh Mukherjea", note: "Long-term Indian equity investing approach." },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqs: FaqEntry[] = [
  {
    question: "Kya Money Mastery investment advice deta hai?",
    answer: "Nahi. Ye educational platform hai. Hum specific securities recommend nahi karte aur koi return guarantee nahi karte. Decisions se pehle SEBI-registered advisor se consult karein.",
  },
  {
    question: "Mera progress kahan save hota hai?",
    answer: "Aapke browser mein (localStorage + IndexedDB backup). Koi server/account nahi. Aap Settings se progress export/import kar sakte hain.",
  },
  {
    question: "Tax rates current hain?",
    answer: "Tax content fact registry ke through effective date ke saath aata hai, par rates change hote hain. Hamesha incometax.gov.in par verify karein.",
  },
  {
    question: "Simulator ke returns real hain?",
    answer: "Nahi. Simulator synthetic/reproducible market data use karta hai. Ye historical performance ya future guarantee nahi hai.",
  },
  {
    question: "Calculator ke results accurate hain?",
    answer: "Formulas standard financial math par based hain aur unit-tested hain. Par assumptions (constant returns, no tax) results ko affect karte hain. Tax/fees manually account karein.",
  },
  {
    question: "Kya main beginner hoon, kahan se shuru karun?",
    answer: "Phase 1 se shuru karein, phir roadmap follow karein. Dashboard ka 'Continue learning' aapko next lesson par le jaata hai.",
  },
  {
    question: "Kya ye mobile par chalta hai?",
    answer: "Haan, poora platform responsive hai — mobile, tablet aur desktop.",
  },
];
