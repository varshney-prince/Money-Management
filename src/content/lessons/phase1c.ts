import type { Lesson } from "@/types/content";

export const phase1c: Lesson[] = [
  {
    id: "opportunity-cost",
    phaseId: "phase-1",
    order: 11,
    title: "Opportunity Cost",
    subtitle: "Har choice ki ek keemat hoti hai",
    durationMin: 13,
    level: "beginner",
    tags: ["opportunity-cost", "decisions", "tradeoffs"],
    objectives: [
      "Opportunity cost ka concept samjhein",
      "Har financial decision mein hidden cost identify karein",
      "Invest vs spend ke opportunity cost calculate karein",
      "Better trade-off decisions lein",
    ],
    definition:
      "Opportunity cost wo value hai jo aapne chhod di kyunki aapne ek option chuna — best alternative ka benefit jo aapko nahi mila.",
    sections: [
      {
        type: "paragraph",
        text: "Har baar jab aap paisa kharch karte hain, aap sirf us cheez ki keemat nahi bharte — aap ye bhi chhod dete hain ki wahi paisa invest karke kitna badh sakta tha. Maan lijiye aap ₹1,00,000 ka phone kharidte hain. Sirf ₹1 lakh nahi gaya — 10 saal mein 12% par wo ₹3.1 lakh ban sakta tha. Phone ka asli 'opportunity cost' ₹1 lakh + forgone growth hai.",
      },
      {
        type: "formula",
        label: "Opportunity cost (growth forgone)",
        expression: "Forgone = Amount × (1 + r)^t − Amount",
        note: "₹1L for 10 yrs @ 12% → ₹3.1L future; forgone growth ≈ ₹2.1L",
      },
      {
        type: "example",
        title: "Car vs invest",
        lines: [
          "₹8 lakh ki car (5 saal) vs ₹8 lakh invested @ 11% for 5 years.",
          "Car ki value 5 saal baad ~₹4 lakh (depreciation) + running costs.",
          "Investment 5 saal baad ~₹13.5 lakh.",
          "Opportunity cost of car ≈ ₹9.5 lakh+ (value difference + running).",
        ],
        takeaway:
          "Car lena galat nahi hai — par uski asli keemat samajhna zaroori hai. Decisions informed hone chahiye.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Opportunity cost sirf paisa nahi",
        text: "Time, energy aur attention ki bhi opportunity cost hoti hai. 3 ghante Instagram scroll vs 3 ghante skill seekhna — ek ki cost doosre ka forgone benefit hai.",
      },
      {
        type: "heading",
        text: "Common traps",
      },
      {
        type: "list",
        items: [
          "'Sale' mein cheez kharidna jo aapko chahiye hi nahi — opportunity cost poora amount hai.",
          "Cheap loan lena jo aapko overspend karwa de.",
          "Idle cash — uski opportunity cost investment return hai.",
          "'Free' credit card EMI — processing fees aur overspending ka cost.",
        ],
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Decision aur uski cost identify karein." },
          { title: "2", detail: "Best alternative (usually invest) ka return maanein." },
          { title: "3", detail: "Forgone value = cost × (1+r)^t − cost." },
          { title: "4", detail: "Total cost = direct cost + opportunity cost." },
        ],
      },
    ],
    whyItMatters:
      "Opportunity cost samajhne se chhote 'normal' kharche bade lagne lagte hain — aur invest karne ka motivation badhta hai. Ye decision-making ka sabse powerful mental model hai, kyunki har rupee ke multiple futures hote hain.",
    indianExamples: [
      {
        title: "Luxury wedding EMI",
        text: "₹5 lakh wedding loan @ 14% for 3 saal. Interest ~₹1.15 lakh. Agar wahi ₹5 lakh invest hote @ 12%, 3 saal mein ₹7 lakh. Total opportunity cost ~₹3 lakh+ — emotional aur financial dono.",
      },
      {
        title: "Idle ₹10 lakh",
        text: "₹10 lakh savings account @ 3.5% vs equity @ 11% (long-term). 10 saal mein difference ~₹13 lakh. 'Safe' lagna mehnga pad sakta hai.",
      },
    ],
    formulas: [
      { label: "Forgone growth", expression: "Amount × [(1+r)^t − 1]" },
      { label: "Total cost", expression: "Direct Cost + Opportunity Cost" },
    ],
    steps: [
      { title: "Example", detail: "₹50,000 ki LED TV aaj vs 5 saal baad invest." },
      { title: "Assume", detail: "Alternative return 10%." },
      { title: "Forgone", detail: "50,000 × (1.1^5 − 1) ≈ ₹30,526." },
      { title: "Total", detail: "TV ki economic cost ≈ ₹80,526." },
    ],
    simulator: { kind: "calculator", slug: "opportunity-cost", title: "Opportunity Cost Calculator" },
    misconceptions: [
      {
        myth: "Opportunity cost sirf tab hoti hai jab paisa kharch ho.",
        truth:
          "Idle cash par bhi opportunity cost hoti hai — forgone investment return. 'Kuch na karna' bhi ek choice hai jiski cost hai.",
      },
      {
        myth: "Sasti cheez lena always better hai.",
        truth:
          "Agar cheez aapko chahiye hi nahi, to discount par lena bhi 100% waste hai — poori amount opportunity cost hai.",
      },
    ],
    practical:
      "Apne pichhle mahine ke top 3 non-essential expenses nikalein. Har ek ka 10 saal @ 10% forgone value calculate karein. Dekhein kya future value aapko surprise karti hai.",
    takeaways: [
      "Har choice ka best alternative chhodna opportunity cost hai.",
      "Idle cash ki bhi opportunity cost hoti hai.",
      "Total cost = direct + forgone growth.",
      "Opportunity cost mental model spending ko improve karta hai.",
      "Time aur attention ki bhi opportunity cost hoti hai.",
    ],
    quiz: [
      {
        id: "oc-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Opportunity cost",
        question: "Opportunity cost ka best definition kya hai?",
        options: [
          { id: "a", text: "Kharche ka total" },
          { id: "b", text: "Best alternative ka forgone benefit" },
          { id: "c", text: "Tax" },
          { id: "d", text: "Inflation" },
        ],
        correctOptionId: "b",
        explanation:
          "Opportunity cost wo benefit hai jo aapne miss kiya kyunki aapne ek option chuna. Ye actual kharcha nahi, forgone alternative hai.",
      },
      {
        id: "oc-q2",
        type: "numeric",
        difficulty: "medium",
        topic: "Opportunity cost",
        question: "₹1,00,000 5 saal ke liye @ 10% invest nahi kiya. Forgone growth approx? (₹)",
        answer: 61051,
        tolerance: 1000,
        unit: "₹",
        explanation: "Forgone = 1,00,000 × (1.1^5 − 1) = 1,00,000 × 0.61051 ≈ ₹61,051. Ye opportunity cost hai.",
      },
      {
        id: "oc-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "Opportunity cost",
        question: "Sirf kharche ki opportunity cost hoti hai, idle cash ki nahi.",
        answer: false,
        explanation:
          "Idle cash par bhi opportunity cost hoti hai — jo return aap kama sakte the wo forgone ho gaya. 'Na karna' bhi ek choice hai.",
      },
    ],
    assignment:
      "Ek bada kharche (phone, bike, vacation) chunein. Uska 10-saal forgone investment value 10% par calculate karein. Phir decide karein ki kya ye purchase us opportunity cost ke laayak hai.",
    references: [
      { title: "Decision making & opportunity cost", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Personal finance basics", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "taxation-basics-india",
    phaseId: "phase-1",
    order: 12,
    title: "Taxation Basics in India",
    subtitle: "Return ka asli hissa tax bhi hai",
    durationMin: 22,
    level: "intermediate",
    tags: ["tax", "income-tax", "capital-gains", "tds"],
    objectives: [
      "Direct vs indirect tax samjhein",
      "Income tax ke basic structure ko samjhein",
      "Capital gains tax ki concept samjhein",
      "Tax ko investment return mein account karna seekhein",
    ],
    definition:
      "Tax government ko compulsory payment hai. Direct tax (income tax) seedha aap par lagta hai; indirect tax (GST) kharidari par. Investment returns par bhi tax lagta hai, jo real return kam karta hai.",
    sections: [
      {
        type: "callout",
        variant: "warning",
        title: "Important — verify current rules",
        text: "Tax rules, slabs aur rates har Budget ke saath change ho sakte hain. Is lesson ke numbers sirf illustrative/educational hain aur ek effective date ke saath fact registry mein store hote hain. Koi bhi decision lene se pehle Income Tax Department ki official website (incometax.gov.in) par current rules zaroor verify karein.",
      },
      {
        type: "paragraph",
        text: "Tax samajhna zaroori hai kyunki aapka 'gross return' aur 'post-tax return' bahut alag ho sakte hain. 8% FD interest par agar 30% slab ho, to post-tax ~5.6% — inflation 6% ke saath real return negative. Tax-efficient investing wealth ko significantly badha sakta hai.",
      },
      {
        type: "table",
        caption: "Direct vs indirect",
        headers: ["Type", "Examples", "Kaun bharta hai"],
        rows: [
          ["Direct", "Income tax, capital gains tax", "Seedha taxpayer"],
          ["Indirect", "GST, customs", "Consumer (price mein included)"],
          ["TDS", "Salary/interest/rent par deducted", "Payer deduct karta hai"],
        ],
      },
      {
        type: "heading",
        text: "Income tax basics",
      },
      {
        type: "paragraph",
        text: "India mein income tax slabs annual income par lagte hain (Old vs New regime choose kar sakte hain, rules verify karein). Salary, house property, capital gains, business aur other sources se income hoti hai. Standard deduction, Section 80C jaise deductions (Old regime) tax kam karte hain. Filing ITR compliance ke liye zaroori hai.",
      },
      {
        type: "heading",
        text: "Capital gains — investment ke liye important",
      },
      {
        type: "paragraph",
        text: "Jab aap asset bechkar profit kamaate hain to capital gains tax lagta hai. Short-term vs long-term holding period aur rates asset type par depend karte hain (equity, debt, property). Equity mutual funds aur stocks ke holding period aur rates debt/FD se different hain. Specific numbers official source se verify karein — ye lesson formula aur concept sikhata hai, exact rate nahi.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Tax harvesting (concept)",
        text: "Agar aapke kuch investments loss mein hain, to unhe bechkar (realize loss) profit wale investments ke against adjust kar sakte hain — isse taxable gain kam hota hai. Iske rules aur limits official sources se verify karein. Ye tax optimization ka basic idea hai (Phase 6 mein detail).",
      },
      {
        type: "formula",
        label: "Post-tax return",
        expression: "Post-tax return = Gross return × (1 − tax rate)",
        note: "Interest income usually slab rate par taxed hoti hai. Exact treatment verify karein.",
      },
      {
        type: "example",
        title: "FD vs equity taxation concept",
        lines: [
          "FD interest ₹50,000, slab 30% → tax ₹15,000, post-tax ₹35,000.",
          "Equity LTCG (holding > 1 year) par special rate + exemption limit (current rules verify).",
          "Isliye '8% FD' aur '8% equity' post-tax mein same nahi.",
        ],
        takeaway:
          "Return compare karte waqt tax aur holding period dono dekho. Effective post-tax return asli number hai.",
      },
      {
        type: "list",
        items: [
          "Har financial year ke end par apne capital gains/losses review karein.",
          "Tax-saving investments (80C etc.) ke terms lock-in samajhkar chunein.",
          "TDS deduct hua hai to ITR mein adjust/carry forward karein.",
          "Records (statements, dates, amounts) safe rakhein.",
        ],
      },
    ],
    whyItMatters:
      "Tax aapke returns ka silent partner hai. Ignore karne se aap galat investment choose kar sakte hain. Tax-aware investing — correct holding period, tax-efficient products, harvesting — long-term mein lakhs bacha sakta hai. Par galat/outdated tax info ka nuksaan bhi hota hai, isliye official source verification mandatory hai.",
    indianExamples: [
      {
        title: "Debt fund vs FD",
        text: "Debt MF aur FD ke taxation/holding rules different hain (verify current rules). Agar aap high slab mein hain, post-tax comparison aapka decision badal sakta hai.",
      },
      {
        title: "Equity LTCG",
        text: "Equity investments held long-term par special capital gains rate aur annual exemption (verify current limit). Isliye long-term holding tax-efficient ho sakti hai — par rules change hote hain.",
      },
    ],
    formulas: [
      { label: "Post-tax return", expression: "Gross × (1 − tax rate)" },
      { label: "Tax on interest", expression: "Interest × slab rate" },
      { label: "Net gain (capital)", expression: "Sale Price − Cost − Expenses − Applicable Tax" },
    ],
    steps: [
      { title: "1", detail: "Apni income type identify karein (salary, interest, capital gains)." },
      { title: "2", detail: "Applicable slab/rate official source se confirm karein." },
      { title: "3", detail: "Tax calculate karke post-tax return nikalein." },
      { title: "4", detail: "Investment comparison post-tax basis par karein." },
    ],
    simulator: { kind: "calculator", slug: "fd", title: "FD & Post-tax Return (illustrative)" },
    misconceptions: [
      {
        myth: "Tax sirf salary par lagta hai.",
        truth:
          "Interest, dividends, capital gains, rent — sab par tax rules hain. Investment returns par bhi tax lagta hai.",
      },
      {
        myth: "Tax articles/YouTube mein jo rate dikhe wo hamesha current hai.",
        truth:
          "Tax rates Budget ke saath badalte hain. Official Income Tax Department source se hi current rate confirm karein.",
      },
    ],
    practical:
      "Apne last ITR ya Form 26AS dekhein. Identify karein aapki income ke sources aur kitna TDS cut hua. Phir kisi ek investment ka post-tax return calculate karein.",
    takeaways: [
      "Direct tax aap par, indirect tax kharidari par.",
      "Tax gross return ko significantly kam kar sakta hai.",
      "Capital gains ka holding period aur rate matter karta hai.",
      "Tax rules official source se verify karein — muddatein note karein.",
      "Tax-aware investing long-term wealth badhata hai.",
    ],
    quiz: [
      {
        id: "tax-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Tax",
        question: "GST kis type ka tax hai?",
        options: [
          { id: "a", text: "Direct tax" },
          { id: "b", text: "Indirect tax" },
          { id: "c", text: "Capital gains tax" },
          { id: "d", text: "TDS" },
        ],
        correctOptionId: "b",
        explanation:
          "GST indirect tax hai — ye goods/services ke price mein included hota hai aur consumer bharta hai. Income tax direct tax hai.",
      },
      {
        id: "tax-q2",
        type: "truefalse",
        difficulty: "medium",
        topic: "Post-tax return",
        question: "Investment compare karte waqt gross return dekhna sufficient hai.",
        answer: false,
        explanation:
          "Tax aur holding period ke baad post-tax return alag ho sakta hai. Comparison hamesha post-tax basis par karein.",
      },
      {
        id: "tax-q3",
        type: "scenario",
        difficulty: "hard",
        topic: "Tax efficiency",
        question:
          "Aap high tax slab mein hain. Debt FD @8% aur ek tax-efficient option dono available hain. Kya sochna chahiye?",
        options: [
          { id: "a", text: "Sirf 8% dekhkar FD choose karein." },
          { id: "b", text: "Post-tax return aur holding period compare karein." },
          { id: "c", text: "Tax ignore karein." },
          { id: "d", text: "Sab cash rakhein." },
        ],
        correctOptionId: "b",
        explanation:
          "High slab mein FD interest par zyada tax lagega. Effective post-tax return aur holding period ke saath comparison karna zaroori hai — gross rate alone mislead karta hai.",
      },
    ],
    assignment:
      "incometax.gov.in se current slab/rates dekhein (effective date note karein). Apne ek FD ke interest par approx tax calculate karein. Post-tax return nikaalein aur inflation-adjust karein.",
    references: [
      { title: "Income Tax Department (official)", source: "Government of India", url: "https://www.incometax.gov.in" },
      { title: "Taxation of investments", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Capital gains (official)", source: "Income Tax Department", url: "https://www.incometax.gov.in" },
    ],
    status: "authored",
  },
  {
    id: "emergency-fund-and-liquidity",
    phaseId: "phase-1",
    order: 13,
    title: "Emergency Fund aur Liquidity",
    subtitle: "Crisis mein cash ka hona",
    durationMin: 17,
    level: "beginner",
    tags: ["emergency-fund", "liquidity", "safety"],
    objectives: [
      "Emergency fund kya hai aur kitna chahiye",
      "Liquidity ka matlab aur importance samjhein",
      "Emergency fund kahan rakhein",
      "Liquidity vs return trade-off samjhein",
    ],
    definition:
      "Emergency fund 3–6 mahine ke expenses ka liquid buffer hai jo job loss, medical emergency ya unexpected kharche mein kaam aata hai. Liquidity = asset ko jaldi, fair price par cash mein badalne ki ability.",
    sections: [
      {
        type: "paragraph",
        text: "Emergency fund aapki financial planning ka airbag hai. Iska kaam return dena nahi — **protection** dena hai. Agar job chali jaye ya medical emergency aaye, to aapko emergency mein high-interest loan ya loss-making investment sell nahi karna padega. Isliye ye fund liquid, safe aur accessible hona chahiye.",
      },
      {
        type: "table",
        caption: "Recommended buffer (guideline)",
        headers: ["Situation", "Months of expenses"],
        rows: [
          ["Single, stable job", "3–4 months"],
          ["Married, single income", "6 months"],
          ["Freelancer / variable income", "6–9 months"],
          ["Business owner / dependents", "9–12 months"],
        ],
      },
      {
        type: "formula",
        label: "Emergency fund target",
        expression: "Target = Monthly Essential Expenses × Months",
        note: "₹40,000 essential expenses × 6 = ₹2,40,000",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Emergency fund = investment nahi",
        text: "Emergency fund ko equity/mutual funds mein mat daalo — crisis ke waqt market gir sakta hai aur aapko loss mein bechna padega. Iska kaam safety hai, return nahi.",
      },
      {
        type: "heading",
        text: "Liquidity — kahan rakhein?",
      },
      {
        type: "table",
        caption: "Liquidity ladder",
        headers: ["Option", "Liquidity", "Notes"],
        rows: [
          ["Savings account", "Instant", "Lowest return"],
          ["Sweep/auto-sweep FD", "Instant/1 day", "Savings-like liquidity, FD-ish return"],
          ["Liquid mutual fund", "1–2 days", "Slight NAV risk, better return"],
          ["Overnight fund", "1 day", "Very low volatility"],
          ["Normal FD (premature)", "Same day with penalty", "Penalty on premature"],
        ],
      },
      {
        type: "example",
        title: "Rahul ka emergency fund",
        lines: [
          "Monthly essential expenses: ₹35,000. Target 6 months = ₹2,10,000.",
          "₹80,000 savings account + ₹1,30,000 auto-sweep FD.",
          "Job loss par 6 mahine tak bina debt ke survive kar sakta hai.",
          "Emergency ke baad fund ko dobara build karna priority.",
        ],
        takeaway:
          "Emergency fund ka size aapki stability determine karta hai. Bada buffer = kam stress, better decisions.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Build order",
        text: "1) ₹10–25k mini buffer, 2) high-interest debt pay, 3) full emergency fund, 4) long-term investing. Emergency fund ke bina investing risky hai.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Monthly essential expenses calculate karein." },
          { title: "2", detail: "Months (3–12) decide karein." },
          { title: "3", detail: "Target amount nikalein." },
          { title: "4", detail: "Liquid options mein park karein aur automatic top-up set karein." },
        ],
      },
    ],
    whyItMatters:
      "Emergency fund aapko financial decisions emotions se nahi, logic se lene deta hai. Iske bina ek medical bill ya job loss aapko credit card debt aur investment loss ke loop mein daal sakta hai. Ye wealth-building ka foundation hai, chahe iska return kam ho.",
    indianExamples: [
      {
        title: "Medical emergency",
        text: "Achanak ₹1.5 lakh ka hospital bill. Emergency fund na ho to personal loan @ 14% → ₹1.5 lakh ka total cost ₹1.7 lakh+. Fund ho to zero debt.",
      },
      {
        title: "Job loss 2020-style",
        text: "COVID layoffs ke waqt jinke paas 6-month buffer tha wo market girne par bhi investment bechne ko majboor nahi hue — unhe recovery ka benefit mila.",
      },
    ],
    formulas: [
      { label: "Emergency fund", expression: "Monthly Expenses × Months" },
      { label: "Months covered", expression: "Liquid Savings ÷ Monthly Expenses" },
    ],
    steps: [
      { title: "Example", detail: "Expenses ₹30,000/month, target 6 months." },
      { title: "Target", detail: "₹1,80,000." },
      { title: "Park", detail: "₹60k savings + ₹1.2L sweep FD." },
      { title: "Review", detail: "Har 6 mahine expenses badhne par target badhayein." },
    ],
    simulator: { kind: "calculator", slug: "emergency-fund", title: "Emergency Fund Calculator" },
    misconceptions: [
      {
        myth: "Emergency fund ko equity mein rakhna chahiye taaki return mile.",
        truth:
          "Emergency ke waqt market gir sakta hai. Emergency fund liquid aur safe hona chahiye — return secondary hai.",
      },
      {
        myth: "Ek hi fixed number sabke liye sahi hai.",
        truth:
          "Buffer aapki income stability, dependents aur expenses par depend karta hai. Freelancer ko zyada chahiye.",
      },
    ],
    practical:
      "Apne monthly essential expenses (rent, food, bills, EMI, insurance) add karein. 6 months ka target nikalein. Current liquid savings se compare karein aur shortfall ka monthly saving plan banayein.",
    takeaways: [
      "Emergency fund = 3–12 months of essential expenses.",
      "Uska kaam safety hai, return nahi.",
      "Liquid options: savings, sweep FD, liquid funds.",
      "Emergency fund ke bina investing risky hai.",
      "Income instability ke hisaab se buffer adjust karein.",
    ],
    quiz: [
      {
        id: "ef-q1",
        type: "numeric",
        difficulty: "easy",
        topic: "Emergency fund",
        question: "Monthly essential expenses ₹40,000, target 6 months. Fund size?",
        answer: 240000,
        tolerance: 1000,
        unit: "₹",
        explanation: "40,000 × 6 = ₹2,40,000. Simple multiplication, par ye aapka financial airbag hai.",
      },
      {
        id: "ef-q2",
        type: "mcq",
        difficulty: "easy",
        topic: "Liquidity",
        question: "Emergency fund ke liye sabse appropriate option kaunsa hai?",
        options: [
          { id: "a", text: "Small-cap equity fund" },
          { id: "b", text: "Real estate" },
          { id: "c", text: "Savings/sweep FD" },
          { id: "d", text: "Crypto" },
        ],
        correctOptionId: "c",
        explanation:
          "Emergency fund ko instant/1-day liquidity aur capital safety chahiye. Savings/sweep FD best fit hai. Equity/crypto/real estate volatile ya illiquid hain.",
      },
      {
        id: "ef-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "Emergency fund",
        question: "Freelancer ko employee se usually zyada emergency fund chahiye.",
        answer: true,
        explanation:
          "Freelance income variable aur less predictable hoti hai, isliye 6–9+ months ka buffer recommend kiya jaata hai.",
      },
    ],
    assignment:
      "Apne essential monthly expenses list karein. 6-month emergency fund target nikalein. Abhi kitna liquid hai compare karein, aur ek automatic monthly transfer plan likhein.",
    references: [
      { title: "Emergency fund & liquidity", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Financial safety", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "budgeting-and-saving-rate",
    phaseId: "phase-1",
    order: 14,
    title: "Budgeting aur Saving Rate",
    subtitle: "Kharch control, future secure",
    durationMin: 18,
    level: "beginner",
    tags: ["budget", "savings-rate", "frugality"],
    objectives: [
      "Budget banane ke methods samjhein",
      "Saving rate ko wealth ka engine samjhein",
      "Lifestyle inflation avoid karein",
      "Automation se discipline build karein",
    ],
    definition:
      "Budget = paise ka plan. Saving rate = income ka kitna hissa bacha kar invest kiya. Budget kharch control karta hai, saving rate wealth build karti hai.",
    sections: [
      {
        type: "paragraph",
        text: "Budget ka goal 'kharch kam karna' nahi, **paisa aapki priorities ke hisaab se allocate karna** hai. Achha budget restrictive nahi hota — wo aapko bataata hai ki kahan paisa ja raha hai aur kahan jana chahiye. Saving rate us budget ka sabse important output hai.",
      },
      {
        type: "table",
        caption: "Popular budgeting methods",
        headers: ["Method", "Idea", "Best for"],
        rows: [
          ["50/30/20", "Needs/Wants/Savings", "Beginners"],
          ["Zero-based", "Har rupee assign", "Detail lovers"],
          ["Pay yourself first", "Pehle invest, phir kharch", "Automation fans"],
          ["Envelope", "Category-wise cash limits", "Overspenders"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Automation > willpower",
        text: "Salary aate hi auto-debit SIP, sweep transfer aur bill autopay set karein. Jo decision automate hota hai, wo willpower par depend nahi karta. Discipline system se aati hai, motivation se nahi.",
      },
      {
        type: "heading",
        text: "Saving rate ka magic",
      },
      {
        type: "paragraph",
        text: "Saving rate badhane ka effect compounding se bhi powerful early years mein hota hai. Agar aap 20% se 40% savings rate par jaate hain, to aapka wealth timeline almost half ho sakta hai — kyunki zyada capital + zyada time dono milte hain. Isliye income badhne par pehla sawaal hona chahiye: 'saving rate badha sakta hoon?'",
      },
      {
        type: "formula",
        label: "Saving rate",
        expression: "Savings Rate = (Income − Expenses) ÷ Income × 100",
      },
      {
        type: "formula",
        label: "Monthly investable",
        expression: "Income − Fixed − Variable − EMI",
      },
      {
        type: "example",
        title: "Same income, different savings rate",
        lines: [
          "A: ₹60k income, ₹48k expenses → 20% saving = ₹12,000/mo.",
          "B: ₹60k income, ₹36k expenses → 40% saving = ₹24,000/mo.",
          "20 saal @ 12%: A ≈ ₹1.19 crore; B ≈ ₹2.38 crore.",
          "Same salary, double wealth — savings rate ne decide kiya.",
        ],
        takeaway:
          "Income badhana optional hai; saving rate badhana aapke control mein hai. Wahi biggest lever hai.",
      },
      {
        type: "heading",
        text: "Lifestyle inflation",
      },
      {
        type: "paragraph",
        text: "Lifestyle inflation = income badhne ke saath expenses bhi badhna, jisse saving rate flat rehti hai. ₹40k se ₹80k salary par rent, car aur gadgets bhi badh jaate hain. Isko rokne ke liye rule: **har increment ka kam se kam 50% savings/investment mein jaye**.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Last 3 months ke bank statements download karein.",
          "Expenses ko categories mein divide karein.",
          "Top 3 'leak' categories identify karein.",
          "Ek automation plan likhein (SIP, autopay, sweep).",
          "Saving rate ka monthly target set karein.",
        ],
      },
    ],
    whyItMatters:
      "Budget aapko batata hai ki paisa kis direction mein ja raha hai. Saving rate batati hai ki wealth kitni tezi se ban rahi hai. In dono ke bina log zyada kama kar bhi ameer nahi hote. Ye habits lifetime compounding ka base hain.",
    indianExamples: [
      {
        title: "Subscription creep",
        text: "Netflix + Spotify + cloud + gym + OTT = ₹3,000/month. 10 saal @ 12% = ₹6.9 lakh. Chhote recurring kharche bade opportunity cost ban jaate hain.",
      },
      {
        title: "Tier-2 advantage",
        text: "Metro mein ₹25k rent vs Tier-2 mein ₹8k — ₹17k/month ka difference SIP mein 20 saal @ 12% = ₹1.68 crore. Location choice ka financial impact huge hai.",
      },
    ],
    formulas: [
      { label: "Saving rate", expression: "(Income − Expenses)/Income × 100" },
      { label: "Annual savings", expression: "Monthly Savings × 12" },
    ],
    steps: [
      { title: "1", detail: "Income aur expenses track karein." },
      { title: "2", detail: "Saving rate nikalein." },
      { title: "3", detail: "Target 10% badhayein (realistic)." },
      { title: "4", detail: "Automate karein aur har quarter review karein." },
    ],
    simulator: { kind: "internal", slug: "savings-rate", title: "Savings Rate Simulator" },
    misconceptions: [
      {
        myth: "Budget matlab kharch kam karna, life enjoy na karna.",
        truth:
          "Budget prioritization hai — jo aapko important lage uspar kharch karein, wasteful par nahi. Achha budget guilt-free spending deta hai.",
      },
      {
        myth: "Income badhne se saving automatically badhegi.",
        truth:
          "Agar lifestyle bhi badhti hai to saving rate flat rehti hai. Income badhne par consciously saving rate badhana padta hai.",
      },
    ],
    practical:
      "Apni income ka 24-hour rule: salary aane ke 24 ghante ke andar SIP/transfer automate karein. 6 mahine baad savings rate compare karein.",
    takeaways: [
      "Budget = priorities ka plan.",
      "Saving rate wealth build karne ka main lever hai.",
      "Automation willpower se better hai.",
      "Lifestyle inflation saving rate ko rokta hai.",
      "Increment ka bada hissa invest karein.",
    ],
    quiz: [
      {
        id: "bud-q1",
        type: "numeric",
        difficulty: "easy",
        topic: "Saving rate",
        question: "Income ₹70,000, expenses ₹49,000. Saving rate? (%)",
        answer: 30,
        tolerance: 0.5,
        unit: "%",
        explanation: "Savings = 70,000 − 49,000 = ₹21,000. Saving rate = 21,000/70,000 = 30%.",
      },
      {
        id: "bud-q2",
        type: "mcq",
        difficulty: "medium",
        topic: "Budgeting",
        question: "Lifestyle inflation ka best solution kya hai?",
        options: [
          { id: "a", text: "Income badhne par expenses bhi badhao" },
          { id: "b", text: "Har increment ka bada hissa savings/investment mein daalo" },
          { id: "c", text: "Sab cash rakho" },
          { id: "d", text: "Loan lelo" },
        ],
        correctOptionId: "b",
        explanation:
          "Lifestyle inflation ko rokne ka practical tarika hai increment ka significant hissa savings/investment mein park karna — expenses ko salary ke saath proportionally na badhayein.",
      },
      {
        id: "bud-q3",
        type: "truefalse",
        difficulty: "easy",
        topic: "Automation",
        question: "Automatic SIP willpower se zyada reliable hai.",
        answer: true,
        explanation:
          "Automation decision ko emotion aur willpower se alag kar deta hai. Isliye financial discipline ke liye automation sabse effective tool hai.",
      },
    ],
    assignment:
      "Apne last month ke expenses 5 categories mein divide karein. Ek 'leak' category chunein aur 3 mahine ke liye 30% cut ka target set karein. Bachaya paisa SIP mein automate karein.",
    references: [
      { title: "Budgeting & saving", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Financial planning", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "financial-goals",
    phaseId: "phase-1",
    order: 15,
    title: "Financial Goal Setting",
    subtitle: "Plan ke bina paisa bhi bhatakta hai",
    durationMin: 19,
    level: "beginner",
    tags: ["goals", "planning", "sip", "targets"],
    objectives: [
      "SMART financial goals set karein",
      "Goals ko timeline aur amount se link karein",
      "Required monthly investment calculate karein",
      "Goal priority aur bucket strategy samjhein",
    ],
    definition:
      "Financial goal ek specific, measurable, time-bound target hai — jaise '5 saal mein ₹10 lakh down payment' — jiske liye planned monthly investment hoti hai.",
    sections: [
      {
        type: "paragraph",
        text: "'Mein ameer banna chahta hoon' goal nahi, wish hai. Goal tab hota hai jab usme amount, date aur purpose ho. Jaise: '3 saal mein ₹3 lakh emergency fund' ya '20 saal mein ₹1 crore retirement corpus'. Clear goal se required monthly investment calculate hoti hai aur progress track karna possible hota hai.",
      },
      {
        type: "table",
        caption: "SMART goals",
        headers: ["Element", "Matlab", "Example"],
        rows: [
          ["Specific", "Clear purpose", "Home down payment"],
          ["Measurable", "Amount", "₹10 lakh"],
          ["Achievable", "Realistic", "Income ke hisaab se"],
          ["Relevant", "Life priority", "Family home"],
          ["Time-bound", "Deadline", "5 saal"],
        ],
      },
      {
        type: "formula",
        label: "Goal amount (inflation adjusted)",
        expression: "Future Goal = Today's Cost × (1 + inflation)^years",
      },
      {
        type: "formula",
        label: "Required monthly SIP",
        expression: "SIP = Goal ÷ [((1+i)^n − 1)/i × (1+i)]",
        note: "i = monthly rate, n = months. Calculator se exact value nikaalein.",
      },
      {
        type: "example",
        title: "Home down payment goal",
        lines: [
          "Aaj ki requirement ₹10 lakh, 5 saal baad, inflation 6%.",
          "Future cost = 10,00,000 × 1.06^5 ≈ ₹13.38 lakh.",
          "Assumed return 10% → required SIP ≈ ₹17,200/month.",
          "Agar 15% return maane (unrealistic) to SIP kam dikhega — par return guarantee nahi. Conservative assumptions use karein.",
        ],
        takeaway:
          "Goal planning mein inflation + realistic return dono lagao. Aggressive return assumptions se goal 'achi' lagti hai par fail ho sakti hai.",
      },
      {
        type: "heading",
        text: "Bucket strategy",
      },
      {
        type: "paragraph",
        text: "Goals ko timeline ke hisaab se 3 buckets mein divide karein: **Short-term (0–3 saal)** — debt/liquid, capital protection. **Medium-term (3–7 saal)** — hybrid/debt mix. **Long-term (7+ saal)** — equity-heavy. Isse market crash short-term goals ko destroy nahi karta.",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Return assumptions",
        text: "Koi bhi return guaranteed nahi. Equity long-term mein 10–12% historical range de sakti hai, par individual years negative bhi ho sakte hain. Goal planning mein conservative (jaise 8–10% equity, 6–7% debt) use karein aur shortfall scenarios check karein. Past performance future guarantee nahi.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "Goal list banayein (short/medium/long)." },
          { title: "2", detail: "Har goal ka future cost inflation se nikalein." },
          { title: "3", detail: "Time horizon se asset class chunein." },
          { title: "4", detail: "Required SIP calculate karein aur automate karein." },
          { title: "5", detail: "Har 6–12 mahine progress review karein." },
        ],
      },
    ],
    whyItMatters:
      "Goals ke bina investing directionless ho jaati hai. Goal-based investing aapko batati hai kitna, kahan aur kitne time ke liye invest karna hai — aur market volatility mein discipline maintain karne mein help karti hai. Ye Phase 6 wealth planning ka base hai.",
    indianExamples: [
      {
        title: "Education goal",
        text: "Child education 15 saal baad ₹50 lakh (today) → inflation 8% se ~₹1.58 crore. Equity-heavy SIP 12% assumption par ~₹31,700/month. Return kam hua to shortfall.",
      },
      {
        title: "Retirement",
        text: "30 saal ki age, retirement 60 par, monthly expense today ₹40k. Inflation 6% se future expense ~₹2.3 lakh/month. Corpus requirement crore-plus — jaldi start karna critical.",
      },
    ],
    formulas: [
      { label: "Inflated goal", expression: "FV = PV(1+inflation)^t" },
      { label: "Required SIP", expression: "Goal ÷ annuity factor" },
      { label: "Progress", expression: "Current Value ÷ Goal Value × 100" },
    ],
    steps: [
      { title: "Example", detail: "Goal ₹25 lakh in 10 years, 6% inflation." },
      { title: "Inflate", detail: "25,00,000 × 1.06^10 ≈ ₹44.8 lakh." },
      { title: "SIP", detail: "At 10%, required ≈ ₹22,300/month." },
      { title: "Review", detail: "Agar SIP kam hai, timeline badhayein ya goal adjust karein." },
    ],
    simulator: { kind: "calculator", slug: "crore-goal", title: "₹1 Crore & Goal Calculator" },
    misconceptions: [
      {
        myth: "Goal ke liye aggressive return maan lena theek hai.",
        truth:
          "Aggressive assumptions se required SIP kam dikhta hai par shortfall risk badhta hai. Conservative return + buffer better hai.",
      },
      {
        myth: "Ek hi investment sab goals ke liye.",
        truth:
          "Short-term goal equity mein nahi hona chahiye. Har goal ka time horizon alag asset allocation maangta hai.",
      },
    ],
    practical:
      "Apne 3 goals likhein: short (1–3 yr), medium (3–7 yr), long (7+ yr). Har ek ka inflated amount aur required SIP calculate karein. Ek goal ke liye SIP aaj shuru karein.",
    takeaways: [
      "Goal = amount + date + purpose.",
      "Goals ko inflation-adjust karein.",
      "Required SIP conservative returns se calculate karein.",
      "Short/medium/long buckets alag allocations maangte hain.",
      "Regular review aur automation discipline dete hain.",
    ],
    quiz: [
      {
        id: "goal-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Goals",
        question: "Ek achha financial goal kaunsa hai?",
        options: [
          { id: "a", text: "Mein ameer banna chahta hoon" },
          { id: "b", text: "5 saal mein ₹10 lakh home down payment" },
          { id: "c", text: "Zyada paisa" },
          { id: "d", text: "Invest karna hai" },
        ],
        correctOptionId: "b",
        explanation:
          "SMART goal specific amount aur deadline deta hai — '5 saal mein ₹10 lakh'. Isse required SIP calculate ho sakti hai.",
      },
      {
        id: "goal-q2",
        type: "numeric",
        difficulty: "hard",
        topic: "Goal inflation",
        question: "Aaj ₹5 lakh goal, 10 saal baad, 7% inflation. Future cost (nearest ₹1 lakh)?",
        answer: 980000,
        tolerance: 60000,
        unit: "₹",
        explanation: "5,00,000 × (1.07)^10 ≈ ₹9,83,576. Goal ko inflation ke bina plan karna shortfall laata hai.",
      },
      {
        id: "goal-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "Goals",
        question: "Short-term goal ke liye equity-heavy portfolio best hai.",
        answer: false,
        explanation:
          "Short-term goals (0–3 saal) ke liye capital protection zaroori hai — debt/liquid. Equity short-term mein volatile hoti hai aur goal miss ho sakti hai.",
      },
    ],
    assignment:
      "Teen goals banayein (short/medium/long). Har goal ka inflated amount nikalein aur goal calculator se required SIP calculate karein. Ek goal ke liye aaj SIP setup ka plan likhein.",
    references: [
      { title: "Goal-based investing", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Financial planning", source: "AMFI Investor Education", url: "https://www.amfiindia.com/investor-corner" },
      { title: "Savings & investment", source: "RBI", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
];
