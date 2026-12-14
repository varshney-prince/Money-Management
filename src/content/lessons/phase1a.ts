import type { Lesson } from "@/types/content";

export const phase1a: Lesson[] = [
  {
    id: "what-is-money",
    phaseId: "phase-1",
    order: 1,
    title: "Money kaise kaam karta hai?",
    subtitle: "Barter se digital UPI tak",
    durationMin: 18,
    level: "beginner",
    tags: ["money", "basics", "rbi", "inflation"],
    objectives: [
      "Samjhein ki money actually kya hai aur kyun chahiye",
      "Money ke teen functions: medium of exchange, unit of account, store of value",
      "Samjhein ki ₹500 ka note khud koi value nahi rakhta — trust rakhta hai",
      "Samjhein ki inflation paise ki purchasing power kaise kam karti hai",
    ],
    definition:
      "Money ek universal 'medium of exchange' hai jo humein barter ki problem se bachata hai — aur saath hi value ko store aur measure karne ka tool deta hai.",
    sections: [
      {
        type: "paragraph",
        text: "Socho aapke paas 10 kg aloo hain aur aapko chawal chahiye. Barter system mein aapko aisa banda dhoondhna padega jiske paas chawal ho AUR jise aloo chahiye. Ye 'double coincidence of wants' problem hai — bahut inefficient. Money isko solve karta hai: aap aloo bech kar paise lo, phir paise se chawal kharido. Bas.",
      },
      {
        type: "paragraph",
        text: "Aaj ka ₹500 ka note ya UPI balance apne aap mein kuch 'kaam' ka nahi hai. Ek paper note ki printing cost uski value se bahut kam hoti hai. To value kahan se aayi? **Trust** se — government aur RBI ke promise se, aur is vishwas se ki baaki log bhi ise accept karenge. Isi liye money ko 'fiat money' kehte hain: value government ke order (fiat) aur public trust par based hai, gold par nahi.",
      },
      {
        type: "callout",
        variant: "info",
        title: "Money ke 3 functions",
        text: "1) Medium of exchange — khareedne ke liye. 2) Unit of account — cheezon ki keemat compare karne ke liye (₹ mein). 3) Store of value — aaj ki kamai kal use karne ke liye. Teesra function inflation se sabse zyada affect hota hai.",
      },
      {
        type: "term",
        term: "Fiat money",
        meaning:
          "Wo currency jiski value government ke legal tender declaration aur public trust par based ho, na ki kisi physical commodity (jaise gold) par.",
      },
      {
        type: "heading",
        text: "Paisa kahan se aata hai?",
      },
      {
        type: "paragraph",
        text: "India mein Reserve Bank of India (RBI) currency notes issue karta hai aur economy mein paisa (money supply) banks ke lending se bhi badhta hai. Jab aap bank mein deposit karte hain, bank uska ek hissa loan de deta hai — aur wahi paisa economy mein circulate hota hai. Isliye money supply aur interest rates RBI ki monetary policy se juda hua hai. (Details Phase 5 mein.)",
      },
      {
        type: "visual",
        visual: "asset-liability-flow",
        caption:
          "Paisa ek flow hai — income se expenses, phir bachat, phir assets. Har step par choice hoti hai.",
      },
      {
        type: "heading",
        text: "Purchasing power — asli baat",
      },
      {
        type: "paragraph",
        text: "Agar aapke paas ₹1,00,000 cash hai aur inflation 6% hai, to agle saal wahi ₹1,00,000 sirf ~₹94,340 ki cheezein khareed payega (aaj ki keemat mein). Cash 'safe' lagta hai, lekin inflation ke against wo slowly lose karta hai. Isi liye 'paisa bank mein pada hai' ka matlab 'paisa safe hai' nahi hota — real terms mein wo ghat raha ho sakta hai.",
      },
      {
        type: "formula",
        label: "Purchasing power (aaj ki keemat mein)",
        expression: "Aaj ki value = Amount ÷ (1 + inflation)^years",
        note: "₹1,00,000, 6% inflation, 5 saal → ₹1,00,000 ÷ (1.06)^5 ≈ ₹74,726",
      },
      {
        type: "callout",
        variant: "warning",
        title: "Common trap",
        text: "Log sochte hain 'cash mein risk nahi hota'. Cash mein market risk nahi hota, lekin **inflation risk** hota hai — aur wo guaranteed hai. Risk khatam nahi hota, sirf badalta hai.",
      },
      {
        type: "example",
        title: "Anjali ka ₹50,000",
        lines: [
          "Anjali ne ₹50,000 cash ghar mein rakhe. Us saal inflation 6% tha.",
          "Agle saal usi basket ki cheezein khareedne ke liye ₹53,000 chahiye.",
          "Uske ₹50,000 ki real purchasing power ≈ ₹47,170 ho gayi.",
          "Agar usne ₹50,000 FD mein 7% par rakhe hote, to ~₹53,500 bante — inflation ke baad bhi thoda real gain.",
        ],
        takeaway:
          "Cash mein 'rakhna' bhi ek decision hai — aur usually inflation ke against sabse mehnga decision.",
      },
    ],
    whyItMatters:
      "Agar aap money ko sirf 'notes' samjhenge to inflation aapko chupchap garib banata rahega. Money ko aapko ek tool samajhna hai jise ya to kharch karna hai, ya invest karke usse grow karna hai. Ye samajh hi poori wealth-building journey ki neev hai.",
    indianExamples: [
      {
        title: "UPI revolution",
        text: "2016 ke baad UPI ne payments ko itna easy bana diya ki ₹10 ka chai bhi digital ho gaya. Money ka 'medium of exchange' function technology se kitna powerful ho sakta hai, ye India ne duniya ko dikhaya.",
      },
      {
        title: "5% se 6% inflation",
        text: "Agar aapki savings account 3.5% interest degi aur inflation 6% hai, to aap real terms mein har saal ~2.5% lose kar rahe hain — chahe balance badhta dikhe.",
      },
    ],
    formulas: [
      {
        label: "Real value (purchasing power)",
        expression: "Real Value = Nominal ÷ (1 + inflation)^t",
      },
      {
        label: "Future cost",
        expression: "Future Cost = Today's Cost × (1 + inflation)^t",
      },
    ],
    steps: [
      {
        title: "Step 1 — Aaj ki keemat note karein",
        detail: "Maan lijiye aaj ek cheez ₹1,00,000 ki hai.",
      },
      {
        title: "Step 2 — Inflation rate chunein",
        detail: "Historical long-run India inflation ~5–7% ke aas-paas raha hai (exact numbers verify karein). Educational example ke liye 6% use karte hain.",
      },
      {
        title: "Step 3 — Formula lagayein",
        detail: "5 saal baad cost = 1,00,000 × (1.06)^5 = ₹1,33,823.",
      },
      {
        title: "Step 4 — Compare karein",
        detail: "Agar aapka paisa 6% se kam return de raha hai, to real terms mein aap peeche hain.",
      },
    ],
    simulator: { kind: "calculator", slug: "inflation", title: "Inflation & Purchasing Power Calculator" },
    misconceptions: [
      {
        myth: "Cash sabse safe hai kyunki uski value kabhi girti nahi.",
        truth:
          "Cash ka number same rehta hai, par uski purchasing power inflation se girti hai. 'Safe' sirf nominal hai, real nahi.",
      },
      {
        myth: "Paisa sirf note aur coin hota hai.",
        truth:
          "Aaj money digital bhi hai — bank balance, UPI, wallet. Value trust aur acceptance se aati hai, physical form se nahi.",
      },
    ],
    practical:
      "Aaj apne wallet aur bank balance ka total likhein. Phir socho: iska kitna hissa inflation se lose ho raha hai? Agli baar cash idle rakhne se pehle 'real return' sochna shuru karein.",
    takeaways: [
      "Money trust par chalta hai, na ki paper ki value par.",
      "Money ke 3 functions: exchange, measure, store of value.",
      "Inflation cash ki purchasing power ko chupchap kam karta hai.",
      "Cash mein market risk nahi, par inflation risk hota hai.",
      "'Idle cash' bhi ek financial decision hai.",
    ],
    quiz: [
      {
        id: "money-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Money basics",
        question: "Money ka kaunsa function inflation se sabse zyada affect hota hai?",
        options: [
          { id: "a", text: "Medium of exchange" },
          { id: "b", text: "Unit of account" },
          { id: "c", text: "Store of value" },
          { id: "d", text: "None of these" },
        ],
        correctOptionId: "c",
        explanation:
          "Store of value ka matlab hai aaj ki kamai ko future mein use karna. Inflation ke karan wahi paisa future mein kam cheezein khareedta hai — isliye store of value function sabse zyada hurt hota hai. Medium of exchange aur unit of account thode kam affect hote hain.",
      },
      {
        id: "money-q2",
        type: "truefalse",
        difficulty: "easy",
        topic: "Inflation",
        question: "Agar savings account 3% de raha hai aur inflation 6% hai, to real return positive hai.",
        answer: false,
        explanation:
          "Real return ≈ nominal − inflation = 3% − 6% = −3%. Number badh raha dikhega, par purchasing power ghat rahi hai. Real return negative hai.",
      },
      {
        id: "money-q3",
        type: "numeric",
        difficulty: "medium",
        topic: "Purchasing power",
        question:
          "₹1,00,000 aaj, inflation 10% p.a. — 2 saal baad aaj ki keemat mein kitna hoga? (rough, nearest ₹1000)",
        answer: 82600,
        tolerance: 700,
        unit: "₹",
        explanation:
          "Real value = 1,00,000 ÷ (1.10)^2 = 1,00,000 ÷ 1.21 ≈ ₹82,645. Isliye ~₹82,600. Inflation jitna high, cash ki value utni tezi se girti hai.",
      },
      {
        id: "money-q4",
        type: "scenario",
        difficulty: "medium",
        topic: "Money basics",
        question:
          "Ravi ke paas ₹2 lakh cash hai jo usne 3 saal ke liye 'safe' rakhna hai. Inflation 6% hai. Sabse sensible observation kya hai?",
        options: [
          { id: "a", text: "Cash perfect hai, koi risk nahi." },
          { id: "b", text: "Cash real terms mein ~₹34,000 ki purchasing power lose kar dega." },
          { id: "c", text: "Cash automatically inflation ke saath badhta hai." },
          { id: "d", text: "Inflation cash ko koi farak nahi karta." },
        ],
        correctOptionId: "b",
        explanation:
          "2,00,000 ÷ (1.06)^3 ≈ ₹1,67,924. Yaani ~₹32,000+ ki purchasing power chali jayegi. Cash 'number' same rehta hai, par real value girti hai — isliye emergency ke alawa idle cash mehnga padta hai.",
      },
    ],
    assignment:
      "Apne ghar ke 5 common monthly kharche (doodh, petrol, electricity, sabzi, internet) ki aaj ki keemat likhein. 6% inflation maan kar 10 saal baad ki estimated cost calculate karein. Note karein kitna difference aaya.",
    references: [
      { title: "RBI — Know the rupee / currency", source: "Reserve Bank of India", url: "https://www.rbi.org.in" },
      { title: "Inflation basics", source: "RBI / MoSPI", url: "https://www.mospi.gov.in" },
      { title: "Money & Banking", source: "NCERT Economics", note: "Class 12 Macro Economics" },
    ],
    status: "authored",
  },
  {
    id: "income-expenses-savings-investments",
    phaseId: "phase-1",
    order: 2,
    title: "Income, Expenses, Savings aur Investments",
    subtitle: "Paisa aata kahan hai, jaata kahan hai",
    durationMin: 16,
    level: "beginner",
    tags: ["budget", "income", "expenses", "savings"],
    objectives: [
      "Income, expense, savings aur investment ke beech ka difference clear karein",
      "Samjhein ki savings aur investment alag cheezein hain",
      "Cash flow statement apne liye banayein",
      "Samjhein ki 'savings rate' wealth ka sabse bada driver hai",
    ],
    definition:
      "Income = jo paisa aata hai. Expense = jo kharch hota hai. Savings = income − expense. Investment = savings ko aise asset mein lagana jo future mein badhe ya income de.",
    sections: [
      {
        type: "paragraph",
        text: "Sabse simple equation: **Income − Expenses = Savings**. Aur **Savings ko invest karna = Investment**. Bahut log yahan galti karte hain — bank mein pada paisa 'investment' nahi, wo 'savings' hai. Investment tab hoti hai jab paisa kisi aise asset mein jaata hai jo return generate karta hai (FD, mutual fund, stock, property).",
      },
      {
        type: "table",
        caption: "Char buckets",
        headers: ["Bucket", "Matlab", "Example"],
        rows: [
          ["Income", "Paisa andar aana", "Salary, freelance, rent, dividend"],
          ["Expense", "Paisa bahar jaana", "Rent, food, EMI, insurance premium"],
          ["Savings", "Income minus expense", "Bank balance, cash"],
          ["Investment", "Savings ko productive asset mein lagana", "SIP, FD, stocks, property"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Pay yourself first",
        text: "Sabse powerful habit: salary aane ke din hi pehle invest/SIP kar do, phir jo bacha usse kharch karo. 'Jo bachega wo invest karenge' usually fail hota hai.",
      },
      {
        type: "heading",
        text: "Ek example se samjhein",
      },
      {
        type: "example",
        title: "Rohan ka monthly cash flow",
        lines: [
          "Income: Salary ₹50,000 + freelance ₹5,000 = ₹55,000",
          "Expenses: Rent ₹12,000 + food ₹8,000 + transport ₹4,000 + EMI ₹6,000 + misc ₹5,000 = ₹35,000",
          "Savings = 55,000 − 35,000 = ₹20,000",
          "Rohan ₹15,000 SIP mein daalta hai + ₹5,000 emergency fund mein = investment + savings",
          "Savings rate = 20,000 ÷ 55,000 ≈ 36%",
        ],
        takeaway:
          "36% savings rate bahut strong hai. High savings rate aapko investment ke liye 'ammunition' deta hai — returns baad mein matter karte hain, pehle capital chahiye.",
      },
      {
        type: "visual",
        visual: "asset-liability-flow",
        caption: "Income → Expenses → Savings → Investments. Har step par conscious choice.",
      },
      {
        type: "heading",
        text: "Savings rate kyun sabse important hai?",
      },
      {
        type: "paragraph",
        text: "Shuru mein aapka investment return aapke savings se bahut chhota hota hai. ₹50,000 ke portfolio par 12% = ₹6,000 saal bhar mein. Lekin ₹15,000 mahine ka saving = ₹1,80,000 saal bhar mein. Isliye early stage par **savings rate** wealth ka biggest lever hai; baad mein compounding returns le leta hai.",
      },
      {
        type: "formula",
        label: "Savings rate",
        expression: "Savings Rate = (Income − Expenses) ÷ Income × 100%",
      },
      {
        type: "callout",
        variant: "info",
        title: "50-30-20 idea",
        text: "Ek popular starting framework: 50% needs, 30% wants, 20% savings/debt repayment. Ye rule nahi, guideline hai — India mein rent high hone se numbers adjust karne padte hain.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pehle apna total monthly income calculate karein (take-home, taxes ke baad).",
          "Fixed aur variable expenses alag karein.",
          "Savings rate nikalein.",
          "Har mahine kharch kam karne ka ek realistic target set karein.",
        ],
      },
    ],
    whyItMatters:
      "Wealth ka pehla step knowledge nahi, capital hai. Aur capital savings se banta hai. Agar savings rate low hai to best investment bhi aapko ameer nahi banayega. Isi liye expenses track karna aur savings rate badhana sabse pehla practical kaam hai.",
    indianExamples: [
      {
        title: "IT professional ka lifestyle inflation",
        text: "25 saal ki age mein ₹30k salary se ₹60k tak pahunchne par log rent badha dete hain, naya phone le lete hain, aur savings rate wahi rehta hai. Income double, savings zero growth — ye common trap hai.",
      },
      {
        title: "Joint family ka rent saving",
        text: "Kuch log ghar family ke saath rehkar ₹12,000 ka rent bacha sakte hain — ye direct savings rate badhata hai. Har situation alag, par structural costs sabse bada lever hote hain.",
      },
    ],
    formulas: [
      { label: "Savings", expression: "Savings = Income − Expenses" },
      { label: "Savings rate", expression: "% = Savings ÷ Income × 100" },
      { label: "Monthly investment capacity", expression: "Capacity = Income − Fixed Costs − Variable Costs" },
    ],
    steps: [
      { title: "Step 1", detail: "Bank statement se last 3 months ka total income nikalein." },
      { title: "Step 2", detail: "Har expense category ko add karein (rent, food, travel, bills, EMI, entertainment)." },
      { title: "Step 3", detail: "Savings = Income − Expenses. Savings rate % nikalein." },
      { title: "Step 4", detail: "Top 3 wasteful expenses identify karein aur target set karein." },
    ],
    simulator: { kind: "calculator", slug: "net-worth", title: "Net Worth & Cash Flow" },
    misconceptions: [
      {
        myth: "Bank mein paisa rakhna hi investment hai.",
        truth:
          "Bank balance savings hai. Investment tab hai jab wo asset return generate kare. Savings account inflation se usually haar jaata hai.",
      },
      {
        myth: "Wealth ke liye zyada income hi kaafi hai.",
        truth:
          "High income + high expenses = low savings. Savings rate decider hai, income sirf raw material. ₹40k par 30% saving > ₹1L par 0% saving.",
      },
    ],
    practical:
      "Aaj apni last month ki salary se total expenses subtract karein aur savings rate nikalein. Agar 20% se kam hai to ek category mein 10% cut ka target likhein.",
    takeaways: [
      "Income − Expenses = Savings; Savings invested = Investment.",
      "Savings aur investment alag hain.",
      "Savings rate early wealth ka biggest driver hai.",
      "Pay yourself first — pehle invest, phir kharch.",
      "Lifestyle inflation savings rate ko rok deta hai.",
    ],
    quiz: [
      {
        id: "ies-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Cash flow",
        question: "Agar income ₹60,000 aur expenses ₹45,000 hain, to savings rate kitna hai?",
        options: [
          { id: "a", text: "20%" },
          { id: "b", text: "25%" },
          { id: "c", text: "33%" },
          { id: "d", text: "15%" },
        ],
        correctOptionId: "b",
        explanation:
          "Savings = 60,000 − 45,000 = ₹15,000. Savings rate = 15,000 ÷ 60,000 = 25%. Simple formula, but sabse important metric.",
      },
      {
        id: "ies-q2",
        type: "truefalse",
        difficulty: "easy",
        topic: "Savings vs investment",
        question: "Savings account mein pada paisa inflation ke against real return de sakta hai.",
        answer: false,
        explanation:
          "Savings account rates usually inflation se kam hote hain. Number badhta hai par purchasing power ghatti hai — real return negative ho sakta hai.",
      },
      {
        id: "ies-q3",
        type: "scenario",
        difficulty: "medium",
        topic: "Behavior",
        question:
          "Priya ki salary ₹80,000 hai, expenses ₹70,000, aur wo sochti hai 'jo bachega invest karungi'. Best improvement kya hai?",
        options: [
          { id: "a", text: "Kuch mat badlo, savings automatically ho jayegi." },
          { id: "b", text: "Salary aane par pehle ₹10,000 auto-invest set karein, phir baaki kharch karein." },
          { id: "c", text: "Income badhne ka wait karein." },
          { id: "d", text: "Loan leke invest karein." },
        ],
        correctOptionId: "b",
        explanation:
          "'Jo bachega' approach mein usually kuch nahi bachta. Pay-yourself-first automate karna sabse reliable hai — investment decision ko pehle lein.",
      },
    ],
    assignment:
      "Pichhle mahine ka apna cash-flow statement banayein: income, har expense category, savings, investments. Savings rate nikalein aur ek aisa expense dhoondein jise 3 mahine tak 50% kam kiya ja sake.",
    references: [
      { title: "Budgeting basics", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Household finance", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "assets-liabilities-net-worth",
    phaseId: "phase-1",
    order: 3,
    title: "Assets, Liabilities aur Net Worth",
    subtitle: "Aap actually kitne ameer hain?",
    durationMin: 20,
    level: "beginner",
    tags: ["net-worth", "assets", "liabilities", "balance-sheet"],
    objectives: [
      "Asset aur liability ko cash-flow ke perspective se define karein",
      "Net worth calculate karna seekhein",
      "Samjhein ki expensive car 'asset' nahi hoti",
      "Apna personal balance sheet banayein",
    ],
    definition:
      "Net Worth = Total Assets − Total Liabilities. Ye aapki financial health ka sabse honest scorecard hai.",
    sections: [
      {
        type: "paragraph",
        text: "Accounting ki classic definition: asset = jiske aap owner ho aur jo value rakhta hai; liability = jo aapko dena hai. Lekin wealth-building ke liye ek aur useful lens hai: **asset wo hai jo aapke pocket mein paisa daalta hai, liability wo hai jo paisa nikaalta hai.** Yaani cash flow ke hisaab se.",
      },
      {
        type: "table",
        caption: "Do definitions",
        headers: ["Cheez", "Accounting view", "Cash-flow view"],
        rows: [
          ["Self-occupied house", "Asset", "Liability (EMI, maintenance paisa nikaalta hai)"],
          ["Rented flat", "Asset", "Asset (rent paisa daalta hai)"],
          ["Car", "Asset (value hai)", "Liability (petrol, insurance, depreciation)"],
          ["Gold", "Asset", "Asset (store of value, par income nahi)"],
          ["Credit card balance", "Liability", "Liability (high interest)"],
          ["Mutual fund", "Asset", "Asset (returns/income potential)"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "Car = status, not asset",
        text: "₹8 lakh ki car 5 saal mein ~₹4 lakh ki ho sakti hai (depreciation), aur petrol, insurance, servicing alag. Number ke hisaab se asset dikhti hai, cash-flow ke hisaab se liability hai. Isliye bas 'asset hai' bolke khush mat hoiye.",
      },
      {
        type: "heading",
        text: "Net worth kaise nikalte hain",
      },
      {
        type: "formula",
        label: "Net worth",
        expression: "Net Worth = (Cash + Investments + Property + Gold + Receivables) − (Loans + Credit Card + Dues)",
      },
      {
        type: "steps",
        items: [
          { title: "Step 1 — Assets list karein", detail: "Bank balance, FDs, mutual funds, stocks, EPF/PPF, gold, property (fair value), cash." },
          { title: "Step 2 — Liabilities list karein", detail: "Home loan outstanding, car loan, personal loan, credit card dues, education loan, borrowed money." },
          { title: "Step 3 — Subtract karein", detail: "Total assets − total liabilities = net worth." },
          { title: "Step 4 — Track karein", detail: "Har 3 mahine update karein. Rising net worth = strategy kaam kar rahi hai." },
        ],
      },
      {
        type: "example",
        title: "Sneha ka net worth",
        lines: [
          "Assets: Savings ₹80,000 + FD ₹2,00,000 + MF ₹3,50,000 + EPF ₹1,20,000 + Gold ₹1,50,000 = ₹9,00,000",
          "Liabilities: Car loan ₹2,50,000 + Credit card ₹30,000 = ₹2,80,000",
          "Net worth = 9,00,000 − 2,80,000 = ₹6,20,000",
          "Observation: Assets decent hain, par car loan ek depreciating asset ke liye hai — extra payment priority.",
        ],
        takeaway:
          "Net worth ek snapshot hai. Isse pata chalta hai aap 'kitne ameer' hain, cash flow se pata chalta hai aap 'kitne sustainable' hain.",
      },
      {
        type: "visual",
        visual: "asset-liability-flow",
        caption: "Assets paisa andar laate hain, liabilities paisa bahar. Net worth dono ka farq hai.",
      },
      {
        type: "callout",
        variant: "info",
        title: "High income ≠ high net worth",
        text: "₹2 lakh salary wala banda zero net worth ka ho sakta hai agar sab kharch aur EMI mein chala jaye. ₹50k wala bandi ₹30 lakh net worth bana sakta hai. Salary income hai; net worth wealth hai.",
      },
    ],
    whyItMatters:
      "Log apni financial progress salary se measure karte hain, par asli measure net worth hai. Do log same salary par ho sakte hain — ek ka net worth ₹50 lakh, doosre ka ₹5 lakh. Net worth track karna aapko dikhata hai ki aap actually build kar rahe hain ya sirf earn aur spend.",
    indianExamples: [
      {
        title: "Home loan reality",
        text: "₹60 lakh ka flat, ₹45 lakh loan. Accounting net worth = ₹15 lakh. Par EMI ₹40,000/month cash-flow liability hai. Agar property value girti hai to net worth negative bhi ho sakta hai.",
      },
      {
        title: "Gold as asset",
        text: "Indian families ke paas often ₹3–5 lakh ka gold hota hai. Ye net worth ka hissa hai aur crisis mein liquidity deta hai, par regular income nahi deta — asset hai, income-generating nahi.",
      },
    ],
    formulas: [
      { label: "Net worth", expression: "Net Worth = Σ Assets − Σ Liabilities" },
      { label: "Debt-to-asset ratio", expression: "Debt ÷ Assets" },
      { label: "Liquidity ratio", expression: "Liquid Assets ÷ Monthly Expenses" },
    ],
    steps: [
      { title: "1", detail: "Excel ya app mein do columns banayein: Assets aur Liabilities." },
      { title: "2", detail: "Har item ki aaj ki realistic value likhein (bought price nahi)." },
      { title: "3", detail: "Total nikalein aur subtract karein." },
      { title: "4", detail: "3 mahine baad dobara calculate karke compare karein." },
    ],
    simulator: { kind: "calculator", slug: "net-worth", title: "Net Worth Calculator" },
    misconceptions: [
      {
        myth: "Zyada salary = zyada wealth.",
        truth:
          "Wealth = assets minus liabilities. Salary sirf cash flow hai. Agar spending aur debt usse zyada hain to net worth negative bhi ho sakta hai.",
      },
      {
        myth: "Ghar lena hi sabse bada asset hai.",
        truth:
          "Self-occupied ghar value rakhta hai par income nahi deta aur EMI/maintenance cash nikaalta hai. Rented property asset hai; self-owned ghar accounting asset hai par cash-flow neutral/negative.",
      },
    ],
    practical:
      "Aaj apna personal balance sheet banayein. Net worth calculate karein. Agar debt-to-asset ratio 40% se zyada hai to debt reduction ko priority banaayein.",
    takeaways: [
      "Net worth = assets − liabilities.",
      "Cash-flow view: asset paisa daalta hai, liability nikaalta hai.",
      "Car aur self-occupied house accounting assets hain par cash-flow liabilities ho sakte hain.",
      "Net worth ko quarterly track karein.",
      "High income net worth nahi hoti — wealth build karni padti hai.",
    ],
    quiz: [
      {
        id: "aln-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Net worth",
        question: "Assets ₹15,00,000 aur liabilities ₹4,00,000 hain. Net worth?",
        options: [
          { id: "a", text: "₹19,00,000" },
          { id: "b", text: "₹11,00,000" },
          { id: "c", text: "₹4,00,000" },
          { id: "d", text: "₹15,00,000" },
        ],
        correctOptionId: "b",
        explanation: "Net worth = 15,00,000 − 4,00,000 = ₹11,00,000. Simple subtraction, lekin yahi aapki real financial position hai.",
      },
      {
        id: "aln-q2",
        type: "truefalse",
        difficulty: "medium",
        topic: "Assets",
        question: "Cash-flow perspective se car ko liability kaha ja sakta hai.",
        answer: true,
        explanation:
          "Car depreciation ke saath value girti hai aur petrol, insurance, maintenance cash nikaalte hain. Isliye cash-flow view se wo liability jaisi behave karti hai, chahe accounting mein asset ho.",
      },
      {
        id: "aln-q3",
        type: "scenario",
        difficulty: "medium",
        topic: "Decision",
        question:
          "Amit ke paas ₹5 lakh cash hai. Uska net worth badhane ke liye sabse sensible cash-flow move kya hai?",
        options: [
          { id: "a", text: "Cash ghar mein rakh do." },
          { id: "b", text: "Liability-free emergency fund + long-term investment allocation karein." },
          { id: "c", text: "₹5 lakh ki car le lein." },
          { id: "d", text: "Sab credit card bill ke liye rakh do without checking interest." },
        ],
        correctOptionId: "b",
        explanation:
          "Cash idle rakhna inflation se lose karta hai; car depreciating liability hai. Emergency fund secure karke baaki ko productive asset mein lagana net worth ko aage badhata hai.",
      },
    ],
    assignment:
      "Apna net worth statement banayein (all assets + liabilities). Phir identify karein: kaunse 3 liabilities sabse zyada interest kha rahe hain? Unhe pehle target karein.",
    references: [
      { title: "Personal balance sheet", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Financial planning", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "income-types",
    phaseId: "phase-1",
    order: 4,
    title: "Active, Passive aur Portfolio Income",
    subtitle: "Teen tarah ki kamai",
    durationMin: 17,
    level: "beginner",
    tags: ["income", "passive-income", "cashflow"],
    objectives: [
      "Active, passive aur portfolio income mein farq samjhein",
      "Samjhein ki passive income 'free money' nahi hoti",
      "Apni income diversify karne ke practical tarike jaanein",
      "Passive income ke liye required capital ka concept samjhein",
    ],
    definition:
      "Active income = time dekar kamana. Portfolio income = capital lagakar returns/interest/dividend kamana. Passive income = aisa system/business jo bina aapke daily time ke chalta rahe.",
    sections: [
      {
        type: "paragraph",
        text: "Teen buckets samajhna zaroori hai kyunki har bucket ka wealth-building mein role alag hai. **Active income** aapka time bechta hai — salary, freelance, consulting. Ismein ceiling hoti hai: 24 ghante hi hain. **Portfolio income** aapka paisa kaam karta hai — FD interest, dividends, mutual fund returns. **Passive income** aisa system hai jo aapke direct time ke bina chalta hai — rental property, digital product, micro-SaaS. Note: 'passive' ka matlab 'zero effort' nahi hota.",
      },
      {
        type: "table",
        caption: "Comparison",
        headers: ["Type", "Source", "Time needed", "Scalability"],
        rows: [
          ["Active", "Salary, freelance", "Daily/high", "Limited (24h)"],
          ["Portfolio", "Capital", "Low (monitor)", "High (capital-limited)"],
          ["Passive", "System/business", "Setup high, later low", "High"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "'Passive' ka sach",
        text: "Rental property passive nahi hoti — tenant, repairs, paperwork. Digital course bhi launch ke baad marketing chahiye. Real 'passive' income tab hoti hai jab system mature ho. Shuru mein effort lagta hai. Jo koi 'sirf ₹999 mein passive income' bole — red flag.",
      },
      {
        type: "visual",
        visual: "income-types",
        caption: "Active income time se, portfolio income capital se, passive income system se.",
      },
      {
        type: "heading",
        text: "Portfolio income ki maths",
      },
      {
        type: "paragraph",
        text: "Portfolio income capital aur yield ka product hai. Agar aapko ₹20,000/month chahiye aur investment 6% yield de rahi hai, to required capital = (20,000 × 12) ÷ 0.06 = ₹40,00,000. Agar yield 8% ho to ₹30,00,000. Yani income badhane ke do hi raste hain: **capital badhao ya yield badhao** (par zyada yield usually zyada risk laata hai).",
      },
      {
        type: "formula",
        label: "Capital required for monthly income",
        expression: "Capital = (Monthly Income × 12) ÷ Annual Yield",
        note: "₹20,000/month at 6% → (20,000×12)/0.06 = ₹40,00,000",
      },
      {
        type: "example",
        title: "Teen dost, teen strategies",
        lines: [
          "Aman: sirf salary (active). Job gaya to income zero.",
          "Bhavna: salary + SIP. 10 saal mein portfolio income ka base bana liya.",
          "Chirag: salary + rented garage + small digital product. Multiple income streams.",
          "Sabse resilient Bhavna aur Chirag hain — income sources diversified.",
        ],
        takeaway:
          "Single income source = single point of failure. Diversification sirf investments mein nahi, income streams mein bhi chahiye.",
      },
      {
        type: "list",
        items: [
          "Step 1: Active income ko maximize karein (skill, salary).",
          "Step 2: Savings ko portfolio income mein convert karein (SIP, FD, dividend stocks).",
          "Step 3: Long-term mein ek passive system explore karein (rent, product, business).",
          "Step 4: Har income stream ka time-to-rupee ratio track karein.",
        ],
      },
    ],
    whyItMatters:
      "Ek hi income source (job) par depend rehna risky hai. Layoff, health issue, ya industry change — sab ek hi waqt income zero kar sakte hain. Portfolio aur passive income aapko financial resilience dete hain aur eventually 'work optional' life possible karte hain.",
    indianExamples: [
      {
        title: "Tier-2 city rental",
        text: "₹15 lakh ke 1BHK se ₹8,000–10,000/month rent aa sakta hai (location dependent). Yield ~6–8% gross, par maintenance, vacancy aur tax ke baad kam. Passive nahi — semi-passive.",
      },
      {
        title: "Dividend portfolio",
        text: "₹10 lakh ko 3% dividend yield wale stable stocks mein lagane se ~₹30,000/year (~₹2,500/month) mil sakta hai. Capital safe nahi hota — stock price gir sakta hai.",
      },
    ],
    formulas: [
      { label: "Capital for income", expression: "Capital = (Monthly × 12) ÷ Yield" },
      { label: "Monthly income from capital", expression: "Income = Capital × Yield ÷ 12" },
      { label: "Portfolio income", expression: "Dividends + Interest + Rent + Distributions" },
    ],
    steps: [
      { title: "1 — Goal define karein", detail: "Kitni monthly passive income chahiye? Maan lijiye ₹20,000." },
      { title: "2 — Yield chunein", detail: "Conservative 5%, moderate 7%, aggressive 9% (educational estimates, guaranteed nahi)." },
      { title: "3 — Capital calculate karein", detail: "20,000×12 ÷ 0.07 ≈ ₹34.3 lakh." },
      { title: "4 — Plan banayein", detail: "Aaj se SIP karke is corpus tak kaise pahunchenge." },
    ],
    simulator: { kind: "calculator", slug: "passive-income", title: "Passive Income Calculator" },
    misconceptions: [
      {
        myth: "Passive income bilkul effort-free hoti hai.",
        truth:
          "Setup effort, capital, ya ongoing management chahiye. Rental mein tenant issues, digital product mein marketing. 'Passive' relative hai, absolute nahi.",
      },
      {
        myth: "High yield wala investment best passive income deta hai.",
        truth:
          "High yield usually high risk. 15% 'guaranteed' yield ka wada red flag hai. Capital preservation ke bina income bhi jaldi khatam ho sakti hai.",
      },
    ],
    practical:
      "Apni current income ke sources likhein. Agar sirf ek hai, to agle 6 mahine mein portfolio income ka ek chhota stream (jaise ₹2,000/month dividend/FD interest) build karne ka target set karein.",
    takeaways: [
      "Active = time, portfolio = capital, passive = system.",
      "Passive income setup effort maangti hai.",
      "Portfolio income = capital × yield.",
      "Preferred yield based on risk, not on promises.",
      "Multiple income streams resilience dete hain.",
    ],
    quiz: [
      {
        id: "it-q1",
        type: "mcq",
        difficulty: "easy",
        topic: "Income types",
        question: "FD se milne wala interest kis category mein aata hai?",
        options: [
          { id: "a", text: "Active income" },
          { id: "b", text: "Portfolio income" },
          { id: "c", text: "Passive business income" },
          { id: "d", text: "Windfall" },
        ],
        correctOptionId: "b",
        explanation:
          "FD interest capital (portfolio) se aata hai — isliye portfolio income. Active nahi (aap time nahi de rahe) aur pure passive business bhi nahi (system nahi, capital hai).",
      },
      {
        id: "it-q2",
        type: "numeric",
        difficulty: "medium",
        topic: "Passive income",
        question:
          "₹15,000/month income chahiye, yield 6% p.a. Required capital kitna hoga? (nearest ₹1 lakh)",
        answer: 3000000,
        tolerance: 100000,
        unit: "₹",
        explanation:
          "Capital = (15,000×12) ÷ 0.06 = 1,80,000 ÷ 0.06 = ₹30,00,000. Yield half karne se capital double ho jaata hai — isliye realistic yields maanna zaroori hai.",
      },
      {
        id: "it-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "Passive income",
        question: "Rental property bilkul passive income hai, koi effort nahi lagta.",
        answer: false,
        explanation:
          "Rental mein tenant finding, maintenance, repairs, paperwork aur vacancy risk hota hai. Isliye semi-passive kehna zyada sahi hai.",
      },
    ],
    assignment:
      "Apni income ke sources list karein. Har source ko active/portfolio/passive mein classify karein. Phir ek realistic passive/portfolio stream ka 12-month plan likhein.",
    references: [
      { title: "Income & cash flow", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
      { title: "Financial literacy", source: "RBI", url: "https://www.rbi.org.in/financialeducation" },
    ],
    status: "authored",
  },
  {
    id: "simple-interest",
    phaseId: "phase-1",
    order: 5,
    title: "Simple Interest",
    subtitle: "Interest ka sabse basic form",
    durationMin: 15,
    level: "beginner",
    tags: ["interest", "si", "fd", "loan"],
    objectives: [
      "Simple interest ka formula samjhein",
      "SI ko daily life examples par apply karein",
      "Samjhein ki SI aur compound interest kyun alag hain",
      "SI se loan cost calculate karein",
    ],
    definition:
      "Simple interest sirf original principal par calculate hota hai — har saal interest ka amount same rehta hai, interest par interest nahi milta.",
    sections: [
      {
        type: "paragraph",
        text: "Simple interest (SI) sabse seedha concept hai: aap principal (P) par rate (R) se time (T) tak interest kamaate hain. Interest sirf **original amount** par lagta hai — pichhle saal ke interest par nahi. Isliye har saal ki earning same rehti hai.",
      },
      {
        type: "formula",
        label: "Simple interest",
        expression: "SI = (P × R × T) ÷ 100",
        note: "P = principal, R = annual rate %, T = years. Total = P + SI",
      },
      {
        type: "example",
        title: "₹1,00,000 par 8% SI, 5 saal",
        lines: [
          "SI = (1,00,000 × 8 × 5) ÷ 100 = ₹40,000",
          "Total = 1,00,000 + 40,000 = ₹1,40,000",
          "Har saal exactly ₹8,000 interest — 5 saal tak same amount.",
        ],
        takeaway: "SI linear hai: 2x time = 2x interest. Compounding mein aisa nahi hota.",
      },
      {
        type: "visual",
        visual: "compound-vs-simple",
        caption: "SI straight line deta hai, CI curve. Shuru mein farq chhota, 10–15 saal mein bahut bada.",
      },
      {
        type: "heading",
        text: "Real life mein SI kahan milta hai?",
      },
      {
        type: "list",
        items: [
          "Kuch short-term personal loans",
          "Competitive exam maths problems",
          "Kuch informal/private loans",
          "Simple interest rate calculations for comparison",
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Kya bank FD SI deta hai?",
        text: "Most bank FDs **compound** interest deti hain (usually quarterly), SI nahi. Isliye FD ki advertised rate se zyada maturity mil sakti hai. Agar koi 'SI' FD deta hai to wo simple-interest deposit hai — read the fine print.",
      },
      {
        type: "steps",
        items: [
          { title: "1", detail: "P, R, T identify karein." },
          { title: "2", detail: "SI = (P × R × T) ÷ 100." },
          { title: "3", detail: "Total = P + SI." },
          { title: "4", detail: "Compare karein CI se — long term mein CI zyada deta hai." },
        ],
      },
    ],
    whyItMatters:
      "SI basics samajhna zaroori hai kyunki ye loans aur simple deposits ko compare karne ka foundation hai. Aur jab aap CI seekhenge, SI se contrast karne par compounding ka power clear hota hai — jo wealth-building ka core hai.",
    indianExamples: [
      {
        title: "Private loan",
        text: "Kisi ne ₹50,000 12% SI par 2 saal ke liye udhaar diya. SI = (50,000×12×2)/100 = ₹12,000. Total ₹62,000 wapas karna hoga.",
      },
      {
        title: "SI vs CI comparison",
        text: "₹1 lakh, 10%, 10 saal: SI = ₹2 lakh total. CI (yearly) = ₹2.59 lakh. Farq ₹59,000 — ye compounding ka 'interest on interest' hai.",
      },
    ],
    formulas: [
      { label: "Simple interest", expression: "SI = (P × R × T) ÷ 100" },
      { label: "Total amount", expression: "A = P + SI" },
      { label: "Rate", expression: "R = (SI × 100) ÷ (P × T)" },
    ],
    steps: [
      { title: "Example: loan cost", detail: "₹80,000 @ 15% SI for 1.5 years." },
      { title: "Calculate", detail: "SI = (80,000×15×1.5)/100 = ₹18,000." },
      { title: "Total", detail: "₹98,000 repay." },
      { title: "Compare", detail: "Same loan at 15% CI would cost more — always check which method is used." },
    ],
    simulator: { kind: "calculator", slug: "simple-interest", title: "Simple Interest Calculator" },
    misconceptions: [
      {
        myth: "Bank FD simple interest deti hai.",
        truth:
          "Most FDs quarterly compounding use karti hain, isliye effective return advertised rate se thoda zyada hota hai. SI sirf tab jab explicitly ho.",
      },
      {
        myth: "SI aur CI same hote hain short term mein bhi.",
        truth:
          "1 saal (annual compounding) mein same ho sakte hain, par 2+ saal mein CI zyada. Jitna lamba time, utna bada farq.",
      },
    ],
    practical:
      "Apne kisi loan ya deposit ka P, R, T nikalein aur SI calculate karein. Phir CI se compare karein — difference note karein.",
    takeaways: [
      "SI sirf principal par lagta hai.",
      "SI = P×R×T/100.",
      "SI linear hai, CI exponential.",
      "Most bank FDs CI use karti hain, SI nahi.",
      "Loan comparison mein method (SI vs CI) matter karta hai.",
    ],
    quiz: [
      {
        id: "si-q1",
        type: "numeric",
        difficulty: "easy",
        topic: "Simple interest",
        question: "₹50,000 @ 10% SI for 3 years. Total interest?",
        answer: 15000,
        tolerance: 50,
        unit: "₹",
        explanation: "SI = (50,000 × 10 × 3)/100 = ₹15,000. Har saal ₹5,000, teen saal mein ₹15,000.",
      },
      {
        id: "si-q2",
        type: "mcq",
        difficulty: "easy",
        topic: "Simple interest",
        question: "SI kaunsa curve banata hai jab time badhta hai?",
        options: [
          { id: "a", text: "Exponential curve" },
          { id: "b", text: "Straight line (linear)" },
          { id: "c", text: "U-shaped" },
          { id: "d", text: "Random" },
        ],
        correctOptionId: "b",
        explanation: "SI har saal same amount add karta hai — isliye linear/straight line. CI exponential curve banata hai.",
      },
      {
        id: "si-q3",
        type: "truefalse",
        difficulty: "medium",
        topic: "SI vs CI",
        question: "10 saal mein SI, CI se hamesha zyada return deta hai.",
        answer: false,
        explanation:
          "Ulta hai — CI mein interest par bhi interest milta hai, isliye long term mein CI zyada deta hai. SI sirf principal par lagta hai.",
      },
    ],
    assignment:
      "₹1,00,000 ko 8% SI par 5 saal ke liye calculate karein. Phir 8% CI (annual) se compare karein. Difference note karein aur samjhein kyun aaya.",
    references: [
      { title: "Interest calculation", source: "RBI Financial Education", url: "https://www.rbi.org.in/financialeducation" },
      { title: "Deposits", source: "SEBI Investor Education", url: "https://investor.sebi.gov.in" },
    ],
    status: "authored",
  },
];
