import type { Lesson } from "@/types/content";

export const phase1b: Lesson[] = [
  {
    id: "compound-interest",
    phaseId: "phase-1",
    order: 6,
    title: "Compound Interest — Duniya ka 8th wonder",
    subtitle: "Interest par interest",
    durationMin: 22,
    level: "beginner",
    tags: ["compound-interest", "compounding", "sip", "time"],
    objectives: [
      "Compounding ka concept intuitively samjhein",
      "CI formula aur compounding frequency ka effect jaanein",
      "Samjhein ki time compounding mein rate se bhi zyada matter karta hai",
      "SIP aur lumpsum par CI kaise lagta hai",
    ],
    definition:
      "Compound interest tab milta hai jab aapke interest par bhi interest milta hai — yaani principal badhta rehta hai aur har period ka interest us badhe hue amount par calculate hota hai.",
    sections: [
      {
        type: "paragraph",
        text: "Simple interest mein interest sirf original paise par lagta hai. Compound interest mein jo interest mila, wo principal mein add ho jaata hai — aur agli baar us naye, bade amount par interest milta hai. Isko 'interest on interest' kehte hain. Shuru mein farq chhota lagta hai, par saalon ke saath ye exponentially badhta hai.",
      },
      {
        type: "example",
        title: "₹1,00,000 @ 10% — SI vs CI",
        lines: [
          "Saal 1: SI ₹10,000 | CI ₹10,000 (same)",
          "Saal 5: SI total ₹1,50,000 | CI total ₹1,61,051",
          "Saal 10: SI total ₹2,00,000 | CI total ₹2,59,374",
          "Saal 20: SI total ₹3,00,000 | CI total ₹6,72,750",
        ],
        takeaway:
          "20 saal mein CI ne SI se ₹3.7 lakh zyada diya. Ye magic nahi — interest on interest ka math hai.",
      },
      {
        type: "formula",
        label: "Compound amount",
        expression: "A = P × (1 + r/n)^(n×t)",
        note: "P principal, r decimal rate, n compounding frequency/year, t years. Interest = A − P",
      },
      {
        type: "visual",
        visual: "compound-vs-simple",
        caption: "Slider se years badhayein — dekhein kaise CI curve SI line se door hota jaata hai.",
      },
      {
        type: "heading",
        text: "Compounding frequency ka effect",
      },
      {
        type: "table",
        caption: "₹1,00,000 @ 8% for 10 years",
        headers: ["Frequency", "Maturity", "Extra vs yearly"],
        rows: [
          ["Yearly", "₹2,15,892", "—"],
          ["Half-yearly", "₹2,19,112", "+₹3,220"],
          ["Quarterly", "₹2,20,803", "+₹4,911"],
          ["Monthly", "₹2,21,964", "+₹6,072"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "72 ka rule",
        text: "Paisa double hone ka approx time = 72 ÷ annual return %. 12% par ~6 saal, 8% par ~9 saal, 6% par ~12 saal. Mental math ke liye super useful.",
      },
      {
        type: "heading",
        text: "Time > Rate",
      },
      {
        type: "paragraph",
        text: "Compounding ka sabse bada friend time hai, rate nahi. 10,000/month @ 12% for 10 saal ≈ ₹23.2 lakh. Wahi 10,000/month 20 saal tak ≈ ₹99.9 lakh. Investment doubled nahi, 4x+ ho gayi — kyunki extra saalon mein returns bhi compound hue. Isliye jaldi shuru karna sabse powerful decision hai.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Compounding ulta bhi kaam karta hai",
        text: "Credit card debt par compounding aapke khilaf kaam karta hai. 36–42% annual rate par unpaid balance tezi se badhta hai. Isliye high-interest debt ko sabse pehle khatam karein — ye 'negative compounding' hai.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "P, R, T, frequency note karein." },
          { title: "2", detail: "r = R/100, n = frequency." },
          { title: "3", detail: "A = P(1 + r/n)^(n×t)." },
          { title: "4", detail: "Interest = A − P. SI se compare karein." },
        ],
      },
    ],
    whyItMatters:
      "Compounding hi wealth creation ka engine hai. High income wale log bhi agar late shuru karte hain to average investor se peeche reh sakte hain. Isi liye 'jaldi shuru karo, lamba chalte raho' — ye financial advice ka sabse tested principle hai.",
    indianExamples: [
      {
        title: "EPF ka compounding",
        text: "EPF mein employee + employer contribution par annual interest (declared rate) compound hota hai. 25–30 saal ki job mein ye chhota corpus bhi lakhs mein badal jaata hai.",
      },
      {
        title: "SIP vs one-time",
        text: "₹5,000/month SIP @ 12% for 20 saal ≈ ₹49.9 lakh (invested ₹12 lakh). Same total ₹12 lakh lumpsum at start ≈ ₹1.16 crore. Time-in-market lumpsum ko edge deta hai, but SIP discipline easy karta hai.",
      },
    ],
    formulas: [
      { label: "Compound amount", expression: "A = P × (1 + r/n)^(n×t)" },
      { label: "SIP future value (annuity due)", expression: "FV = P × [((1+i)^n − 1)/i] × (1+i)" },
      { label: "Rule of 72", expression: "Doubling years ≈ 72 ÷ Rate%" },
    ],
    steps: [
      { title: "Example", detail: "₹50,000 @ 12% compounded monthly for 10 years." },
      { title: "Convert", detail: "r/n = 0.12/12 = 0.01, n×t = 120." },
      { title: "Calculate", detail: "A = 50,000 × (1.01)^120 ≈ ₹1,61,510." },
      { title: "Interpret", detail: "Interest = ₹1,11,510 — double se zyada. Ye monthly compounding ka asar hai." },
    ],
    simulator: { kind: "calculator", slug: "compound-interest", title: "Compound Interest Calculator" },
    misconceptions: [
      {
        myth: "Compounding sirf 10+ saal baad kaam karta hai.",
        truth:
          "Compounding har period kaam karta hai. Farq saalon mein visible hota hai, lekin effect day one se start hota hai. Jitna jaldi, utna better.",
      },
      {
        myth: "Zyada return rate hi sabse important hai.",
        truth:
          "Time usually rate se zyada powerful hai. 8% for 30 years often 12% for 15 years se zyada corpus deta hai. Consistency > chasing high returns.",
      },
    ],
    practical:
      "Compound interest calculator kholiye. Apni current savings par 10, 20, 30 saal ki projection dekhein. Phir year 30 par ek saal ka contribution hata kar dekhein kitna loss hota hai.",
    takeaways: [
      "CI = interest on interest → exponential growth.",
      "A = P(1+r/n)^(n×t).",
      "Higher compounding frequency = slightly more.",
      "Time rate se zyada important hai.",
      "Debt par compounding negative hota hai.",
    ],
    quiz: [
      {
        id: "ci-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Compounding",
        question: "Compounding ka matlab kya hai?",
        options: [
          { id: "a", text: "Interest sirf principal par" },
          { id: "b", text: "Interest principal par aur interest par bhi" },
          { id: "c", text: "Interest rate badhta rehta hai" },
          { id: "d", text: "Principal ghatta rehta hai" },
        ],
        correctOptionId: "b",
        explanation:
          "Compound interest mein earned interest principal mein add ho jaata hai, aur agli period us naye amount par interest milta hai — interest on interest.",
      },
      {
        id: "ci-q2",
        type: "numeric",
        difficulty: "medium",
        topic: "Compounding",
        question: "₹1,00,000 @ 10% annual CI, 2 saal. Maturity (nearest ₹100)?",
        answer: 121000,
        tolerance: 200,
        unit: "₹",
        explanation: "A = 1,00,000 × (1.10)^2 = 1,00,000 × 1.21 = ₹1,21,000. Simple interest hota ₹1,20,000 — ₹1,000 extra compounding se.",
      },
      {
        id: "ci-q3",
        type: "scenario",
        difficulty: "medium",
        topic: "Compounding",
        question:
          "Riya ke paas ₹3 lakh credit card debt @ ~40% annual hai aur ₹3 lakh FD @ 7%. Sabse pehle kya karein?",
        options: [
          { id: "a", text: "FD continue rakhein, debt minimum pay karein." },
          { id: "b", text: "Credit card debt jaldi se khatam karein (negative compounding)" },
          { id: "c", text: "Debt ignore karein." },
          { id: "d", text: "Debt ko aur invest karein." },
        ],
        correctOptionId: "b",
        explanation:
          "40% par compounding aapke khilaf chal raha hai — FD ka 7% return usse compare bhi nahi karta. Guaranteed 40% 'return' debt pay karke milta hai. Negative compounding ko pehle rokna chahiye.",
      },
      {
        id: "ci-q4",
        type: "truefalse",
        difficulty: "easy",
        topic: "Compounding",
        question: "Rule of 72 ke hisaab se 12% return par paisa ~6 saal mein double hota hai.",
        answer: true,
        explanation: "72 ÷ 12 = 6 saal. Ye approximation hai — actual ~6.1 saal. Mental math ke liye bahut useful.",
      },
    ],
    assignment:
      "Compound interest calculator use karke 3 scenarios banayein: ₹5,000/month SIP for 10, 20, 30 years @ 10–12%. Har scenario mein invested vs returns ratio likhein. Kaunsa saal sabse bada jump deta hai?",
    references: [
      { title: "Compound interest", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Power of compounding", source: "AMFI Investor Education", url: "https://www.amfiindia.com/investor-corner" },
    ],
    status: "authored",
  },
  {
    id: "inflation-and-real-returns",
    phaseId: "phase-1",
    order: 7,
    title: "Inflation aur Real Returns",
    subtitle: "Number badhna zaroori nahi ki aap ameer ho",
    durationMin: 19,
    level: "beginner",
    tags: ["inflation", "real-return", "purchasing-power", "cpi"],
    objectives: [
      "Inflation ko intuitively samjhein",
      "Nominal return aur real return ka farq samjhein",
      "Purchasing power erosion calculate karein",
      "Samjhein ki kaunsa investment inflation ko beat karta hai",
    ],
    definition:
      "Inflation = prices ka general rise. Real return = nominal return minus inflation — yaani inflation ke baad aapki actual purchasing power kitni badhi.",
    sections: [
      {
        type: "paragraph",
        text: "Agar aapko 8% return mila aur inflation 6% tha, to aap 'real' mein sirf ~1.9% ameer hue. Ye real return hai. Log nominal return dekhkar khush hote hain, par asli purchasing power real return se badhti hai.",
      },
      {
        type: "formula",
        label: "Exact real return",
        expression: "Real Return = [(1 + nominal) ÷ (1 + inflation)] − 1",
        note: "Approximation: Real ≈ Nominal − Inflation (chhote numbers ke liye)",
      },
      {
        type: "example",
        title: "7% FD vs 6% inflation",
        lines: [
          "Nominal return 7%, inflation 6%.",
          "Exact real return = (1.07 ÷ 1.06) − 1 ≈ 0.94%.",
          "Aur taxation ke baad (e.g., 30% slab) post-tax nominal ~4.9% → real ~−1%.",
          "Yani 'safe' FD bhi real terms mein loss kar sakta hai.",
        ],
        takeaway:
          "Tax + inflation dono ko account karo. Sirf gross rate dekhna self-deception hai.",
      },
      {
        type: "visual",
        visual: "inflation-erosion",
        caption: "₹1,00,000 ki real value har saal girti hai. Slider se inflation badhayein.",
      },
      {
        type: "heading",
        text: "Inflation kahan se measure hoti hai?",
      },
      {
        type: "paragraph",
        text: "India mein CPI (Consumer Price Index) retail inflation measure karta hai, WPI wholesale measure karta hai. Aapko jis tarah ke saaman khareedte hain, uske hisaab se aapki personal inflation CPI se alag ho sakti hai — jaise education aur healthcare inflation usually zyada hoti hai. Isliye apni personal inflation ko samajhna zaroori hai.",
      },
      {
        type: "table",
        caption: "Nominal vs real return",
        headers: ["Nominal", "Inflation", "Real (approx)", "Verdict"],
        rows: [
          ["3.5% (savings)", "6%", "−2.5%", "Loss"],
          ["6.5% (FD)", "6%", "+0.5%", "Almost flat"],
          ["7.5% (PPF)", "6%", "+1.5%", "Slight gain"],
          ["12% (equity, long-term avg)", "6%", "+6%", "Real growth potential"],
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Inflation-adjusted value",
        text: "10 saal baad ka ₹1 crore aaj ke ₹1 crore ke barabar nahi hoga. 6% inflation par ye aaj ke ~₹55.8 lakh jaisa hoga. Planning karte waqt 'future value' ko aaj ki keemat mein convert karna zaroori hai.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Apna nominal return lijiye." },
          { title: "2", detail: "Estimated inflation lijiye (long-run India ~5–7%, verify)." },
          { title: "3", detail: "Real = (1+nominal)/(1+inflation) − 1." },
          { title: "4", detail: "Tax ke baad bhi calculate karein — real post-tax return asli number hai." },
        ],
      },
    ],
    whyItMatters:
      "Inflation silent wealth killer hai. Agar aap sirf 'balance badh raha hai' dekhkar khush hain, to aap real terms mein peeche ja sakte hain. Har investment decision inflation-adjusted hona chahiye. Retirement aur goal planning bhi inflation ke bina galat hoga.",
    indianExamples: [
      {
        title: "Education inflation",
        text: "Engineering/medical fees historically CPI se tezi se badhte hain. Aaj ₹10 lakh ka course 10 saal baad ₹20 lakh+ ka ho sakta hai (8–10% education inflation). Isliye goal amount inflation-adjust karna zaroori hai.",
      },
      {
        title: "Thali economics",
        text: "Aapki monthly grocery ₹12,000 se ₹15,000 ho gayi — same items. Ye personal inflation hai. Salary 10% badhi par kharch 15% badha to real income ghati.",
      },
    ],
    formulas: [
      { label: "Real return", expression: "Real = (1 + nominal)/(1 + inflation) − 1" },
      { label: "Future cost", expression: "FV = PV × (1 + inflation)^t" },
      { label: "Purchasing power", expression: "PP = Amount ÷ (1 + inflation)^t" },
    ],
    steps: [
      { title: "Example", detail: "Goal: ₹50 lakh today, 15 years later, 6% inflation." },
      { title: "Inflate", detail: "50,00,000 × (1.06)^15 ≈ ₹1.20 crore." },
      { title: "Plan", detail: "Ab SIP is future value ke liye calculate karein, not 50 lakh." },
      { title: "Verify", detail: "Kitna return chahiye? Realistic assumptions lagayein." },
    ],
    simulator: { kind: "calculator", slug: "inflation", title: "Inflation & Purchasing Power" },
    misconceptions: [
      {
        myth: "FD 'risk-free' hai isliye real return positive hoga.",
        truth:
          "FD credit risk kam, par inflation + tax risk zyada. 7% FD, 6% inflation, 30% tax → real return negative ho sakta hai.",
      },
      {
        myth: "Inflation sabke liye same hoti hai.",
        truth:
          "Aapki spending basket ke hisaab se personal inflation alag hoti hai. Rent/education/healthcare heavy basket wale ko zyada feel hoti hai.",
      },
    ],
    practical:
      "Inflation calculator se apna ek goal (jaise car, education, retirement) inflate karein. Difference note karein aur us future amount ke hisaab se SIP recalculate karein.",
    takeaways: [
      "Real return = inflation-adjusted return.",
      "Nominal gains mislead kar sakte hain.",
      "Tax + inflation dono real return ghatate hain.",
      "Goals ko inflation-adjust karke plan karein.",
      "Equity long-term mein inflation beat kar sakti hai (guarantee nahi).",
    ],
    quiz: [
      {
        id: "inf-q1",
        type: "numeric",
        difficulty: "medium",
        topic: "Real return",
        question: "Nominal 10%, inflation 6%. Approx real return? (%)",
        answer: 3.77,
        tolerance: 0.5,
        unit: "%",
        explanation:
          "Exact: (1.10/1.06) − 1 ≈ 3.77%. Approximation 10−6=4% keh deta hai, par exact method better hai — especially high numbers par.",
      },
      {
        id: "inf-q2",
        type: "mcq",
        difficulty: "easy",
        topic: "Purchasing power",
        question: "Inflation badhne par cash ki purchasing power ka kya hota hai?",
        options: [
          { id: "a", text: "Badhti hai" },
          { id: "b", text: "Ghatti hai" },
          { id: "c", text: "Same rehti hai" },
          { id: "d", text: "Double hoti hai" },
        ],
        correctOptionId: "b",
        explanation: "Inflation badhne par wahi paisa kam cheezein khareedta hai — purchasing power ghatti hai.",
      },
      {
        id: "inf-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "Inflation",
        question: "Agar nominal return 6% aur inflation 7% hai, to real return negative hai.",
        answer: true,
        explanation: "Real = (1.06/1.07) − 1 ≈ −0.93%. Nominal positive hai, par purchasing power ghat rahi hai.",
      },
      {
        id: "inf-q4",
        type: "scenario",
        difficulty: "hard",
        topic: "Goal planning",
        question:
          "Aapka goal 10 saal baad ₹1 crore hai. Inflation 6%. Aaj ki keemat mein ₹1 crore goal kitna hai? (approx)",
        options: [
          { id: "a", text: "₹1 crore, inflation doesn't matter" },
          { id: "b", text: "~₹55.8 lakh aaj ki value" },
          { id: "c", text: "~₹1.79 crore aaj ki value" },
          { id: "d", text: "~₹10 lakh" },
        ],
        correctOptionId: "b",
        explanation:
          "Aaj ki value = 1,00,00,000 ÷ (1.06)^10 ≈ ₹55.8 lakh. Future ₹1 crore aaj ke ₹56 lakh jitna hi khareedega — isliye goal ko inflated terms mein bhi dekhna chahiye.",
      },
    ],
    assignment:
      "Apne teen financial goals (5, 10, 20 saal) ko 6% inflation se adjust karein. Har goal ke liye required monthly SIP calculate karein.",
    references: [
      { title: "Consumer Price Index", source: "MoSPI", url: "https://www.mospi.gov.in" },
      { title: "Inflation & monetary policy", source: "RBI", url: "https://www.rbi.org.in" },
      { title: "Inflation and investing", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
    ],
    status: "authored",
  },
  {
    id: "time-value-of-money",
    phaseId: "phase-1",
    order: 8,
    title: "Time Value of Money (PV & FV)",
    subtitle: "Aaj ka ₹1, kal ke ₹1 se zyada kyun?",
    durationMin: 20,
    level: "beginner",
    tags: ["pv", "fv", "discounting", "tvm"],
    objectives: [
      "Time value of money ka principle samjhein",
      "Future value aur present value calculate karein",
      "Discounting ka concept samjhein",
      "PV ka use investment comparison mein karein",
    ],
    definition:
      "Time value of money (TVM) kehta hai ki aaj ke paas paisa kal ke paas paise se zyada valuable hai, kyunki aaj ka paisa invest karke return kama sakta hai.",
    sections: [
      {
        type: "paragraph",
        text: "Agar koi aapko aaj ₹1,000 de ya 1 saal baad ₹1,000 — aap aaj wala chunenge. Kyun? Kyunki aaj ka ₹1,000 aap 1 saal ke liye invest karke ₹1,080 (8% par) bana sakte hain. Isliye 'future ka paisa' aaj kam valuable hota hai. Isi ko discounting kehte hain — future value ko aaj ki value mein convert karna.",
      },
      {
        type: "formula",
        label: "Future value",
        expression: "FV = PV × (1 + r)^t",
      },
      {
        type: "formula",
        label: "Present value (discounting)",
        expression: "PV = FV ÷ (1 + r)^t",
        note: "r = discount rate, t = years. Discount rate risk aur opportunity cost reflect karta hai.",
      },
      {
        type: "example",
        title: "₹1,00,000 3 saal baad ya aaj?",
        lines: [
          "Option A: Aaj ₹1,00,000 lo.",
          "Option B: 3 saal baad ₹1,20,000 lo.",
          "Agar aap 10% return kama sakte hain, to FV of option A = 1,00,000 × 1.1^3 = ₹1,33,100.",
          "Isliye option A better hai — future ka ₹1.2 lakh aaj ka ₹90,158 hai.",
        ],
        takeaway:
          "Paisa kab milega, ye utna hi important hai jitna kitna milega. TVM sabhi financial decisions ka base hai.",
      },
      {
        type: "visual",
        visual: "compound-vs-simple",
        caption: "Discounting compounding ka ulta hai — future se present mein aana.",
      },
      {
        type: "heading",
        text: "Discount rate kya hona chahiye?",
      },
      {
        type: "paragraph",
        text: "Discount rate wo return hai jo aap alternative mein kama sakte the (opportunity cost), plus risk. Safe investment ke liye low discount rate, risky cash flows ke liye high. Agar aap risky business ke future cash flows ko safe FD rate se discount karenge, to aap overpay kar denge. Isliye discount rate choice valuation ka heart hai (Phase 5 mein detail).",
      },
      {
        type: "callout",
        variant: "tip",
        title: "NPV",
        text: "Agar future cash flows ki present value > aaj ka cost, to project profitable hai. Isko Net Present Value (NPV) kehte hain: NPV = Σ PV(cash flows) − Cost. Positive NPV = value creation.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Cash flow amount aur timing identify karein." },
          { title: "2", detail: "Appropriate discount/interest rate chunein." },
          { title: "3", detail: "FV ya PV formula apply karein." },
          { title: "4", detail: "Multiple cash flows ko individually discount karke add karein." },
        ],
      },
    ],
    whyItMatters:
      "TVM ke bina aap loans, investments, insurance, retirement — kuch bhi sahi compare nahi kar sakte. '₹1 crore 20 saal baad' aur '₹50 lakh 10 saal baad' — kaunsa better? Sirf PV se pata chalega. Ye Phase 5 ke DCF valuation ki neev bhi hai.",
    indianExamples: [
      {
        title: "Lumpsum vs annuity",
        text: "Pension option: ₹50 lakh abhi vs ₹40,000/month 20 saal. ₹40,000×240 = ₹96 lakh nominal — zyada lagta hai, par discounting ke baad actual value kam ho sakti hai. PV compare karna zaroori.",
      },
      {
        title: "Insurance maturity",
        text: "15 saal baad ₹20 lakh maturity wali policy aaj kitni valuable hai? 8% discount rate par PV ≈ ₹6.3 lakh. Premiums ki PV se compare karke decide karein.",
      },
    ],
    formulas: [
      { label: "Future value", expression: "FV = PV(1+r)^t" },
      { label: "Present value", expression: "PV = FV/(1+r)^t" },
      { label: "NPV", expression: "NPV = Σ [CF_t/(1+r)^t] − Initial Cost" },
    ],
    steps: [
      { title: "Example", detail: "₹5 lakh 5 saal baad, discount 9%." },
      { title: "PV", detail: "5,00,000 ÷ (1.09)^5 ≈ ₹3,24,966." },
      { title: "Interpret", detail: "Aaj ₹3.25 lakh ke barabar hai. Agar aaj ₹4 lakh de rahe hain to offer kharab hai." },
    ],
    simulator: { kind: "calculator", slug: "present-value", title: "Present & Future Value Calculator" },
    misconceptions: [
      {
        myth: "₹1 lakh 10 saal baad bhi ₹1 lakh hi hai.",
        truth:
          "Nominal amount same hai, par purchasing power aur opportunity cost se value kam. TVM ke bina comparison adhoora hai.",
      },
      {
        myth: "Discount rate jitna high, utna accurate.",
        truth:
          "Discount rate risk aur opportunity cost reflect karna chahiye. Arbitrarily high rate valuation ko distort karta hai.",
      },
    ],
    practical:
      "Apne kisi financial offer (insurance maturity, pension, bonus) ke future cash flows ko 8–10% se discount karke aaj ki value nikalein. Compare karein aaj kitna pay kar rahe hain.",
    takeaways: [
      "Aaj ka paisa future ke paise se zyada valuable hai.",
      "FV = PV(1+r)^t, PV = FV/(1+r)^t.",
      "Discounting future value ko aaj ki value mein badalta hai.",
      "Discount rate opportunity cost + risk reflect karta hai.",
      "NPV positive = value creation.",
    ],
    quiz: [
      {
        id: "tvm-q1",
        type: "numeric",
        difficulty: "medium",
        topic: "Present value",
        question: "₹1,00,000 5 saal baad, discount 8%. PV (nearest ₹1000)?",
        answer: 68058,
        tolerance: 300,
        unit: "₹",
        explanation: "PV = 1,00,000 ÷ (1.08)^5 ≈ ₹68,058. Future ka ₹1 lakh aaj ke ~₹68k jitna hai.",
      },
      {
        id: "tvm-q2",
        type: "truefalse",
        difficulty: "easy",
        topic: "TVM",
        question: "Time value of money ke hisaab se aaj ka ₹100 future ke ₹100 se zyada valuable hai.",
        answer: true,
        explanation: "Aaj ka paisa invest karke return kama sakte hain — isliye aaj ki value zyada. Yahi TVM ka core hai.",
      },
      {
        id: "tvm-q3",
        type: "mcq",
        difficulty: "medium",
        topic: "Discounting",
        question: "Discount rate badhne par present value kya hoti hai?",
        options: [
          { id: "a", text: "Badhti hai" },
          { id: "b", text: "Ghatti hai" },
          { id: "c", text: "Same rehti hai" },
          { id: "d", text: "Infinite ho jaati hai" },
        ],
        correctOptionId: "b",
        explanation: "Higher discount rate future cash flows ko zyada strongly discount karta hai — isliye PV ghatti hai. Isliye risky cash flows ki value kam hoti hai.",
      },
    ],
    assignment:
      "Ek insurance policy ka maturity (₹15 lakh, 12 saal baad) aur total premiums (₹8 lakh) diya hai. 8% se maturity ki PV nikalein aur premiums se compare karein. Policy attractive hai ya nahi?",
    references: [
      { title: "Time value of money", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "NPV & discounting", source: "NSE Academy / Varsity", url: "https://zerodha.com/varsity" },
    ],
    status: "authored",
  },
  {
    id: "measuring-returns",
    phaseId: "phase-1",
    order: 9,
    title: "Returns Measure Karna — CAGR, XIRR aur ROI",
    subtitle: "Sahi return kaise nikaalein",
    durationMin: 24,
    level: "intermediate",
    tags: ["cagr", "xirr", "roi", "returns"],
    objectives: [
      "Absolute return, CAGR, XIRR aur ROI mein farq samjhein",
      "CAGR calculate karein aur interpret karein",
      "XIRR se irregular cash flows ka return nikalein",
      "Samjhein ki kaunsa measure kab use karna chahiye",
    ],
    definition:
      "ROI = total profit/cost. CAGR = annualized growth rate for a lumpsum. XIRR = annualized return for irregular dated cash flows (jaise SIP).",
    sections: [
      {
        type: "paragraph",
        text: "Return measure karne ke kayi tarike hain, aur galat method use karne se comparison galat ho jaata hai. Simple profit percentage 'absolute return' hai — par 2 saal mein 20% aur 10 saal mein 20% same nahi. Isliye annualized measure (CAGR/XIRR) chahiye.",
      },
      {
        type: "table",
        caption: "Kaunsa measure kab?",
        headers: ["Measure", "Use case", "Formula"],
        rows: [
          ["Absolute return", "Quick profit %", "(Current − Invested)/Invested"],
          ["ROI", "Project/investment profitability", "Profit/Cost"],
          ["CAGR", "Lumpsum, single entry/exit", "(End/Begin)^(1/t) − 1"],
          ["XIRR", "SIP / multiple dated flows", "Solve dated NPV = 0"],
        ],
      },
      {
        type: "formula",
        label: "CAGR",
        expression: "CAGR = (End/Begin)^(1/years) − 1",
        note: "₹1L → ₹2L in 5 yrs: (2)^(0.2) − 1 ≈ 14.87%",
      },
      {
        type: "example",
        title: "Absolute vs CAGR",
        lines: [
          "Fund A: ₹1,00,000 → ₹2,00,000 in 3 years. Absolute +100%, CAGR ≈ 26%.",
          "Fund B: ₹1,00,000 → ₹2,00,000 in 10 years. Absolute +100%, CAGR ≈ 7.2%.",
          "Absolute same, par annualized return bahut alag. Comparison ke liye CAGR zaroori.",
        ],
        takeaway: "Absolute return timing ko ignore karta hai — isliye misleading ho sakta hai.",
      },
      {
        type: "heading",
        text: "XIRR kyun chahiye?",
      },
      {
        type: "paragraph",
        text: "SIP mein paisa alag-alag dates par jaata hai. ₹5,000 January mein, ₹5,000 February mein — sabne different time tak kaam kiya. Simple CAGR galat hoga. XIRR har cash flow ko uske actual date se discount karke ek annualized return nikaalta hai. Isliye SIP performance ke liye XIRR standard hai.",
      },
      {
        type: "callout",
        variant: "info",
        title: "XIRR ka matlab",
        text: "XIRR wo annual rate hai jis par aapke saare dated cash flows (investments negative, current value positive) ka NPV zero ho jaye. Ye money-weighted return hai — aapki actual timing ko account karta hai.",
      },
      {
        type: "example",
        title: "SIP XIRR vs absolute",
        lines: [
          "12 mahine ₹10,000/month SIP = ₹1,20,000 invested.",
          "Current value ₹1,35,000 → absolute +12.5%.",
          "Par average holding period ~6.5 mahine thi, isliye annualized XIRR ~24–25% ho sakta hai.",
          "Isliye SIP ka 'return' absolute se judge karna galat hai.",
        ],
        takeaway:
          "SIP return ke liye XIRR, lumpsum ke liye CAGR, quick check ke liye absolute. Method match karein.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Cash flow dates aur amounts list karein." },
          { title: "2", detail: "Lumpsum hai to CAGR; multiple/irregular hain to XIRR." },
          { title: "3", detail: "Calculator se annualized value nikalein." },
          { title: "4", detail: "Inflation adjust karke real return bhi dekhen." },
        ],
      },
    ],
    whyItMatters:
      "Galat return measure se aap galat fund choose kar sakte hain ya apni progress galat samajh sakte hain. Mutual funds SIP returns XIRR se, lumpsum CAGR se compare karein. Interviews aur financial decisions mein bhi ye clarity kaam aati hai.",
    indianExamples: [
      {
        title: "Mutual fund factsheet",
        text: "Factsheets trailing returns (1y, 3y, 5y) annualized dete hain. SIP returns often XIRR se dikhaye jaate hain. Dono ko same tarah compare karna zaroori.",
      },
      {
        title: "Real estate",
        text: "₹40 lakh flat → ₹70 lakh in 8 years. Absolute +75%, CAGR ≈ 7.2%. Rent aur maintenance exclude hai. Property return calculate karte waqt cash flows aur costs include karein.",
      },
    ],
    formulas: [
      { label: "Absolute return", expression: "(Current − Invested) ÷ Invested × 100" },
      { label: "CAGR", expression: "(End/Begin)^(1/t) − 1" },
      { label: "XIRR", expression: "Solve Σ CF_i/(1+r)^(days_i/365) = 0" },
      { label: "ROI", expression: "Profit ÷ Cost × 100" },
    ],
    steps: [
      { title: "Example CAGR", detail: "₹2,00,000 → ₹3,50,000 in 6 years." },
      { title: "Calc", detail: "(3.5/2)^(1/6) − 1 = 1.75^0.1667 − 1 ≈ 9.75%." },
      { title: "Interpret", detail: "Average annual growth ~9.75% — FD se better, equity benchmark se kam." },
    ],
    simulator: { kind: "calculator", slug: "xirr", title: "CAGR, ROI & XIRR Calculators" },
    misconceptions: [
      {
        myth: "SIP ka return absolute % se measure karna chahiye.",
        truth:
          "SIP mein paisa different times par invest hota hai — absolute return misleading hai. XIRR use karein.",
      },
      {
        myth: "CAGR guarantee karta hai ki har saal utna hi return milega.",
        truth:
          "CAGR ek smoothed average hai. Actual years volatile ho sakte hain (+30%, −10%, etc.). CAGR sirf begin se end tak ka geometric average hai.",
      },
    ],
    practical:
      "Apne kisi mutual fund ki current value, invested amount aur dates nikalein. XIRR calculator se annualized return calculate karein aur CAGR se compare karein.",
    takeaways: [
      "Absolute return timing ignore karta hai.",
      "CAGR lumpsum ke liye annualized growth deta hai.",
      "XIRR irregular dated cash flows (SIP) ke liye hai.",
      "ROI profit/cost ka simple ratio hai.",
      "Same method se compare karein, warna galat conclusion.",
    ],
    quiz: [
      {
        id: "ret-q1",
        type: "numeric",
        difficulty: "hard",
        topic: "CAGR",
        question: "₹1 lakh → ₹2 lakh in 5 years. CAGR approx? (%)",
        answer: 14.87,
        tolerance: 0.5,
        unit: "%",
        explanation: "CAGR = 2^(1/5) − 1 ≈ 14.87%. Absolute 100% hai, par annualized ~15%.",
      },
      {
        id: "ret-q2",
        type: "mcq",
        difficulty: "medium",
        topic: "XIRR",
        question: "SIP returns ke liye sabse sahi measure kaunsa hai?",
        options: [
          { id: "a", text: "Absolute return" },
          { id: "b", text: "CAGR" },
          { id: "c", text: "XIRR" },
          { id: "d", text: "Simple interest" },
        ],
        correctOptionId: "c",
        explanation:
          "SIP mein different dates par cash flow hota hai. XIRR dated cash flows ko handle karta hai — isliye SIP ke liye standard measure hai.",
      },
      {
        id: "ret-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "CAGR",
        question: "CAGR batata hai ki har saal exactly utna hi return mila.",
        answer: false,
        explanation:
          "CAGR ek smoothed geometric average hai. Actual years up/down ho sakte hain — CAGR sirf overall annualized growth dikhata hai.",
      },
      {
        id: "ret-q4",
        type: "scenario",
        difficulty: "medium",
        topic: "Returns",
        question:
          "Fund X ne 3 saal mein 60% absolute diya. Fund Y ne 6 saal mein 60%. Kaunsa annualized better hai?",
        options: [
          { id: "a", text: "Fund X" },
          { id: "b", text: "Fund Y" },
          { id: "c", text: "Dono same" },
          { id: "d", text: "Data insufficient, koi bhi" },
        ],
        correctOptionId: "a",
        explanation:
          "Fund X CAGR = 1.6^(1/3) − 1 ≈ 16.9%; Fund Y = 1.6^(1/6) − 1 ≈ 8.1%. Same absolute return, par X ne kam time mein diya — annualized better.",
      },
    ],
    assignment:
      "Apne portfolio ke 3 holdings ke liye: invested, current value, aur time period lekar CAGR nikalein. Jis holding ka XIRR available ho usse compare karein. Inconsistencies note karein.",
    references: [
      { title: "Understanding returns", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "CAGR & XIRR", source: "Zero1 by Zerodha / Varsity", url: "https://zerodha.com/varsity" },
      { title: "Mutual fund returns", source: "AMFI", url: "https://www.amfiindia.com" },
    ],
    status: "authored",
  },
  {
    id: "risk-reward-and-debt",
    phaseId: "phase-1",
    order: 10,
    title: "Risk vs Reward aur Good vs Bad Debt",
    subtitle: "Risk ka sahi matlab aur debt ka use",
    durationMin: 21,
    level: "beginner",
    tags: ["risk", "reward", "debt", "leverage"],
    objectives: [
      "Risk ko 'loss chance' ke roop mein samjhein",
      "Risk-reward trade-off samjhein",
      "Good debt aur bad debt mein farq karein",
      "Leverage ka double-edged sword samjhein",
    ],
    definition:
      "Risk = outcome uncertain hone ka chance, especially capital loss ka. Reward = us risk ke badle expected return. Good debt = jispar return > cost aur asset create kare; bad debt = consumption ya depreciating asset ke liye high-interest udhaar.",
    sections: [
      {
        type: "paragraph",
        text: "Finance mein 'risk' ka matlab sirf 'loss' nahi — **uncertainty** hai. Risk-free investment (jaise government security) mein bhi ek risk hota hai: inflation risk. Har investment mein kuch na kuch risk hota hai; sawaal ye hai ki kaunsa risk aap le rahe hain aur uske badle kitna reward mil raha hai.",
      },
      {
        type: "table",
        caption: "Risk types",
        headers: ["Risk", "Matlab", "Example"],
        rows: [
          ["Market risk", "Price gir sakta hai", "Stock 30% gir jaye"],
          ["Credit risk", "Issuer default kare", "Corporate bond default"],
          ["Liquidity risk", "Jaldi cash na mil sake", "Property bechne mein mahine"],
          ["Inflation risk", "Real return negative", "Cash, low FD"],
          ["Interest rate risk", "Rates badhne par bond price gire", "Long-duration bond"],
          ["Concentration risk", "Sab ek jagah", "Puri savings ek stock mein"],
        ],
      },
      {
        type: "visual",
        visual: "risk-reward",
        caption: "Higher expected return usually higher risk ke saath aata hai. 'Guaranteed high return' red flag hai.",
      },
      {
        type: "callout",
        variant: "danger",
        title: "Risk-free high return = scam",
        text: "Agar koi 24% 'guaranteed' return ka wada kare to wo almost certainly fraud hai. Real markets mein higher return ke liye volatility, illiquidity ya credit risk lena padta hai. SEBI/RBI registered products se hamesha verify karein.",
      },
      {
        type: "heading",
        text: "Debt: Good vs Bad",
      },
      {
        type: "table",
        caption: "Debt classification",
        headers: ["Good debt (usually)", "Bad debt (usually)"],
        rows: [
          ["Home loan (asset + tax benefits)", "Credit card revolving balance (36–42%)"],
          ["Education loan (future earnings)", "Personal loan for luxury/consumption"],
          ["Business loan (cash flow generate)", "Car loan for depreciating asset"],
          ["Loan at low rate for appreciating asset", "EMI on gadgets/wedding beyond means"],
        ],
      },
      {
        type: "paragraph",
        text: "Good debt ka test simple hai: **kya ye debt aisa asset ya income create karega jo interest cost se zyada return de?** Home loan par property appreciate ho sakti hai aur tax benefit bhi milta hai. Credit card revolving debt par 40% interest sirf loss hai. Aur ek rule: agar aap 'invest karne ke liye' udhaar le rahe hain, that's usually bad debt — kyunki returns guaranteed nahi, interest guaranteed hai.",
      },
      {
        type: "formula",
        label: "Leverage return (simplified)",
        expression: "Equity Return = Asset Return + (Asset Return − Loan Rate) × Debt/Equity",
        note: "Agar asset return > loan rate, leverage return badhata hai. Ulta hone par loss badhata hai.",
      },
      {
        type: "example",
        title: "Leverage gone wrong",
        lines: [
          "₹5 lakh own + ₹5 lakh loan @ 12% se ₹10 lakh stock.",
          "Stock 25% gira → ₹7.5 lakh. Loan + interest ~₹5.6 lakh wapas karna hai.",
          "Aapka own capital ₹5 lakh → ~₹1.9 lakh (60%+ loss).",
          "Leverage ne loss ko almost double kar diya.",
        ],
        takeaway:
          "Leverage returns aur losses dono ko amplify karta hai. Beginners ko leverage se door rehna chahiye.",
      },
    ],
    whyItMatters:
      "Risk ko samajhna aapko scams, over-leverage aur emotional decisions se bachata hai. Debt ka sahi use (home, education) life bana sakta hai; galat use (credit card, luxury EMI) saalon ka wealth destroy kar sakta hai. Ye distinction financial life ka turning point hai.",
    indianExamples: [
      {
        title: "Credit card trap",
        text: "₹50,000 ka revolving balance @ 40% for 2 saal = ₹1.08 lakh+ (compounding ke saath). Minimum due pay karte rehna sabse mehnga habit hai.",
      },
      {
        title: "Home loan leverage",
        text: "₹50 lakh home loan @ 8.5% jab property 8–10% appreciate kare — historically leverage ne help kiya hai. Par property flat/gire to EMI aur negative equity ka double burden.",
      },
    ],
    formulas: [
      { label: "Risk-reward", expression: "Expected Return ↑ usually Risk ↑" },
      { label: "Real cost of debt", expression: "Post-tax cost = Interest × (1 − tax rate)" },
      { label: "Leverage", expression: "Debt/Equity ratio" },
    ],
    steps: [
      { title: "1", detail: "Har debt ka interest rate list karein." },
      { title: "2", detail: "Sabse high interest debt pehle target karein." },
      { title: "3", detail: "Naye debt se pehle poochhein: asset create hoga ya consumption?" },
      { title: "4", detail: "Leverage ratio track karein — 40%+ debt-to-asset risky." },
    ],
    simulator: { kind: "calculator", slug: "emi", title: "EMI & Loan Cost Calculator" },
    misconceptions: [
      {
        myth: "Sab debt kharab hota hai.",
        truth:
          "Low-cost debt jo appreciating asset ya income create kare (home, education, business) 'good debt' ho sakta hai. Problem high-cost consumption debt hai.",
      },
      {
        myth: "High return chahiye to bas risk lena padta hai, koi limit nahi.",
        truth:
          "Risk lena reward ke liye zaroori hai, par apni risk capacity ke andar. Undisciplined risk leverage aur scams tak le jaata hai.",
      },
    ],
    practical:
      "Apne sabhi debts ko interest rate ke saath list karein. Sabse mehnga debt identify karein aur usse pehle pay karne ka plan banayein. Naya debt lene se pehle 'asset vs consumption' likhein.",
    takeaways: [
      "Risk = uncertainty, sirf loss nahi.",
      "Higher expected return usually higher risk.",
      "'Guaranteed high return' scam ka red flag.",
      "Good debt asset/income create karta hai.",
      "Leverage gains aur losses dono badhata hai.",
    ],
    quiz: [
      {
        id: "rr-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Risk",
        question: "Finance mein risk ka sabse sahi matlab kya hai?",
        options: [
          { id: "a", text: "Sirf paisa doobna" },
          { id: "b", text: "Outcome ka uncertain hona" },
          { id: "c", text: "Income kam hona" },
          { id: "d", text: "Bank band hona" },
        ],
        correctOptionId: "b",
        explanation:
          "Risk uncertainty hai — outcome expected se alag ho sakta hai. Loss ek possible outcome hai, par risk usse broader concept hai.",
      },
      {
        id: "rr-q2",
        type: "truefalse",
        difficulty: "easy",
        topic: "Debt",
        question: "Credit card ka revolving balance good debt ka example hai.",
        answer: false,
        explanation:
          "Credit card revolving interest 36–42% tak hota hai aur koi asset create nahi karta. Ye classic bad debt hai — sabse pehle isse clear karein.",
      },
      {
        id: "rr-q3",
        type: "scenario",
        difficulty: "hard",
        topic: "Leverage",
        question:
          "Aap ₹2 lakh own + ₹8 lakh loan se stock invest karte hain. Stock 20% gir jaata hai. Approx aapka own capital loss kitna?",
        options: [
          { id: "a", text: "20%" },
          { id: "b", text: "~40%" },
          { id: "c", text: "~100%+" },
          { id: "d", text: "0%" },
        ],
        correctOptionId: "c",
        explanation:
          "₹10 lakh stock 20% gira → ₹8 lakh. Loan ₹8 lakh + interest wapas karna hai. Aapka ₹2 lakh own capital almost poora chala jaata hai (~100%+ loss). Leverage ne 20% loss ko catastrophic bana diya — isliye beginners leverage se door rahein.",
      },
    ],
    assignment:
      "Apne saare debts list karein (rate + outstanding). Good/bad classify karein. Highest-interest bad debt ke liye 6-month payoff plan banayein aur ek low-cost good debt example note karein.",
    references: [
      { title: "Risk & return", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Borrowing & debt", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
      { title: "Investor protection", source: "SEBI", url: "https://www.sebi.gov.in" },
    ],
    status: "authored",
  },
];
