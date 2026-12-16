// Ohio Contractor Plumbing Exam Simulator — Ohio Contractor's Business & Law Bank (100 Questions)
// IDs 266–365 | Track: business-law | 2x Double-Set of Official 50-Item PSI/OCILB Blueprint:
//   Estimating & Bidding (16), Financial Management (12), Contract Management (10),
//   Insurance & Bonding (10), OSHA & Jobsite Safety (10), Personnel Regulations (10),
//   Tax Laws (10), Project Management (8), Licensing (OCILB) (6),
//   Business Organization (4), Mechanics' Lien Law (4)
// Sources: NASCLA Contractors Guide to Business, Law & Project Management (Ohio 4th Ed.),
//          ORC Ch. 4740, OAC Ch. 4101:16, ORC Ch. 1311, ORC 4113.61, ORC 153.12/.54,
//          ORC 2305.31, OAC 5703-9-14, Ohio BWC/ODJFS, OSHA 29 CFR 1904/1926

window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS.businessLaw = [
  // ============================================================
  // 1. ESTIMATING & BIDDING (16 questions: id 266–281)
  // ============================================================
  {
    id: 266,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Gross Margin vs. Markup",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "margin", "markup", "bidding"],
    question: "A plumbing contractor estimates total direct and indirect job costs at $60,000 and wants to achieve a 20% gross profit margin on the selling (bid) price. What must the bid price be?",
    options: [
      "$80,000",
      "$72,000",
      "$76,500",
      "$75,000"
    ],
    correct: 3,
    explanation: "To achieve a desired gross margin on the selling price, divide total cost by (1 − Margin%): $60,000 ÷ (1 − 0.20) = $60,000 ÷ 0.80 = $75,000. ($72,000 is a 20% markup on cost, which yields only a 16.67% margin on selling price).",
    reference: "NASCLA Ohio 4th Ed., Estimating & Bidding (Markup vs. Margin)"
  },
  {
    id: 267,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Gross Margin vs. Markup",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "margin", "markup"],
    question: "If a plumbing contractor applies a 25% markup on total estimated costs, what is the resulting gross profit margin as a percentage of the bid price?",
    options: [
      "15.0%",
      "20.0%",
      "22.5%",
      "25.0%"
    ],
    correct: 1,
    explanation: "Margin% = Markup% ÷ (1 + Markup%). With a 25% markup: 0.25 ÷ 1.25 = 0.20, or 20.0% of selling price (e.g., $100 cost × 1.25 = $125 bid; $25 profit ÷ $125 = 20.0%). Do not confuse markup on cost with margin on price.",
    reference: "NASCLA Ohio 4th Ed., Estimating & Bidding"
  },
  {
    id: 268,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Labor Burden",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "labor-burden", "payroll-taxes", "bwc"],
    question: "A journeyman plumber earns a base wage of $32.00 per hour. Employer payroll taxes and insurance total 7.65% FICA, 0.60% FUTA, 4.00% SUTA, 6.00% Ohio BWC workers' compensation, and 1.75% general liability. What is the burdened hourly labor cost?",
    options: [
      "$35.84 per hour",
      "$37.44 per hour",
      "$38.40 per hour",
      "$40.00 per hour"
    ],
    correct: 2,
    explanation: "Sum the burden percentages: 7.65% + 0.60% + 4.00% + 6.00% + 1.75% = 20.00%. Multiply base wage by (1 + 0.20): $32.00 × 1.20 = $38.40 per hour.",
    reference: "NASCLA Ohio 4th Ed., Estimating Labor Burden"
  },
  {
    id: 269,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Material Takeoff & Waste",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["estimating", "takeoff", "waste-factor"],
    question: "A project requires 400 net linear feet of Schedule 40 PVC pipe at $4.50 per foot. Including a 10% cutting and waste factor, what is the estimated material cost (before sales tax)?",
    options: [
      "$1,800",
      "$2,000",
      "$2,200",
      "$1,980"
    ],
    correct: 3,
    explanation: "Gross quantity with 10% waste = 400 ft × 1.10 = 440 ft (40 ft waste). Material cost = 440 ft × $4.50/ft = $1,980. (Omitting the waste factor gives the $1,800 distractor.)",
    reference: "NASCLA Ohio 4th Ed., Material Takeoff & Waste"
  },
  {
    id: 270,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Overhead Allocation",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "overhead", "direct-costs"],
    question: "A plumbing firm projects annual fixed home-office overhead of $180,000 and annual direct job costs of $1,200,000. Using a direct-cost allocation basis, what overhead percentage must be added to direct job costs?",
    options: [
      "10%",
      "12%",
      "15%",
      "20%"
    ],
    correct: 2,
    explanation: "Overhead Rate = Annual Home-Office Overhead ÷ Annual Direct Job Costs = $180,000 ÷ $1,200,000 = 0.15, or 15%. Adding 15% to each job's direct costs proportionally recovers fixed office overhead.",
    reference: "NASCLA Ohio 4th Ed., Overhead Allocation"
  },
  {
    id: 271,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Ohio Public Bid Guaranty",
    codeEdition: "NASCLA Ohio 4th Ed.; ORC 153.54",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 153.54 governs public improvement bid guaranties.",
    difficulty: "core",
    tags: ["bidding", "ohio-law", "bid-guaranty", "orc-153.54"],
    question: "Under Ohio Revised Code § 153.54 for state and local public improvement bids (excluding ODOT), what are the two statutory options for submitting a required bid guaranty?",
    options: [
      "A 5% bid bond OR a $1,000 personal check",
      "A 100% combined bond OR a 10% certified check/LOC",
      "A 25% bid bond OR a notarized corporate resolution",
      "A 50% performance bond OR proof of liability coverage"
    ],
    correct: 1,
    explanation: "Per ORC § 153.54, a public bidder must furnish either (1) a combined bid, performance, and payment bond for 100% of the bid amount, or (2) a certified check, cashier's check, or letter of credit equal to 10% of the bid (followed by 100% contract bonds upon award).",
    reference: "ORC § 153.54; NASCLA Ohio 4th Ed."
  },
  {
    id: 272,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Addenda",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["bidding", "addenda", "bid-documents"],
    question: "When an architect or owner issues written clarifications or drawing revisions during the bidding period before contract award, what are these documents called?",
    options: [
      "Change orders",
      "Addenda",
      "Field directives",
      "Shop drawing submittals"
    ],
    correct: 1,
    explanation: "Addenda are written modifications, clarifications, or interpretations issued to bidders during the bidding phase prior to contract execution. (Change orders modify a contract after award).",
    reference: "NASCLA Ohio 4th Ed., Bidding Documents"
  },
  {
    id: 273,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Unbalanced Bids",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["bidding", "unbalanced-bid", "schedule-of-values"],
    question: "What is an 'unbalanced bid' in construction estimating and why do owners frequently reject it?",
    options: [
      "A bid submitted late due to an arithmetic mistake",
      "A bid inflating early/high-quantity items to front-load cash",
      "A bid that accidentally omits taxes and insurance",
      "A lump-sum bid that excludes subcontractor pricing"
    ],
    correct: 1,
    explanation: "An unbalanced bid shifts disproportionate dollar values onto early schedule-of-values items or unit-price items expected to overrun. Public and private owners routinely reserve the right to reject materially unbalanced bids.",
    reference: "NASCLA Ohio 4th Ed., Bidding Practices"
  },
  {
    id: 274,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Estimating Methods",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["estimating", "unit-price", "conceptual"],
    question: "Which estimating and bidding method is best suited when exact work quantities (such as linear feet of rock trenching or underground utility replacement) cannot be precisely determined before bidding?",
    options: [
      "Unit-price bid",
      "Lump-sum bid without exclusions",
      "Completed-contract estimate",
      "Square-foot conceptual estimate"
    ],
    correct: 0,
    explanation: "Unit-price bids establish fixed prices per unit (e.g., per linear foot or cubic yard), allowing final payment to be reconciled fairly against actual measured field quantities.",
    reference: "NASCLA Ohio 4th Ed., Estimating Methods"
  },
  {
    id: 275,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Subcontractor Bid Evaluation",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["bidding", "subcontractors", "scope-gaps"],
    question: "Before incorporating the lowest subcontractor or supplier quote into a prime plumbing bid, what is the estimator's most critical step?",
    options: [
      "Verify scope completeness, exclusions, bond inclusion, taxes, and specification compliance ('bid leveling')",
      "Automatically accept the lowest dollar figure to win the award",
      "Add an arbitrary 50% contingency to the lowest quote",
      "Wait until after contract signing to check if permits or excavation were excluded"
    ],
    correct: 0,
    explanation: "A lower sub-quote often excludes vital scope items (excavation, pipe insulation, backflow testing, permits, or taxes). Bid leveling eliminates hidden scope gaps that would otherwise come out of the prime contractor's profit.",
    reference: "NASCLA Ohio 4th Ed., Evaluating Subcontractor Bids"
  },
  {
    id: 276,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Bid Mistakes",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["bidding", "bid-error", "withdrawal"],
    question: "Under general contract law and public bidding rules, when is a bidder most likely permitted to withdraw a bid after bid opening without forfeiting the bid bond?",
    options: [
      "Whenever the bidder realizes their profit margin was estimated too conservatively (error of judgment)",
      "Whenever material prices increase 60 days after award",
      "Whenever a subcontractor refuses to honor an oral price",
      "When an honest, non-negligent clerical or mathematical mistake of material magnitude is promptly reported before award"
    ],
    correct: 3,
    explanation: "Courts and public statutes distinguish between clerical/mathematical errors (e.g., dropping a zero or omitting a takeoff sheet) and errors in judgment (underestimating labor productivity). Promptly documented clerical mistakes may allow equitable bid withdrawal.",
    reference: "NASCLA Ohio 4th Ed., Bid Errors & Withdrawal"
  },
  {
    id: 277,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Allowances vs. Contingencies",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "allowance", "contingency"],
    question: "What is the difference between a 'cash allowance' specified in bid documents and a contractor's internal 'contingency'?",
    options: [
      "Both remain 100% the contractor's profit if unused",
      "Allowance = owner placeholder; contingency = contractor risk buffer",
      "Contingency is cost-plus only; allowances are lump-sum only",
      "Allowances cover labor burden while contingencies cover permits"
    ],
    correct: 1,
    explanation: "An owner-specified cash allowance covers an undefined item (such as specialty plumbing trim) and is adjusted up or down via change order based on actual cost. A contingency is an internal buffer for estimating uncertainties.",
    reference: "NASCLA Ohio 4th Ed., Allowances & Contingencies"
  },
  {
    id: 278,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Direct vs. Indirect Overhead",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["estimating", "general-conditions", "overhead"],
    question: "Which of the following is classified as a job-specific indirect (general conditions) cost rather than general home-office overhead?",
    options: [
      "Corporate annual CPA audit fees",
      "Main office receptionist's annual salary",
      "Jobsite temp toilets, dumpsters, and trailer utilities",
      "Company-wide marketing and website hosting"
    ],
    correct: 2,
    explanation: "Job-specific general conditions (site trailer, temp toilets, project dumpsters, permit fees, dedicated project superintendent) are tied to a single project, whereas corporate accounting, main office rent, and marketing are home-office general overhead.",
    reference: "NASCLA Ohio 4th Ed., Job Overhead vs. Home Office Overhead"
  },
  {
    id: 279,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Labor Productivity Estimate",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["estimating", "labor-hours", "productivity"],
    question: "A commercial plumbing estimate includes installing 120 identical lavatory trim assemblies at a historical production rate of 1.5 labor-hours each. At a burdened labor rate of $45.00 per hour, what is the estimated labor cost?",
    options: [
      "$5,400",
      "$6,750",
      "$8,100",
      "$10,800"
    ],
    correct: 2,
    explanation: "Total labor-hours = 120 fixtures × 1.5 hrs = 180 hours. Labor cost = 180 hrs × $45.00/hr = $8,100. (Multiplying 120 × $45 without the 1.5-hr production rate gives the $5,400 distractor.)",
    reference: "NASCLA Ohio 4th Ed., Estimating Labor"
  },
  {
    id: 280,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "ITB vs. RFP",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["bidding", "itb", "rfp", "procurement"],
    question: "How does a Request for Proposal (RFP) differ from a traditional Invitation to Bid (ITB)?",
    options: [
      "ITB allows post-bid price negotiation, while RFP forbids it",
      "An RFP is strictly prohibited on commercial projects",
      "ITB awards on lowest responsive price; RFP scores qualifications + price",
      "An ITB requires no architectural plans or specs"
    ],
    correct: 2,
    explanation: "Traditional sealed competitive bidding (ITB) awards to the lowest responsive and responsible bidder meeting specifications. An RFP invites negotiated proposals scored on technical qualifications, experience, schedule, and cost.",
    reference: "NASCLA Ohio 4th Ed., Bidding & Procurement"
  },
  {
    id: 281,
    track: "business-law",
    category: "Estimating & Bidding",
    subtopic: "Profit Calculation",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["estimating", "net-profit", "bidding"],
    question: "A contractor wins a fixed-price plumbing contract for $120,000. Actual direct job costs total $88,000 and allocated overhead is $20,000. What is the net profit in dollars and as a percentage of the contract price?",
    options: [
      "$12,000 (10.0%)",
      "$12,000 (13.6%)",
      "$32,000 (26.7%)",
      "$20,000 (16.7%)"
    ],
    correct: 0,
    explanation: "Net Profit = Contract Price − Direct Costs − Overhead = $120,000 − $88,000 − $20,000 = $12,000. As a percentage of contract price (revenue): $12,000 ÷ $120,000 = 10.0%.",
    reference: "NASCLA Ohio 4th Ed., Profit Analysis"
  },

  // ============================================================
  // 2. FINANCIAL MANAGEMENT (12 questions: id 282–293)
  // ============================================================
  {
    id: 282,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Balance Sheet Equation",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["financial", "balance-sheet", "accounting-equation"],
    question: "What is the fundamental accounting equation represented on a company's Balance Sheet?",
    options: [
      "Assets = Liabilities + Owner's Equity",
      "Assets + Liabilities = Net Profit",
      "Revenue − Expenses = Assets",
      "Current Assets − Inventory = Working Capital"
    ],
    correct: 0,
    explanation: "A balance sheet presents a snapshot of financial position using the fundamental equation: Assets = Liabilities + Owner's Equity (Net Worth).",
    reference: "NASCLA Ohio 4th Ed., Financial Management (Balance Sheet)"
  },
  {
    id: 283,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Current Ratio",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "current-ratio", "liquidity"],
    question: "A plumbing company has Current Assets of $180,000 and Current Liabilities of $120,000. What is its Current Ratio?",
    options: [
      "0.67",
      "1.25",
      "1.50",
      "2.00"
    ],
    correct: 2,
    explanation: "Current Ratio = Current Assets ÷ Current Liabilities = $180,000 ÷ $120,000 = 1.50 (1.5 to 1). Banks and surety underwriters commonly look for a current ratio of 1.25 or higher.",
    reference: "NASCLA Ohio 4th Ed., Financial Ratios"
  },
  {
    id: 284,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Quick Ratio",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "quick-ratio", "acid-test", "liquidity"],
    question: "A contractor has $40,000 in Cash, $80,000 in Accounts Receivable, $50,000 in Inventory, and $100,000 in Current Liabilities. What is the Quick (Acid-Test) Ratio?",
    options: [
      "0.80",
      "1.20",
      "1.50",
      "1.70"
    ],
    correct: 1,
    explanation: "The Quick Ratio excludes less-liquid inventory and prepaid expenses: Quick Ratio = (Cash + Accounts Receivable) ÷ Current Liabilities = ($40,000 + $80,000) ÷ $100,000 = 1.20.",
    reference: "NASCLA Ohio 4th Ed., Financial Ratios (Quick Ratio)"
  },
  {
    id: 285,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Working Capital",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["financial", "working-capital"],
    question: "If a plumbing contractor reports Current Assets of $210,000 and Current Liabilities of $135,000, what is the company's Working Capital?",
    options: [
      "$75,000",
      "$135,000",
      "$210,000",
      "$345,000"
    ],
    correct: 0,
    explanation: "Working Capital = Current Assets − Current Liabilities = $210,000 − $135,000 = $75,000. Working capital measures short-term liquidity available to fund ongoing payroll and material purchases.",
    reference: "NASCLA Ohio 4th Ed., Working Capital"
  },
  {
    id: 286,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Debt-to-Equity Ratio",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "debt-to-equity", "leverage"],
    question: "A mechanical contractor has Total Liabilities of $240,000 and Owner's Equity of $160,000. What is the Debt-to-Equity Ratio?",
    options: [
      "0.67",
      "1.00",
      "1.50",
      "2.50"
    ],
    correct: 2,
    explanation: "Debt-to-Equity Ratio = Total Liabilities ÷ Owner's Equity = $240,000 ÷ $160,000 = 1.50. Surety companies evaluate this ratio to assess financial leverage.",
    reference: "NASCLA Ohio 4th Ed., Financial Ratios"
  },
  {
    id: 287,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Break-Even Analysis",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "break-even", "overhead"],
    question: "A plumbing contractor has fixed annual overhead of $150,000 and averages a 25% gross profit margin on all jobs. What annual sales revenue is required to break even?",
    options: [
      "$187,500",
      "$450,000",
      "$600,000",
      "$750,000"
    ],
    correct: 2,
    explanation: "Break-Even Revenue = Fixed Overhead ÷ Gross Margin % = $150,000 ÷ 0.25 = $600,000 (check: $600,000 × 25% = $150,000). Do not multiply $150,000 × 1.25 ($187,500) or divide by 0.75.",
    reference: "NASCLA Ohio 4th Ed., Break-Even Analysis"
  },
  {
    id: 288,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Percentage-of-Completion Accounting",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "accounting", "percentage-of-completion"],
    question: "Under the Percentage-of-Completion accounting method (cost-to-cost basis), a $500,000 contract has $400,000 total estimated cost. If $240,000 of costs are incurred by year-end, how much revenue should be recognized?",
    options: [
      "$240,000",
      "$250,000",
      "$300,000",
      "$400,000"
    ],
    correct: 2,
    explanation: "Percent complete = $240,000 ÷ $400,000 = 60%. Revenue recognized = 60% × $500,000 = $300,000 (giving $60,000 recognized gross profit to date).",
    reference: "NASCLA Ohio 4th Ed., Construction Accounting Methods"
  },
  {
    id: 289,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Overbilling vs. Underbilling",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["financial", "wip", "overbilling", "balance-sheet"],
    question: "On a Work-in-Progress (WIP) schedule, how is 'overbilling' (billings in excess of costs and estimated earnings) classified on the Balance Sheet?",
    options: [
      "As Immediate Net Profit on the Income Statement",
      "As Owner's Equity",
      "As a Current Asset",
      "As a Current Liability"
    ],
    correct: 3,
    explanation: "When a contractor bills ahead of earned progress, the unearned excess represents work still owed to the owner and must be recorded as a Current Liability (Billings in Excess of Costs and Estimated Earnings).",
    reference: "NASCLA Ohio 4th Ed., WIP & Financial Statements"
  },
  {
    id: 290,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Cash vs. Accrual Accounting",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["financial", "accrual", "cash-basis"],
    question: "Under the accrual method of accounting, when are revenues and expenses recorded?",
    options: [
      "Only when cash actually enters or leaves the bank account",
      "When revenues are earned and expenses are incurred",
      "Only upon final completion of the entire project",
      "Only when annual federal tax returns are filed"
    ],
    correct: 1,
    explanation: "Accrual accounting matches revenues to the period in which work is performed/earned and expenses to the period incurred, giving a more accurate picture of profitability than cash-basis accounting.",
    reference: "NASCLA Ohio 4th Ed., Accounting Methods"
  },
  {
    id: 291,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Financial Statements",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["financial", "income-statement", "balance-sheet"],
    question: "What is the primary distinction between an Income Statement (Profit & Loss) and a Balance Sheet?",
    options: [
      "An Income Statement reports financial performance over a period of time, whereas a Balance Sheet shows financial position at a specific point in time",
      "A Balance Sheet lists only cash transactions, whereas an Income Statement lists assets and liabilities",
      "An Income Statement is prepared only for banks, while a Balance Sheet is for IRS payroll",
      "There is no difference; both show identical accounts"
    ],
    correct: 0,
    explanation: "The Income Statement summarizes revenues, direct costs, overhead, and net profit over a time period (month, quarter, or year), while the Balance Sheet captures assets, liabilities, and equity at a single date.",
    reference: "NASCLA Ohio 4th Ed., Financial Statements"
  },
  {
    id: 292,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Bad Debt Impact",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["financial", "accounts-receivable", "bad-debt"],
    question: "A plumbing contractor averages a 5% net profit margin. If a customer defaults on a $2,000 invoice, how much additional sales revenue must the contractor generate just to recover the lost $2,000?",
    options: [
      "$10,000",
      "$20,000",
      "$40,000",
      "$100,000"
    ],
    correct: 2,
    explanation: "Sales Required = Loss ÷ Net Profit Margin % = $2,000 ÷ 0.05 = $40,000 in new revenue (check: $40,000 × 5% = $2,000 net profit needed to offset the bad debt).",
    reference: "NASCLA Ohio 4th Ed., Accounts Receivable & Cash Management"
  },
  {
    id: 293,
    track: "business-law",
    category: "Financial Management",
    subtopic: "Retainage Accounting",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["financial", "retainage", "assets"],
    question: "When an owner withholds retainage from progress billing on an ongoing commercial plumbing contract, how is that retainage recorded on the contractor's Balance Sheet?",
    options: [
      "As a bad debt expense",
      "As Retainage Receivable (an Asset)",
      "As Retainage Payable (a Liability)",
      "It is omitted from accounting records until collected"
    ],
    correct: 1,
    explanation: "Money earned by the contractor but withheld until project completion is an asset owed to the contractor—recorded as Retainage Receivable—though it is unavailable as immediate operating cash.",
    reference: "NASCLA Ohio 4th Ed., Financial Management"
  },

  // ============================================================
  // 3. CONTRACT MANAGEMENT (10 questions: id 294–303)
  // ============================================================
  {
    id: 294,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Elements of a Valid Contract",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["contracts", "offer", "acceptance", "consideration"],
    question: "Which set lists the essential legal elements required to form a valid, enforceable construction contract?",
    options: [
      "Notarization, performance bond, blueprint stamp, and deposit",
      "Offer and acceptance (mutual assent), consideration, competent parties, and a lawful purpose",
      "A 10-page printed form, attorney signature, and county recording",
      "Bid bond, unit-price schedule, and retainage clause"
    ],
    correct: 1,
    explanation: "A binding contract requires mutual agreement (offer and acceptance), valid consideration (exchange of value), legal capacity of the parties, and a lawful subject matter/purpose.",
    reference: "NASCLA Ohio 4th Ed., Contract Elements"
  },
  {
    id: 295,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Contract Types",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["contracts", "gmp", "cost-plus"],
    question: "Which contract pricing structure reimburses the contractor for actual job costs plus a fee, while protecting the owner with an upper price ceiling?",
    options: [
      "Pure Time-and-Materials contract",
      "Cost-Plus with a Guaranteed Maximum Price (GMP)",
      "Lump-Sum contract",
      "Unit-Price contract"
    ],
    correct: 1,
    explanation: "A Cost-Plus with Guaranteed Maximum Price (GMP) contract caps the owner's maximum financial exposure; costs exceeding the GMP are absorbed by the contractor unless expanded via valid change orders.",
    reference: "NASCLA Ohio 4th Ed., Contract Types"
  },
  {
    id: 296,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Ohio Prompt Payment Act",
    codeEdition: "NASCLA Ohio 4th Ed.; ORC 4113.61",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 4113.61 governs prompt payment on private commercial and public subcontracts.",
    difficulty: "core",
    tags: ["contracts", "ohio-law", "prompt-pay", "orc-4113.61"],
    question: "Under Ohio's Prompt Payment Act (ORC § 4113.61), within how many calendar days after receiving payment from the owner (or upstream tier) must a contractor pay its subcontractors and material suppliers for undisputed work?",
    options: [
      "5 calendar days",
      "10 calendar days",
      "15 calendar days",
      "30 calendar days"
    ],
    correct: 1,
    explanation: "Per ORC § 4113.61, a contractor or subcontractor must pay its lower-tier subcontractors, laborers, and material suppliers within 10 calendar days after receipt of payment from the owner or upstream contractor.",
    reference: "ORC § 4113.61; NASCLA Ohio 4th Ed."
  },
  {
    id: 297,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Ohio Prompt Payment Penalty",
    codeEdition: "NASCLA Ohio 4th Ed.; ORC 4113.61",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 4113.61 imposes statutory interest and attorney fee recovery.",
    difficulty: "core",
    tags: ["contracts", "ohio-law", "prompt-pay", "interest"],
    question: "Under ORC § 4113.61, what annual statutory interest rate applies (starting on the 11th day) when a contractor fails without good-faith cause to timely pay a subcontractor after receiving owner funds?",
    options: [
      "6% per annum",
      "10% per annum",
      "12% per annum",
      "18% per annum"
    ],
    correct: 3,
    explanation: "Per ORC § 4113.61(A)(1), unjustified late payments incur statutory interest of 18% per annum beginning on the 11th calendar day, plus potential recovery of reasonable attorney's fees and court costs.",
    reference: "ORC § 4113.61; NASCLA Ohio 4th Ed."
  },
  {
    id: 298,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Ohio Public Retainage",
    codeEdition: "ORC 153.12 (Amended by Ohio HB 96, eff. Sept 30, 2025)",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 153.12 was updated Sept 30, 2025 (HB 96) from 8%-for-first-50% to a flat 4% max retainage.",
    difficulty: "advanced",
    tags: ["contracts", "ohio-law", "retainage", "orc-153.12"],
    question: "Under Ohio Revised Code § 153.12 as amended by HB 96 (for public improvement contracts executed on or after September 30, 2025), what is the maximum labor retainage percentage permitted throughout the project?",
    options: [
      "4% maximum (replacing the legacy 8%-for-first-50% formula)",
      "10% for the entire project",
      "15% until final completion",
      "2% maximum"
    ],
    correct: 0,
    explanation: "Effective September 30, 2025 (HB 96), ORC § 153.12 caps public project labor retainage at a flat 4% maximum for the entire contract duration (at least 96% progress payments), replacing the older 8%-on-first-50% structure.",
    reference: "ORC § 153.12 (Ohio HB 96)"
  },
  {
    id: 299,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Ohio Anti-Indemnity Statute",
    codeEdition: "ORC 2305.31; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 2305.31 voids construction sole-negligence indemnity clauses.",
    difficulty: "advanced",
    tags: ["contracts", "ohio-law", "indemnity", "orc-2305.31"],
    question: "Under Ohio's construction anti-indemnity statute (ORC § 2305.31), what type of indemnification clause in a construction contract is void and unenforceable as against public policy?",
    options: [
      "A clause requiring a subcontractor to cover its own negligence",
      "A clause indemnifying another party for that party's sole negligence",
      "A clause requiring commercial general liability insurance",
      "A clause requiring liquidated damages for late completion"
    ],
    correct: 1,
    explanation: "Per ORC § 2305.31, construction contract provisions purporting to indemnify a party (promisee) for bodily injury or property damage caused by that party's own sole negligence are void as against Ohio public policy.",
    reference: "ORC § 2305.31; NASCLA Ohio 4th Ed."
  },
  {
    id: 300,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Change Orders",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["contracts", "change-order", "scope"],
    question: "When an owner requests extra plumbing work beyond the original contract scope during construction, what should the contractor do before performing the extra work?",
    options: [
      "File a mechanics' lien before starting the extra work",
      "Perform the work immediately based on verbal assurances and bill later",
      "Record the extra work only in a daily field log",
      "Execute a written Change Order specifying the scope change, agreed price/method, and any schedule time extension"
    ],
    correct: 3,
    explanation: "Performing extra work without a signed written Change Order (or written Construction Change Directive where authorized by contract) frequently results in nonpayment disputes because contracts typically prohibit payment for unauthorized oral extras.",
    reference: "NASCLA Ohio 4th Ed., Change Orders"
  },
  {
    id: 301,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Liquidated Damages",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["contracts", "liquidated-damages", "delays"],
    question: "Under what condition is a 'liquidated damages' clause (e.g., $500 per calendar day of delay) enforceable in a construction contract?",
    options: [
      "Whenever it is large enough to punish the contractor severely",
      "When actual damages are hard to quantify and the rate is a fair estimate",
      "Only if no completion date is specified in the contract",
      "Only on residential service repairs under $5,000"
    ],
    correct: 1,
    explanation: "Courts enforce liquidated damages when actual damages are difficult to calculate in advance and the stated sum is a reasonable forecast of harm. If intended strictly as punishment, it is struck down as an unenforceable penalty.",
    reference: "NASCLA Ohio 4th Ed., Liquidated Damages"
  },
  {
    id: 302,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Differing Site Conditions",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["contracts", "differing-site-conditions", "subsurface"],
    question: "During trenching for a building sewer, a contractor hits massive solid granite bedrock that was omitted from the owner's geotechnical soil boring report provided in the bid documents. What type of claim is this?",
    options: [
      "Type I Differing Site Condition",
      "Force Majeure weather delay",
      "Implied warranty of fitness",
      "Cardinal breach by the subcontractor"
    ],
    correct: 0,
    explanation: "A Type I Differing Site Condition occurs when actual subsurface or latent physical conditions differ materially from those represented in the contract documents. (Type II involves unknown, unusual conditions differing from normal trade expectations).",
    reference: "NASCLA Ohio 4th Ed., Differing Site Conditions"
  },
  {
    id: 303,
    track: "business-law",
    category: "Contract Management",
    subtopic: "Substantial Completion",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["contracts", "substantial-completion", "warranty"],
    question: "What milestone occurs when construction is sufficiently complete in accordance with contract documents so that the owner can occupy or utilize the building for its intended use?",
    options: [
      "Notice of Furnishing",
      "Notice to Proceed",
      "Bid Opening",
      "Substantial Completion"
    ],
    correct: 3,
    explanation: "Substantial Completion marks beneficial occupancy, normally triggers commencement of contractor warranty periods, shifts property insurance responsibility, and leaves only minor punchlist items for Final Completion.",
    reference: "NASCLA Ohio 4th Ed., Contract Completion"
  },

  // ============================================================
  // 4. INSURANCE & BONDING (10 questions: id 304–313)
  // ============================================================
  {
    id: 304,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Ohio Workers' Compensation (BWC)",
    codeEdition: "NASCLA Ohio 4th Ed.; ORC Ch. 4123",
    ohioAmendment: false,
    ohioNote: "Ohio-specific: Ohio is one of four monopolistic state-fund workers' compensation states.",
    difficulty: "foundational",
    tags: ["insurance", "ohio-law", "bwc", "workers-comp"],
    question: "Because Ohio operates a monopolistic workers' compensation system, where must an Ohio plumbing contractor with employees purchase standard statutory workers' compensation coverage?",
    options: [
      "From any licensed private casualty insurer",
      "Through the federal OSHA regional office",
      "Workers' compensation is optional for commercial subcontractors",
      "Directly through the Ohio Bureau of Workers' Compensation (BWC)"
    ],
    correct: 3,
    explanation: "Ohio is a monopolistic workers' compensation state: private insurance carriers are prohibited from writing standard Ohio workers' comp policies. Employers must maintain active coverage directly through the Ohio BWC.",
    reference: "ORC Ch. 4123; NASCLA Ohio 4th Ed. (Workers' Compensation)"
  },
  {
    id: 305,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Experience Modification Rate (EMR)",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["insurance", "emr", "workers-comp"],
    question: "A plumbing contractor has a workers' compensation Experience Modification Rate (EMR) of 0.80 compared to the industry baseline of 1.00. What does an EMR of 0.80 indicate?",
    options: [
      "A 20% worse-than-average claim history resulting in a surcharge",
      "A better-than-average safety and claims record yielding a 20% premium discount",
      "An 80% surcharge on general liability insurance",
      "Coverage applies to only 80% of employees"
    ],
    correct: 1,
    explanation: "An EMR of 1.00 represents the industry average. An EMR below 1.00 (such as 0.80) rewards fewer/lower claims with reduced premiums, while an EMR above 1.00 increases premiums and can disqualify contractors from prequalification.",
    reference: "NASCLA Ohio 4th Ed., Workers' Compensation EMR"
  },
  {
    id: 306,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Occurrence vs. Claims-Made CGL",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["insurance", "cgl", "occurrence", "claims-made"],
    question: "How does an 'occurrence' Commercial General Liability (CGL) policy differ from a 'claims-made' policy?",
    options: [
      "Occurrence triggers when damage occurs; claims-made triggers when reported",
      "Claims-made covers real property while occurrence covers only commercial auto",
      "Occurrence policies always exclude products and completed operations claims",
      "There is no difference in how coverage triggers work between the two"
    ],
    correct: 0,
    explanation: "An occurrence policy responds based on when the bodily injury or property damage actually occurred, even if the lawsuit is filed years later after the policy expires. A claims-made policy requires the claim to be made and reported during the active policy (or tail) period.",
    reference: "NASCLA Ohio 4th Ed., Commercial General Liability"
  },
  {
    id: 307,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Completed Operations Coverage",
    codeEdition: "NASCLA Ohio 4th Ed.; OAC 4101:16-2-09",
    ohioAmendment: false,
    ohioNote: "Ohio OCILB explicitly requires $500,000 CGL including completed operations.",
    difficulty: "foundational",
    tags: ["insurance", "cgl", "completed-operations", "ocilb"],
    question: "A concealed solder joint fails six months after a commercial plumbing installation is finished and accepted by the owner, flooding the ceiling below. Which liability endorsement specifically responds to post-completion claims?",
    options: [
      "Builders' Risk coverage",
      "Hired and Non-Owned Auto coverage",
      "Products and Completed Operations coverage",
      "Bid bond coverage"
    ],
    correct: 2,
    explanation: "Products and Completed Operations liability coverage (explicitly required alongside $500,000 minimum GL under Ohio OCILB rule OAC 4101:16-2-09) protects the contractor against third-party injury or property damage occurring after project handover.",
    reference: "NASCLA Ohio 4th Ed.; OAC 4101:16-2-09"
  },
  {
    id: 308,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Builders' Risk vs. Equipment Floater",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["insurance", "builders-risk", "equipment-floater"],
    question: "Which insurance policy protects a plumbing contractor's own portable pipe threaders, press tools, excavators, and trailers against theft or damage across jobsites?",
    options: [
      "Standard Builders' Risk property policy",
      "Inland Marine / Contractor's Equipment Floater",
      "Commercial General Liability (CGL)",
      "Payment Bond"
    ],
    correct: 1,
    explanation: "Builders' Risk insurance covers the structure under construction and materials intended to become part of it, NOT the contractor's tools and mobile equipment. An Inland Marine / Contractor's Equipment Floater covers tools and machinery.",
    reference: "NASCLA Ohio 4th Ed., Property & Equipment Insurance"
  },
  {
    id: 309,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Surety Bond Parties",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["bonding", "surety", "principal", "obligee"],
    question: "In a construction surety bond agreement, who are the three parties, and who ultimately bears financial responsibility to reimburse the surety if a valid claim is paid?",
    options: [
      "Architect, Inspector, and Surety; the Obligee reimburses the Surety",
      "Lender, Subcontractor, and Broker; losses are split 50/50",
      "Insurer, Insured, and Claimant; the insurer absorbs all losses like standard insurance",
      "Principal (contractor), Obligee (owner/GC), and Surety (bonding company); the Principal must indemnify and reimburse the Surety"
    ],
    correct: 3,
    explanation: "A surety bond is a three-party credit guarantee (Principal = contractor, Obligee = protected owner/GC, Surety = bonding company). Unlike insurance, a surety expects zero loss and enforces a General Indemnity Agreement requiring the Principal to reimburse paid claims.",
    reference: "NASCLA Ohio 4th Ed., Surety Bonding"
  },
  {
    id: 310,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Payment Bond Purpose",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["bonding", "payment-bond", "subcontractors"],
    question: "What is the primary purpose of a Labor and Material Payment Bond on a commercial or public construction project?",
    options: [
      "To guarantee the project finishes before the contractual deadline",
      "To insure the contractor's service trucks against collision",
      "To cover third-party jobsite bodily injury claims",
      "To guarantee subcontractors, labor, and suppliers get paid"
    ],
    correct: 3,
    explanation: "A Payment Bond protects subcontractors, suppliers, and workers against nonpayment by the bonded contractor—especially critical on public works where mechanics' liens cannot attach to government property.",
    reference: "NASCLA Ohio 4th Ed., Bonding (Payment Bonds)"
  },
  {
    id: 311,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Federal Miller Act",
    codeEdition: "NASCLA Ohio 4th Ed.; 40 U.S.C. § 3131 / FAR 28.102-1",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["bonding", "miller-act", "federal-contracts"],
    question: "Under the federal Miller Act as adjusted by the Federal Acquisition Regulation (FAR 28.102-1), performance and payment bonds are mandatory on federal construction contracts exceeding what current regulatory threshold (originally $100,000 by statute)?",
    options: [
      "$25,000",
      "$50,000",
      "$150,000",
      "$500,000"
    ],
    correct: 2,
    explanation: "While the statutory text of the Miller Act (40 U.S.C. § 3131) states $100,000, FAR 28.102-1 adjusted the mandatory performance and payment bond threshold to contracts exceeding $150,000 (with alternative payment protections required from $35,000 to $150,000).",
    reference: "NASCLA Ohio 4th Ed.; FAR 28.102-1 (Miller Act)"
  },
  {
    id: 312,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Bid Guaranty Liability",
    codeEdition: "ORC 153.54; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 153.54 limits bid-failure liability to bid spread up to 10%.",
    difficulty: "core",
    tags: ["bonding", "ohio-law", "bid-bond", "orc-153.54"],
    question: "Under Ohio Revised Code § 153.54, if a winning public bidder refuses to sign the contract or furnish required contract bonds, what is the maximum penal sum liability under the bid guaranty?",
    options: [
      "The difference between its bid and the next lowest responsive bid, up to 10% of the bid amount",
      "100% of the entire project contract amount automatically",
      "A flat $500 administrative fine",
      "Zero liability if the contractor sends a written cancellation"
    ],
    correct: 0,
    explanation: "Per ORC § 153.54, if the low bidder fails to enter into the contract, the bidder and surety are liable for the cost difference between their bid and the next lowest bid, capped at a penal sum not exceeding 10% of the bid/guaranty amount (or rebidding cost).",
    reference: "ORC § 153.54; NASCLA Ohio 4th Ed."
  },
  {
    id: 313,
    track: "business-law",
    category: "Insurance & Bonding",
    subtopic: "Commercial Auto Coverage",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["insurance", "commercial-auto", "non-owned"],
    question: "An estimator drives their personal car to a jobsite walk-through and causes an injury accident. Which Commercial Auto endorsement protects the plumbing company from vicarious liability?",
    options: [
      "Builders' Risk transit clause",
      "Workers' Compensation endorsement",
      "Umbrella completed operations only",
      "Hired and Non-Owned Auto Liability coverage"
    ],
    correct: 3,
    explanation: "Standard Commercial Auto policies cover only listed company-owned vehicles. Adding Hired and Non-Owned Auto Liability protects the business when employees use personal vehicles or rented vehicles on company errands.",
    reference: "NASCLA Ohio 4th Ed., Business Auto Insurance"
  },

  // ============================================================
  // 5. OSHA & JOBSITE SAFETY (10 questions: id 314–323)
  // ============================================================
  {
    id: 314,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Recordkeeping Small-Employer Exemption",
    codeEdition: "OSHA 29 CFR 1904.1; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "recordkeeping", "1904", "exemption"],
    question: "Per OSHA 29 CFR 1904.1, employers with how many or fewer employees at all times during the previous calendar year are partially exempt from routinely maintaining OSHA 300, 300A, and 301 injury logs?",
    options: [
      "25 or fewer employees",
      "5 or fewer employees",
      "15 or fewer employees",
      "10 or fewer employees"
    ],
    correct: 3,
    explanation: "Per 29 CFR 1904.1, employers with 10 or fewer employees throughout the entire previous calendar year do not need to keep routine OSHA 300 logs unless notified by OSHA/BLS—though they still must report fatalities and severe injuries.",
    reference: "OSHA 29 CFR 1904.1; NASCLA Ohio 4th Ed."
  },
  {
    id: 315,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Severe Injury Reporting",
    codeEdition: "OSHA 29 CFR 1904.39; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "reporting", "fatality", "hospitalization"],
    question: "Per OSHA 29 CFR 1904.39, within what timeframes must ALL employers report a work-related fatality and a work-related in-patient hospitalization, amputation, or loss of an eye?",
    options: [
      "Fatality within 24 hours; hospitalization within 48 hours",
      "Fatality within 8 hours; hospitalization/amputation/eye loss in 24 hrs",
      "Both fatalities and hospitalizations within 72 hours",
      "Both only reported on the annual OSHA 300A summary"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1904.39, employers must report any work-related fatality to OSHA within 8 hours and any work-related in-patient hospitalization, amputation, or loss of an eye within 24 hours.",
    reference: "OSHA 29 CFR 1904.39; NASCLA Ohio 4th Ed."
  },
  {
    id: 316,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "OSHA Form 300A Posting",
    codeEdition: "OSHA 29 CFR 1904.32; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "300a", "posting", "recordkeeping"],
    question: "During what exact calendar window each year must covered employers post the OSHA Form 300A Annual Summary of Work-Related Injuries and Illnesses in a conspicuous employee area?",
    options: [
      "January 1 through March 31",
      "February 1 through April 30",
      "March 1 through May 31",
      "Year-round for 12 consecutive months"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1904.32(b)(6), the certified OSHA Form 300A summary for the prior calendar year must be posted from February 1 through April 30.",
    reference: "OSHA 29 CFR 1904.32"
  },
  {
    id: 317,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "OSHA Record Retention",
    codeEdition: "OSHA 29 CFR 1904.33; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "retention", "1904.33"],
    question: "For how many years must an employer retain completed OSHA 300 Logs, 300A Summaries, and 301 Incident Reports following the end of the calendar year they cover?",
    options: [
      "1 year",
      "3 years",
      "5 years",
      "10 years"
    ],
    correct: 2,
    explanation: "Per 29 CFR 1904.33(a), employers must retain OSHA Form 300, privacy case lists, Form 300A, and Form 301 forms for 5 years following the end of the calendar year covered by those records.",
    reference: "OSHA 29 CFR 1904.33"
  },
  {
    id: 318,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Fall Protection Triggers",
    codeEdition: "OSHA 29 CFR 1926.501 & 1926.451(g)",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "fall-protection", "1926.501", "scaffolds"],
    question: "Under OSHA construction standards, at what working heights above a lower level is fall protection generally triggered for general construction (1926.501) and for scaffolds (1926.451)?",
    options: [
      "6 feet general construction; 10 feet on scaffolds",
      "4 feet general construction; 6 feet on scaffolds",
      "8 feet general construction; 12 feet on scaffolds",
      "10 feet for both"
    ],
    correct: 0,
    explanation: "Per 29 CFR 1926.501, fall protection is required at 6 feet or more in general construction (Subpart M). On scaffolds (Subpart L, 1926.451(g)), fall protection is required at more than 10 feet above a lower level.",
    reference: "OSHA 29 CFR 1926.501 & 1926.451(g)"
  },
  {
    id: 319,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Scaffolding Load Capacity",
    codeEdition: "OSHA 29 CFR 1926.451(a)",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "scaffolding", "load-capacity"],
    question: "Per OSHA 29 CFR 1926.451(a)(1), each scaffold and scaffold component must be capable of supporting, without failure, its own weight and at least how many times the maximum intended load?",
    options: [
      "2 times",
      "3 times",
      "4 times",
      "6 times"
    ],
    correct: 2,
    explanation: "Per 29 CFR 1926.451(a)(1), scaffolds must support their own dead weight plus at least 4 times the maximum intended load applied or transmitted to them.",
    reference: "OSHA 29 CFR 1926.451(a)(1)"
  },
  {
    id: 320,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Hazard Communication & SDS",
    codeEdition: "OSHA 29 CFR 1910.1200 / 1926.59",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "hazcom", "sds", "ghs"],
    question: "Under OSHA's Hazard Communication Standard (GHS-aligned), how many standardized sections must a Safety Data Sheet (SDS) contain for hazardous jobsite chemicals like PVC primer, solvent cement, and flux?",
    options: [
      "8 sections",
      "12 sections",
      "16 sections",
      "20 sections"
    ],
    correct: 2,
    explanation: "OSHA's Globally Harmonized System (GHS) Hazard Communication Standard (29 CFR 1910.1200 / 1926.59) mandates a standardized 16-section Safety Data Sheet (SDS) accessible to workers during every shift.",
    reference: "OSHA 29 CFR 1910.1200 / 1926.59"
  },
  {
    id: 321,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "Multi-Employer Worksite Policy",
    codeEdition: "OSHA CPL 02-00-124; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["osha", "multi-employer", "citations"],
    question: "Under OSHA's Multi-Employer Citation Policy, which four employer roles may be cited when a safety violation occurs on a multi-contractor commercial jobsite?",
    options: [
      "Creating, Exposing, Correcting, and Controlling employers",
      "Owner, Architect, Inspector, and Surety",
      "Prime, Sub-tier, Union, and Supplier",
      "Estimator, Superintendent, Foreman, and Laborer"
    ],
    correct: 0,
    explanation: "OSHA can cite Creating employers (who caused the hazard), Exposing employers (whose workers are exposed), Correcting employers (responsible for fixing hazards), and Controlling employers (with general supervisory authority to correct/require correction).",
    reference: "OSHA Multi-Employer Worksite Policy (CPL 02-00-124)"
  },
  {
    id: 322,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "PPE Employer Payment Rule",
    codeEdition: "OSHA 29 CFR 1926.95(d)",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "ppe", "1926.95"],
    question: "Per OSHA 29 CFR 1926.95(d), who must pay for required personal protective equipment (PPE) such as hard hats, safety glasses, hearing protection, and fall harnesses?",
    options: [
      "Split 50/50 between union and employer",
      "The employee through payroll deduction",
      "The property owner or architect directly",
      "The employer at no cost (with narrow footwear/eyewear exceptions)"
    ],
    correct: 3,
    explanation: "Per 29 CFR 1926.95(d), employers must provide required PPE at no cost to workers, with narrow exceptions for non-specialty safety-toe protective footwear and non-specialty prescription safety eyewear permitted off-site.",
    reference: "OSHA 29 CFR 1926.95(d)"
  },
  {
    id: 323,
    track: "business-law",
    category: "OSHA & Jobsite Safety",
    subtopic: "General Duty Clause",
    codeEdition: "OSH Act Section 5(a)(1); NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "general-duty-clause"],
    question: "What does the OSHA General Duty Clause (OSH Act Section 5(a)(1)) require when no specific OSHA standard covers a particular workplace hazard?",
    options: [
      "Safety responsibility shifts entirely to the project architect",
      "No safety rules apply until OSHA publishes a specific CFR rule",
      "Only employees with more than 1 year of tenure are protected",
      "Maintain a workplace free of recognized serious or fatal hazards"
    ],
    correct: 3,
    explanation: "Section 5(a)(1) of the Occupational Safety and Health Act requires employers to keep workplaces free of recognized serious hazards even where a specific CFR subsection does not exist.",
    reference: "OSH Act Section 5(a)(1); NASCLA Ohio 4th Ed."
  },

  // ============================================================
  // 6. PERSONNEL REGULATIONS (10 questions: id 324–333)
  // ============================================================
  {
    id: 324,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Overtime Calculation (FLSA & Ohio)",
    codeEdition: "FLSA; ORC 4111.03; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio ORC § 4111.03 adopts federal FLSA overtime standards.",
    difficulty: "core",
    tags: ["personnel", "overtime", "flsa", "orc-4111"],
    question: "A non-exempt apprentice plumber paid $20.00/hour on a biweekly payroll works 46 hours in Week 1 and 34 hours in Week 2 (80 hours total). Under the FLSA and ORC § 4111.03, how must gross pay be calculated?",
    options: [
      "80 regular hours × $20.00 = $1,600 (no overtime because biweekly total is 80 hours)",
      "68 regular hours ($1,360) + 12 overtime hours at $30.00 ($360) = $1,720",
      "Week 1: (40 × $20) + (6 × $30) = $980; Week 2: 34 × $20 = $680; Total = $1,660",
      "80 hours × $30.00 = $2,400"
    ],
    correct: 2,
    explanation: "Overtime is computed strictly on each individual 7-day workweek—hours cannot be averaged across two weeks. Week 1 = (40 × $20) + (6 × $30) = $980; Week 2 = 34 × $20 = $680; Total = $1,660.",
    reference: "FLSA 29 U.S.C. § 207; ORC § 4111.03"
  },
  {
    id: 325,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "FLSA Exempt Status",
    codeEdition: "FLSA 29 CFR Part 541; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["personnel", "flsa", "exempt", "overtime"],
    question: "If a plumbing company pays a working field foreman a fixed weekly salary and gives them the title 'Supervisor,' does that automatically make them exempt from overtime pay?",
    options: [
      "No — must pass BOTH salary basis/level AND primary duties tests",
      "Yes, if the employee signs a waiver agreeing to no overtime",
      "Yes, in construction all field foremen are automatically exempt",
      "Yes, anyone paid a salary rather than hourly wages is exempt"
    ],
    correct: 0,
    explanation: "Under the FLSA, neither job title nor paying a salary alone creates an exemption. Working foremen who spend most of their time doing manual plumbing work fail the executive/administrative primary duties test and remain entitled to overtime.",
    reference: "FLSA 29 CFR Part 541; NASCLA Ohio 4th Ed."
  },
  {
    id: 326,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Form I-9 Verification Timeline",
    codeEdition: "IRCA; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["personnel", "i-9", "hiring", "immigration"],
    question: "Under federal Immigration Reform and Control Act (Form I-9) rules, when must an employee complete Section 1 and when must the employer complete Section 2?",
    options: [
      "Form I-9 is required only for workers without a driver's license",
      "Both sections within 30 days of hire",
      "Section 1 during the job interview before any job offer; Section 2 within 10 business days",
      "Section 1 no later than the first day of employment; Section 2 within 3 business days after the date employment begins"
    ],
    correct: 3,
    explanation: "The employee must complete Form I-9 Section 1 on or before their first day of work for pay (after accepting a job offer). The employer must examine acceptable original identity/work-authorization documents and complete Section 2 within 3 business days of hire.",
    reference: "IRCA (Form I-9 Instructions); NASCLA Ohio 4th Ed."
  },
  {
    id: 327,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Form I-9 Retention",
    codeEdition: "IRCA; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["personnel", "i-9", "retention"],
    question: "How long must an employer retain a completed Form I-9 for a terminated employee?",
    options: [
      "5 years after the date employment ends",
      "Destroy immediately upon employee termination",
      "1 year after original date of hire",
      "3 years after hire OR 1 year after termination (later)"
    ],
    correct: 3,
    explanation: "Federal law requires retaining Form I-9 for 3 years after the date of hire or 1 year after the date employment ends, whichever is later.",
    reference: "IRCA; NASCLA Ohio 4th Ed."
  },
  {
    id: 328,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Title VII & ADA Threshold",
    codeEdition: "Title VII / ADA; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Note: Ohio's Civil Rights Act (ORC Ch. 4112) applies even more broadly (4 or more employees in Ohio).",
    difficulty: "core",
    tags: ["personnel", "ada", "title-vii", "discrimination"],
    question: "Federal Title VII of the Civil Rights Act and the Americans with Disabilities Act (ADA) apply to private employers with at least how many employees?",
    options: [
      "4 or more employees",
      "15 or more employees",
      "20 or more employees",
      "50 or more employees"
    ],
    correct: 1,
    explanation: "Both federal Title VII (race, color, religion, sex, national origin) and the ADA (disability accommodations) cover employers with 15 or more employees. (Ohio state law ORC Ch. 4112 applies at 4+ employees).",
    reference: "Title VII / ADA (42 U.S.C.); NASCLA Ohio 4th Ed."
  },
  {
    id: 329,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "ADEA Threshold",
    codeEdition: "ADEA (29 U.S.C. § 621); NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["personnel", "adea", "age-discrimination"],
    question: "The federal Age Discrimination in Employment Act (ADEA) protects applicants and employees age 40 and older at employers with at least how many employees?",
    options: [
      "10 or more employees",
      "15 or more employees",
      "20 or more employees",
      "50 or more employees"
    ],
    correct: 2,
    explanation: "The federal ADEA applies to private employers with 20 or more employees and prohibits discrimination against individuals age 40 or older.",
    reference: "ADEA; NASCLA Ohio 4th Ed."
  },
  {
    id: 330,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "FMLA Threshold",
    codeEdition: "FMLA (29 U.S.C. § 2601); NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["personnel", "fmla", "leave"],
    question: "The federal Family and Medical Leave Act (FMLA) provides up to 12 weeks of unpaid, job-protected leave for eligible employees working at private employers with at least how many employees within a 75-mile radius?",
    options: [
      "15 or more employees",
      "20 or more employees",
      "50 or more employees",
      "100 or more employees"
    ],
    correct: 2,
    explanation: "FMLA covers private employers employing 50 or more employees within 75 miles for 20+ workweeks in the current or preceding calendar year (and requires employee tenure of 12 months and 1,250 hours worked).",
    reference: "FMLA; NASCLA Ohio 4th Ed."
  },
  {
    id: 331,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Employee vs. Independent Contractor",
    codeEdition: "IRS Common-Law Factors; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["personnel", "independent-contractor", "misclassification"],
    question: "A plumbing firm hires a licensed journeyman who works exclusively for the firm 40 hours a week, wears company uniforms, uses company tools, and follows the superintendent's daily schedule—yet pays them via Form 1099. How do the IRS and Ohio BWC view this worker?",
    options: [
      "Misclassified W-2 employee under control and relationship tests",
      "Exempt subcontractor automatically under OCILB rules",
      "Valid independent contractor because a 1099 agreement was signed",
      "Statutory business partner exempt from FICA withholding"
    ],
    correct: 0,
    explanation: "Worker status depends on actual control and economic reality—behavioral control (when/how work is done), financial control (tools, expenses, opportunity for profit/loss), and relationship—not labels or 1099 contracts.",
    reference: "NASCLA Ohio 4th Ed., Employee vs. Independent Contractor"
  },
  {
    id: 332,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Prevailing Wage & Certified Payroll",
    codeEdition: "ORC Ch. 4115; Davis-Bacon Act; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific: ORC Ch. 4115 governs Ohio state/local public prevailing wage projects.",
    difficulty: "core",
    tags: ["personnel", "ohio-law", "prevailing-wage", "certified-payroll"],
    question: "On covered federal (Davis-Bacon, >$2,000) and Ohio public works (ORC Chapter 4115) plumbing contracts, what payroll compliance obligation applies?",
    options: [
      "Only apprentices must be paid the local minimum wage",
      "Overtime may be paid in cash without payroll records",
      "Prevailing wage applies only to prime contractors, not subs",
      "Pay craft prevailing wages/fringes and file certified payrolls"
    ],
    correct: 3,
    explanation: "Both the federal Davis-Bacon Act and Ohio's Prevailing Wage Law (ORC Ch. 4115) require prime contractors and subcontractors to pay craft-specific hourly wages plus fringe benefits and submit certified payroll reports.",
    reference: "ORC Ch. 4115; Davis-Bacon Act; NASCLA Ohio 4th Ed."
  },
  {
    id: 333,
    track: "business-law",
    category: "Personnel Regulations",
    subtopic: "Ohio New Hire Reporting",
    codeEdition: "ORC 3121.891; ODJFS",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 3121.891 requires reporting to the Ohio New Hire Reporting Center.",
    difficulty: "core",
    tags: ["personnel", "ohio-law", "new-hire", "orc-3121.891"],
    question: "Under Ohio Revised Code § 3121.891, within how many days of the date of hire or rehire must an Ohio employer report a newly hired employee to the Ohio New Hire Reporting Center?",
    options: [
      "3 business days",
      "10 days",
      "20 days",
      "45 days"
    ],
    correct: 2,
    explanation: "Per ORC § 3121.891, Ohio employers must report newly hired or rehired employees (and qualifying individual independent contractors expected to earn ≥$2,500/year) to the ODJFS New Hire Reporting Center within 20 days.",
    reference: "ORC § 3121.891 (Ohio New Hire Reporting)"
  },

  // ============================================================
  // 7. TAX LAWS (10 questions: id 334–343)
  // ============================================================
  {
    id: 334,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio Sales Tax — Real Property Contracts",
    codeEdition: "OAC 5703-9-14; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific tax rule: OAC 5703-9-14 distinguishes real property construction from tangible personal property.",
    difficulty: "core",
    tags: ["taxes", "ohio-law", "sales-tax", "real-property"],
    question: "Under Ohio Sales Tax rule OAC 5703-9-14, when a plumbing contractor installs water piping, DWV, and bathroom fixtures as an improvement to real property for a taxable private owner, who is the 'consumer' responsible for sales tax?",
    options: [
      "Customer pays sales tax on the full contract price (labor + materials)",
      "Contractor is consumer: pays tax on materials, charges no tax to owner",
      "Both the contractor and private customer are completely tax-exempt",
      "Ohio sales tax applies only to the installation labor portion"
    ],
    correct: 1,
    explanation: "Per OAC 5703-9-14, a construction contractor performing a real property contract is the consumer of incorporated building materials—paying sales/use tax to suppliers on material purchases and NOT charging sales tax to the customer.",
    reference: "OAC 5703-9-14; NASCLA Ohio 4th Ed."
  },
  {
    id: 335,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio Sales Tax — Business Fixtures",
    codeEdition: "OAC 5703-9-14; ORC 5739.01",
    ohioAmendment: false,
    ohioNote: "Ohio-specific tax rule: Installing business fixtures flips sales tax responsibility.",
    difficulty: "advanced",
    tags: ["taxes", "ohio-law", "sales-tax", "business-fixture"],
    question: "Under Ohio tax law (OAC 5703-9-14), if a contractor installs specialized 'business fixtures' (tangible personal property primarily benefiting a commercial process rather than real estate), how does sales tax apply?",
    options: [
      "Buy materials tax-exempt (resale) and tax the full contract price",
      "No Ohio sales tax applies to business fixture installations",
      "Same as real property — pay tax on materials, charge nothing to owner",
      "Installation labor is exempt and tax applies only to fittings"
    ],
    correct: 0,
    explanation: "When furnishing and installing tangible personal property / business fixtures (rather than real property), the contractor acts as a vendor: purchasing those materials exempt for resale and collecting sales tax on the full selling price including installation labor.",
    reference: "OAC 5703-9-14; ORC § 5739.01"
  },
  {
    id: 336,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio Sales Tax — Exempt Owners",
    codeEdition: "OAC 5703-9-14; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific tax rule: Tax-exempt entity certificate covers incorporated materials, not contractor's own tools.",
    difficulty: "core",
    tags: ["taxes", "ohio-law", "sales-tax", "exempt-entity"],
    question: "When constructing a real-property plumbing system for a tax-exempt owner (such as an Ohio public school or church), how does the contractor handle Ohio sales tax on materials?",
    options: [
      "Use owner's Exemption Certificate for incorporated materials (tools taxed)",
      "Charge the public school or church sales tax on the final invoice",
      "Purchase all contractor tools, trucks, and fuel completely tax-free",
      "Wait until April 15 to request a personal income tax credit"
    ],
    correct: 0,
    explanation: "Under OAC 5703-9-14, the tax-exempt owner provides a Construction Contract Exemption Certificate covering materials physically incorporated into the real property; contractor tools, equipment rentals, and non-incorporated consumables remain taxable.",
    reference: "OAC 5703-9-14; NASCLA Ohio 4th Ed."
  },
  {
    id: 337,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio Commercial Activity Tax (CAT)",
    codeEdition: "ORC Ch. 5751 (2025 Ohio CAT Reform)",
    ohioAmendment: false,
    ohioNote: "Ohio-specific tax: CAT exclusion threshold rose to $3M in 2024 and $6M in 2025+.",
    difficulty: "core",
    tags: ["taxes", "ohio-law", "cat", "gross-receipts"],
    question: "How is Ohio's Commercial Activity Tax (CAT) calculated, and what taxable gross receipts exclusion threshold applies for calendar years 2025 and beyond?",
    options: [
      "On real estate value; $1 million exclusion threshold",
      "On net profit; $150,000 exclusion threshold",
      "On employee headcount; $500,000 exclusion threshold",
      "On Ohio gross receipts (0.26%); $6 million exclusion threshold"
    ],
    correct: 3,
    explanation: "The Ohio CAT is a privilege tax on gross receipts (not net income). Following Ohio's 2024–2025 tax reform, the annual exclusion increased to $6 million in 2025 and beyond ($3M in 2024), with 0.26% tax applying only above the threshold.",
    reference: "ORC Ch. 5751 (Ohio Dept. of Taxation)"
  },
  {
    id: 338,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "FICA Payroll Taxes",
    codeEdition: "IRS Circular E; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["taxes", "fica", "payroll", "medicare"],
    question: "What are the standard employer and employee matching tax rates for FICA (Social Security and Medicare)?",
    options: [
      "3.1% Social Security + 0.725% Medicare each",
      "6.2% Social Security + 1.45% Medicare each (7.65% matched)",
      "15.3% paid solely by the employee via withholding",
      "6.2% paid only by the employer on the first $7,000"
    ],
    correct: 1,
    explanation: "FICA consists of 6.2% Social Security (up to the annual wage base) plus 1.45% Medicare (all wages) withheld from the employee and matched dollar-for-dollar by the employer (7.65% each, 15.3% combined).",
    reference: "IRS Publication 15 (Circular E); NASCLA Ohio 4th Ed."
  },
  {
    id: 339,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "FUTA Federal Unemployment Tax",
    codeEdition: "IRS Form 940; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["taxes", "futa", "unemployment", "form-940"],
    question: "For an employer paying state unemployment tax (SUTA) on time and receiving the full 5.4% credit, what is the effective net FUTA rate and annual per-employee wage base?",
    options: [
      "0.6% on the first $7,000 of each employee's annual wages",
      "2.85% on the first $9,000 of wages",
      "6.0% on all unlimited wages",
      "0.6% split equally between employer and employee"
    ],
    correct: 0,
    explanation: "FUTA is an employer-only tax (never deducted from employees). Gross FUTA is 6.0% on the first $7,000 per employee; timely SUTA payments earn up to a 5.4% credit, leaving a net FUTA rate of 0.6% ($42 max per employee).",
    reference: "IRS Form 940 Instructions; NASCLA Ohio 4th Ed."
  },
  {
    id: 340,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio SUTA (ODJFS)",
    codeEdition: "ORC Ch. 4141; ODJFS",
    ohioAmendment: false,
    ohioNote: "Ohio-specific: Ohio SUTA wage base is $9,000 with a higher new-employer rate for construction.",
    difficulty: "core",
    tags: ["taxes", "ohio-law", "suta", "odjfs"],
    question: "What is the annual per-employee taxable wage base for Ohio State Unemployment Tax (SUTA) administered by ODJFS, and how are new construction employers rated?",
    options: [
      "$7,000 wage base; same initial rate as retail stores",
      "$15,000 wage base; withheld directly from employee paychecks",
      "$50,000 wage base; optional participation for LLCs",
      "$9,000 wage base; higher new-employer rate for construction"
    ],
    correct: 3,
    explanation: "Ohio SUTA applies to the first $9,000 of wages paid per employee each calendar year (employer-paid). Due to seasonal layoffs and industry claims history, new construction employers are assigned a higher initial rate than standard non-construction employers.",
    reference: "ORC Ch. 4141 (ODJFS); NASCLA Ohio 4th Ed."
  },
  {
    id: 341,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Federal Payroll Tax Returns",
    codeEdition: "IRS Publication 15; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["taxes", "form-941", "form-940", "payroll"],
    question: "Which federal payroll tax forms report quarterly income/FICA withholdings versus annual FUTA unemployment taxes?",
    options: [
      "Schedule C quarterly; Form 941 every 5 years",
      "Form 940 quarterly; Form 941 annually",
      "Form W-2 quarterly; Form 1099-NEC weekly",
      "Form 941 quarterly (income tax & FICA); Form 940 annually (FUTA)"
    ],
    correct: 3,
    explanation: "Employers file Form 941 quarterly to report federal income tax withheld and employer/employee FICA taxes, and file Form 940 annually to report FUTA unemployment tax.",
    reference: "IRS Publication 15; NASCLA Ohio 4th Ed."
  },
  {
    id: 342,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "W-2 vs. 1099-NEC",
    codeEdition: "IRS Instructions; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["taxes", "1099-nec", "w-2", "w-9"],
    question: "Which IRS forms are required when hiring an unincorporated independent subcontractor paid $600 or more during the year, and by what date must the annual statement be furnished?",
    options: [
      "Obtain Form W-9 before paying and issue Form 1099-NEC by January 31",
      "No tax forms are needed under $10,000",
      "Obtain Form I-9 and issue Form W-2 by April 15",
      "Obtain Form 940 and issue Form 1099-NEC by March 31"
    ],
    correct: 0,
    explanation: "Obtain a signed Form W-9 (Taxpayer Identification Number) before paying a subcontractor; if $600 or more is paid in nonemployee compensation to an unincorporated entity/individual, furnish Form 1099-NEC by January 31.",
    reference: "IRS Form 1099-NEC & W-9 Instructions; NASCLA Ohio 4th Ed."
  },
  {
    id: 343,
    track: "business-law",
    category: "Tax Laws",
    subtopic: "Ohio Municipal Income Tax 20-Day Rule",
    codeEdition: "ORC 718.011 (Ohio Municipal Tax)",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 718.011 governs municipal income tax withholding for temporary work.",
    difficulty: "advanced",
    tags: ["taxes", "ohio-law", "municipal-tax", "orc-718.011"],
    question: "Under Ohio's municipal 'occasional entrant' rule (ORC § 718.011), an employer generally is NOT required to withhold work-city municipal income tax for an employee temporarily working in another Ohio city for how many days or fewer in a calendar year (unless it is a designated presumed/long-term construction worksite)?",
    options: [
      "5 days",
      "12 days",
      "20 days",
      "60 days"
    ],
    correct: 2,
    explanation: "Per ORC § 718.011, the '20-day rule' exempts employers from withholding local income tax for a municipality where an employee works 20 or fewer days in a year—provided the site does not qualify as a presumed worksite for an extended contract.",
    reference: "ORC § 718.011 (Ohio Municipal Income Tax)"
  },

  // ============================================================
  // 8. PROJECT MANAGEMENT (8 questions: id 344–351)
  // ============================================================
  {
    id: 344,
    track: "business-law",
    category: "Project Management",
    subtopic: "Critical Path Method (CPM)",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "cpm", "schedule", "critical-path"],
    question: "In a Critical Path Method (CPM) construction schedule, what defines the 'critical path'?",
    options: [
      "Only the mechanical and plumbing rough-in inspections",
      "Activities that cost the highest dollar amount per day",
      "The longest sequential chain of dependent activities through the network, having zero total float",
      "The shortest possible path with the most extra slack time"
    ],
    correct: 2,
    explanation: "The critical path is the longest-duration sequence of linked activities determining the minimum project duration. Because critical activities have zero total float, any delay along the critical path delays overall project completion.",
    reference: "NASCLA Ohio 4th Ed., Project Scheduling (CPM)"
  },
  {
    id: 345,
    track: "business-law",
    category: "Project Management",
    subtopic: "Total Float vs. Free Float",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["project-management", "cpm", "float", "slack"],
    question: "What is the difference between 'Total Float' and 'Free Float' in project scheduling?",
    options: [
      "Total float delays project end; free float delays successor start",
      "Free float applies only to critical-path tasks; total float to subs",
      "Total float is measured in dollars; free float is measured in days",
      "Both terms have the exact same meaning in CPM scheduling"
    ],
    correct: 0,
    explanation: "Total Float measures schedule flexibility relative to the overall project completion date, whereas Free Float measures how much an activity can slip without pushing back the early start of the next dependent activity.",
    reference: "NASCLA Ohio 4th Ed., Project Scheduling"
  },
  {
    id: 346,
    track: "business-law",
    category: "Project Management",
    subtopic: "Gantt Bar Charts",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "gantt-chart", "scheduling"],
    question: "What is a primary limitation of a traditional Gantt (bar) chart compared to a CPM network diagram?",
    options: [
      "Gantt charts cannot display start and finish calendar dates",
      "Traditional Gantt charts do not clearly show logical interdependencies or float between activities",
      "Gantt charts are prohibited on commercial projects",
      "Gantt charts cannot be updated during construction"
    ],
    correct: 1,
    explanation: "Gantt bar charts excel at communicating timeline dates and visual percent-complete to field crews, but by themselves do not reveal activity dependencies, critical paths, or downstream delay impacts as clearly as a CPM network.",
    reference: "NASCLA Ohio 4th Ed., Bar Charts vs. CPM"
  },
  {
    id: 347,
    track: "business-law",
    category: "Project Management",
    subtopic: "Submittals & Shop Drawings",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["project-management", "submittals", "shop-drawings"],
    question: "After the Architect/Engineer marks a plumbing equipment submittal 'Approved as Noted,' does that approval relieve the contractor of responsibility for undisclosed dimensional conflicts or deviations from the contract?",
    options: [
      "Yes — A/E review shifts 100% of field dimension liability to the A/E",
      "No — contractor remains responsible for field dimensions and deviations",
      "Yes, unless the plumbing specifications require copper piping",
      "No, because approved submittals replace the building permit"
    ],
    correct: 1,
    explanation: "Standard contract conditions state that A/E review of shop drawings is only for general conformance with design concept; the contractor remains responsible for field dimensions, quantities, coordination, and unflagged deviations.",
    reference: "NASCLA Ohio 4th Ed., Submittals & Shop Drawings"
  },
  {
    id: 348,
    track: "business-law",
    category: "Project Management",
    subtopic: "Requests for Information (RFI)",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "rfi", "communications"],
    question: "What is the proper role of a Request for Information (RFI) during construction?",
    options: [
      "It automatically increases the contract price by 10%",
      "It requests written A/E clarification on plan/spec conflicts",
      "It replaces the building department rough-in inspection report",
      "It legally functions as an unconditional mechanics' lien waiver"
    ],
    correct: 1,
    explanation: "An RFI formally requests clarification of design ambiguities before work proceeds incorrectly. If the RFI response alters scope or cost, a separate Change Order is required to adjust contract price or time.",
    reference: "NASCLA Ohio 4th Ed., Project Documentation"
  },
  {
    id: 349,
    track: "business-law",
    category: "Project Management",
    subtopic: "Project Closeout",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "closeout", "as-builts"],
    question: "Which bundle of deliverables is typically required from a commercial plumbing contractor during project closeout before final retainage is released?",
    options: [
      "Company marketing brochures and equipment sales catalogs",
      "Original bid bond and preliminary takeoff estimates only",
      "Employee Form I-9 copies and quarterly payroll tax returns",
      "As-builts, O&M manuals, warranties, test reports, and final waivers"
    ],
    correct: 3,
    explanation: "Closeout packages verify full contract completion and enable owner operations: red-lined as-built drawings, O&M manuals, warranties, test/balancing/backflow reports, final unconditional lien waivers, and signed-off punchlist items.",
    reference: "NASCLA Ohio 4th Ed., Project Closeout"
  },
  {
    id: 350,
    track: "business-law",
    category: "Project Management",
    subtopic: "Procurement & Lead Times",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "procurement", "lead-time"],
    question: "Why should a plumbing project manager prioritize submittals for custom grease interceptors, booster pump skids, and medical gas manifolds immediately after contract award?",
    options: [
      "To avoid paying Ohio sales tax on equipment",
      "Long lead times can delay critical-path rough-in or startup",
      "Because Ohio law bans ordering pipe before equipment arrives",
      "To reduce the company's payroll labor burden rate"
    ],
    correct: 1,
    explanation: "Early submittal tracking and procurement of long-lead equipment prevents schedule bottlenecks when slab rough-in or startup depends on physical equipment dimensions and delivery.",
    reference: "NASCLA Ohio 4th Ed., Material & Equipment Procurement"
  },
  {
    id: 351,
    track: "business-law",
    category: "Project Management",
    subtopic: "Daily Jobsite Logs",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["project-management", "daily-log", "documentation"],
    question: "What makes a daily jobsite superintendent/foreman log especially valuable in construction claims or delay disputes?",
    options: [
      "It serves as a certified bank commercial loan application",
      "It is admissible only if notarized every Friday afternoon",
      "It legally replaces the signed prime construction contract",
      "Contemporaneous daily records provide credible factual evidence"
    ],
    correct: 3,
    explanation: "Consistent, factual daily logs recorded at the time events occur establish objective evidence of productivity impacts, weather delays, inspection sign-offs, and trade interference.",
    reference: "NASCLA Ohio 4th Ed., Daily Jobsite Records"
  },

  // ============================================================
  // 9. LICENSING (OCILB) (6 questions: id 352–357)
  // ============================================================
  {
    id: 352,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Experience & Examination Eligibility",
    codeEdition: "ORC 4740.06; OAC 4101:16-1-04",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 4740.06 governs OCILB commercial contractor exam eligibility.",
    difficulty: "foundational",
    tags: ["licensing", "ohio-law", "ocilb", "orc-4740"],
    question: "Under ORC § 4740.06, what minimum experience qualification is required to sit for the Ohio Construction Industry Licensing Board (OCILB) Plumbing Contractor examination?",
    options: [
      "5 years plumbing tradesperson experience (or PE with 3 years)",
      "10 years as a general residential handyman",
      "No experience required if both PSI exams are passed",
      "1 year as a registered plumbing apprentice"
    ],
    correct: 0,
    explanation: "Per ORC § 4740.06, applicants must document at least 5 years of tradesperson experience in the plumbing trade immediately preceding application (or be an Ohio registered professional engineer with 3 years of business experience in the trade), plus pass BCI & FBI background checks.",
    reference: "ORC § 4740.06; OAC 4101:16-1-04"
  },
  {
    id: 353,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Mandatory Liability Insurance",
    codeEdition: "OAC 4101:16-2-09; ORC 4740.07",
    ohioAmendment: false,
    ohioNote: "Ohio-specific rule: OAC 4101:16-2-09 specifies minimum $500,000 CGL in the assigned company's name.",
    difficulty: "foundational",
    tags: ["licensing", "ohio-law", "ocilb", "insurance"],
    question: "Per OAC 4101:16-2-09, what minimum contractor's liability insurance must an active OCILB-licensed Plumbing Contractor maintain?",
    options: [
      "$500,000 GL including completed ops in company's name",
      "$100,000 per occurrence in the individual's personal name",
      "$1,000,000 umbrella policy without primary GL",
      "Insurance is optional once both PSI exams are passed"
    ],
    correct: 0,
    explanation: "Per OAC 4101:16-2-09, active OCILB licensees must maintain at least $500,000 in contractor's liability insurance including completed operations coverage, written in the exact name of the contracting company to which the license is assigned.",
    reference: "OAC 4101:16-2-09; ORC § 4740.07"
  },
  {
    id: 354,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Continuing Education & Renewal",
    codeEdition: "ORC 4740.06; OAC 4101:16",
    ohioAmendment: false,
    ohioNote: "Ohio-specific rule: 10 CE hours annually (or 30 hours for triennial renewal).",
    difficulty: "core",
    tags: ["licensing", "ohio-law", "ocilb", "continuing-education"],
    question: "How many hours of OCILB-approved continuing education (CE) must an active Ohio Plumbing Contractor complete for license renewal?",
    options: [
      "10 hours per year (or 30 hours per 3-year triennial renewal cycle)",
      "24 hours per year",
      "No continuing education is required in Ohio",
      "4 hours per year"
    ],
    correct: 0,
    explanation: "Per OAC 4101:16-2-08, active OCILB licensees must complete 10 classroom hours of board-approved continuing education per year (or 30 hours per 3-year triennial cycle). Licensees enrolled in the Compliant Contractor Program (OAC 4101:16-1-08) qualify for a reduced 8 hours/year (24 hours triennial).",
    reference: "ORC Ch. 4740; OAC Ch. 4101:16"
  },
  {
    id: 355,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Assignment & 90-Day Disassociation Rule",
    codeEdition: "ORC 4740.07; OAC 4101:16",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 4740.07 restricts license assignment and provides a 90-day transition rule.",
    difficulty: "advanced",
    tags: ["licensing", "ohio-law", "ocilb", "orc-4740.07"],
    question: "Under ORC § 4740.07, if an OCILB-licensed plumbing contractor leaves (disassociates from) their assigned contracting company or passes away, how long is the statutory grace/transition window before the company loses valid license assignment?",
    options: [
      "14 calendar days",
      "30 calendar days",
      "90 calendar days",
      "1 full year"
    ],
    correct: 2,
    explanation: "Under ORC § 4740.07 and OAC 4101:16, an individual's license must be assigned to a contracting company; upon disassociation or death, a 90-calendar-day period governs transition before reassignment or mandatory inactive status.",
    reference: "ORC § 4740.07; OAC Ch. 4101:16"
  },
  {
    id: 356,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Inactive / Escrow Status",
    codeEdition: "ORC 4740; OAC 4101:16",
    ohioAmendment: false,
    ohioNote: "Ohio-specific rule: Inactive status waives GL & CE while retaining $60 annual renewal.",
    difficulty: "core",
    tags: ["licensing", "ohio-law", "ocilb", "inactive-status"],
    question: "When an OCILB Plumbing Contractor places their license in Inactive (Escrow) status because they are not currently assigned to a contracting company, which rules apply?",
    options: [
      "No $500k GL or annual CE needed; $60 fee; cannot contract work",
      "They must retake both PSI exams to reactivate after 6 months",
      "They may still pull commercial permits on weekends",
      "Their OCILB license is permanently revoked after 30 days"
    ],
    correct: 0,
    explanation: "While in inactive/escrow status, a licensee pays the $60 annual renewal fee without needing $500,000 liability insurance or annual CE—but is strictly prohibited from contracting or pulling commercial permits until reassigned and reactivated.",
    reference: "ORC Ch. 4740; OAC Ch. 4101:16"
  },
  {
    id: 357,
    track: "business-law",
    category: "Licensing (OCILB)",
    subtopic: "Commercial Scope & Discipline",
    codeEdition: "ORC 4740.01, 4740.10, 4740.13",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: OCILB covers commercial work statewide; 1–3 family residential is regulated locally.",
    difficulty: "core",
    tags: ["licensing", "ohio-law", "ocilb", "discipline"],
    question: "Which statement accurately describes OCILB jurisdiction and prohibited license conduct under ORC Chapter 4740?",
    options: [
      "OCILB regulates 1–3 family residential contractors statewide, while cities regulate commercial",
      "A licensed plumber may freely rent their OCILB number to multiple unrelated firms",
      "OCILB plumbing contractor licenses expire permanently after 10 years without renewal",
      "OCILB regulates commercial contractors statewide; lending a license risks fines or revocation"
    ],
    correct: 3,
    explanation: "Per ORC Chapter 4740, OCILB regulates commercial plumbing contractors statewide (residential 1–3 family structures under ORC 3781.06 fall under local jurisdiction). Under ORC § 4740.10, permitting an unauthorized person or unassigned company to use one's license triggers disciplinary fines, suspension, or revocation.",
    reference: "ORC §§ 4740.01, 4740.10, 4740.13"
  },

  // ============================================================
  // 10. BUSINESS ORGANIZATION (4 questions: id 358–361)
  // ============================================================
  {
    id: 358,
    track: "business-law",
    category: "Business Organization",
    subtopic: "Sole Proprietorship",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["business-org", "sole-proprietorship", "liability"],
    question: "What is the primary legal disadvantage of operating a plumbing contracting business as a Sole Proprietorship?",
    options: [
      "Requirement to hold annual shareholder board meetings",
      "Inability to hire any W-2 field employees",
      "Mandatory corporate double taxation on profits",
      "Unlimited personal liability for business debts/lawsuits"
    ],
    correct: 3,
    explanation: "A sole proprietorship is simple and inexpensive to start, with profits taxed on personal Schedule C, but provides zero legal separation between business and personal assets—exposing the owner to unlimited personal liability.",
    reference: "NASCLA Ohio 4th Ed., Business Structures"
  },
  {
    id: 359,
    track: "business-law",
    category: "Business Organization",
    subtopic: "General vs. Limited Partnership",
    codeEdition: "NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["business-org", "partnership", "limited-partner"],
    question: "In a Limited Partnership (LP), what happens if a limited partner begins actively managing daily operations and signing contracts on behalf of the firm?",
    options: [
      "Nothing changes; they retain full limited liability",
      "They risk losing limited liability like a general partner",
      "The partnership automatically converts into an S-Corporation",
      "The partnership automatically becomes tax-exempt"
    ],
    correct: 1,
    explanation: "General partners have unlimited joint and several liability and manage the business. Limited partners enjoy liability capped at their capital contribution only so long as they remain passive investors without exercising control.",
    reference: "NASCLA Ohio 4th Ed., Partnerships"
  },
  {
    id: 360,
    track: "business-law",
    category: "Business Organization",
    subtopic: "C-Corporation vs. S-Corporation",
    codeEdition: "NASCLA Ohio 4th Ed.; ORC Ch. 1701",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["business-org", "c-corp", "s-corp", "taxation"],
    question: "How does an S-Corporation differ from a standard C-Corporation for federal income tax purposes?",
    options: [
      "A C-Corp is prohibited from bidding on public construction work",
      "An S-Corp is owned and managed by the State of Ohio",
      "An S-Corp eliminates limited liability for shareholders",
      "An S-Corp uses pass-through taxation, avoiding double taxation"
    ],
    correct: 3,
    explanation: "C-Corporations pay corporate income tax and shareholders pay tax again on dividends ('double taxation'). An S-Corporation election avoids corporate-level income tax via pass-through taxation, provided IRS eligibility limits (≤100 shareholders, single class of stock) are met.",
    reference: "NASCLA Ohio 4th Ed.; IRC Subchapter S; ORC Ch. 1701"
  },
  {
    id: 361,
    track: "business-law",
    category: "Business Organization",
    subtopic: "Ohio LLC & Statutory Agent",
    codeEdition: "ORC Ch. 1706 (Ohio Revised LLC Act); NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 1706.09 mandates a physical Ohio street address for the Statutory Agent.",
    difficulty: "core",
    tags: ["business-org", "ohio-law", "llc", "statutory-agent"],
    question: "Under Ohio Revised Code Chapter 1706 (Ohio Revised LLC Act), what continuous requirement must every Ohio Limited Liability Company maintain with the Ohio Secretary of State?",
    options: [
      "Annual audited CPA statements with the county recorder",
      "At least 10 corporate board directors on file",
      "A Statutory Agent with a physical Ohio street address",
      "A $1,000,000 cash deposit held in state escrow"
    ],
    correct: 2,
    explanation: "Per ORC § 1706.09, every Ohio LLC must continuously maintain a Statutory Agent (an Ohio resident individual or authorized business entity) with a physical street address in Ohio—P.O. Boxes are prohibited—or risk cancellation of its articles.",
    reference: "ORC §§ 1706.09, 1706.16 (Ohio Revised LLC Act)"
  },

  // ============================================================
  // 11. MECHANICS' LIEN LAW (4 questions: id 362–365)
  // ============================================================
  {
    id: 362,
    track: "business-law",
    category: "Mechanics' Lien Law",
    subtopic: "Notice of Furnishing (NOF)",
    codeEdition: "ORC 1311.05; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 1311.05 sets the 21-day Notice of Furnishing deadline.",
    difficulty: "core",
    tags: ["lien-law", "ohio-law", "notice-of-furnishing", "orc-1311.05"],
    question: "Under Ohio Mechanics' Lien Law (ORC § 1311.05), when an owner records a Notice of Commencement, within how many days of first furnishing labor or materials must a subcontractor or supplier (not in direct contract with the owner) serve a Notice of Furnishing to preserve full lien rights?",
    options: [
      "21 days",
      "45 days",
      "60 days",
      "10 days"
    ],
    correct: 0,
    explanation: "Per ORC § 1311.05, a subcontractor or material supplier without a direct contract with the owner must serve a Notice of Furnishing on the owner (and original contractor if designated) within 21 days of first performing work or delivering materials to protect full lien rights from day one.",
    reference: "ORC § 1311.05; NASCLA Ohio 4th Ed."
  },
  {
    id: 363,
    track: "business-law",
    category: "Mechanics' Lien Law",
    subtopic: "Affidavit Filing Deadlines",
    codeEdition: "ORC 1311.06; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 1311.06 establishes 60-day residential vs. 75-day commercial deadlines.",
    difficulty: "core",
    tags: ["lien-law", "ohio-law", "affidavit", "orc-1311.06"],
    question: "Under ORC § 1311.06, what are the statutory deadlines from the last day of work or material delivery to record an Affidavit for Mechanic's Lien with the county recorder for (a) 1- or 2-family residential dwellings and (b) private commercial projects?",
    options: [
      "60 days residential; 75 days commercial",
      "30 days residential; 45 days commercial",
      "75 days residential; 90 days commercial",
      "90 days residential; 120 days commercial"
    ],
    correct: 0,
    explanation: "Per ORC § 1311.06(B), the Affidavit for Mechanic's Lien must be filed within 60 days from last labor/materials for a 1- or 2-family dwelling or residential condominium unit, and within 75 days for commercial and other general private improvements (120 days for oil/gas wells).",
    reference: "ORC § 1311.06(B); NASCLA Ohio 4th Ed."
  },
  {
    id: 364,
    track: "business-law",
    category: "Mechanics' Lien Law",
    subtopic: "Serving the Lien Affidavit",
    codeEdition: "ORC 1311.07; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC § 1311.07 mandates service within 30 days (+10-day fallback posting).",
    difficulty: "advanced",
    tags: ["lien-law", "ohio-law", "service", "orc-1311.07"],
    question: "After recording an Affidavit for Mechanic's Lien with the county recorder under ORC § 1311.07, within how many days must the claimant serve a copy of the affidavit on the property owner (or designee)?",
    options: [
      "Within 10 days of filing",
      "Within 15 days of filing",
      "Within 30 days of filing",
      "Within 60 days of filing"
    ],
    correct: 2,
    explanation: "Per ORC § 1311.07, the lien claimant must serve a copy of the recorded affidavit on the owner, part owner, or lessee within 30 days after filing with the county recorder; if service under ORC § 1311.19 cannot be completed, it must be posted conspicuously on the premises within 10 days after the 30-day period expires.",
    reference: "ORC § 1311.07; NASCLA Ohio 4th Ed."
  },
  {
    id: 365,
    track: "business-law",
    category: "Mechanics' Lien Law",
    subtopic: "Lien Duration & Notice to Commence Suit",
    codeEdition: "ORC 1311.11 & 1311.13; NASCLA Ohio 4th Ed.",
    ohioAmendment: false,
    ohioNote: "Ohio-specific statute: ORC §§ 1311.11 & 1311.13 set the 6-year lifespan and 60-day suit trigger.",
    difficulty: "core",
    tags: ["lien-law", "ohio-law", "commence-suit", "orc-1311.11"],
    question: "How long does a perfected Ohio Mechanic's Lien remain valid (ORC § 1311.13), and how many days does the lienholder have to file suit if the owner serves a formal Notice to Commence Suit (ORC § 1311.11)?",
    options: [
      "Valid 1 year; 30 days to file suit",
      "Valid 2 years; 45 days to file suit",
      "Valid 6 years; 60 days to file suit after Notice to Commence Suit",
      "Valid 10 years; 90 days to file suit"
    ],
    correct: 2,
    explanation: "Under ORC § 1311.13, an Ohio mechanic's lien remains enforceable for 6 years after filing unless the owner serves a Notice to Commence Suit under ORC § 1311.11, which forces the lienholder to commence foreclosure within 60 days or the lien becomes void.",
    reference: "ORC §§ 1311.11, 1311.13; NASCLA Ohio 4th Ed."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = window.QUESTION_BANKS.businessLaw;
}
