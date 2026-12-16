// Ohio Contractor Plumbing Exam Simulator — Core Question Bank Part 1 (IDs 1-50)
// Aligned with 2024 Ohio Plumbing Code (OAC 4101:3, effective March 1, 2024 / Oct 15, 2025 updates) & 2021/2024 IPC
// Categories in Part 1: General Knowledge (8), General Regulations (20), Plumbing Fixtures (6),
// Water Supply Systems (10), Drainage, Waste & Vents (6 of 24)

window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS.core1 = [
  // ============================================================
  // CATEGORY 1: GENERAL KNOWLEDGE (8 questions: id 1-8)
  // ============================================================
  {
    id: 1,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Drainage Pipe Slope",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 704.1 in 2024 OPC (OAC 4101:3-7-01).",
    difficulty: "foundational",
    tags: ["slope", "drainage", "table-704.1"],
    question: "What is the minimum slope required for a 3-inch horizontal sanitary drain pipe?",
    options: [
      "1/2 inch per foot",
      "1/16 inch per foot",
      "1/4 inch per foot",
      "1/8 inch per foot"
    ],
    correct: 3,
    explanation: "Per 2021 IPC and 2024 OPC Table 704.1, horizontal drainage pipes 2-1/2 inches or less require a minimum slope of 1/4 inch per foot, pipes 3 inches to 6 inches require a minimum slope of 1/8 inch per foot, and pipes 8 inches or larger require at least 1/16 inch per foot. (Section 704.1 requires 1/4 inch per foot upstream of grease interceptors regardless of pipe size.)",
    reference: "IPC / OPC Table 704.1 & Section 704.1"
  },
  {
    id: 2,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "DWV Piping Materials",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Table 702.1 in OAC 4101:3-7-01.",
    difficulty: "foundational",
    tags: ["materials", "dwv", "abs", "table-702.1"],
    question: "Which of the following piping materials is approved for above-ground DWV (drain, waste, and vent) systems per IPC Table 702.1?",
    options: [
      "PEX tubing",
      "Copper Type K only",
      "Galvanized steel for vents only",
      "ABS plastic pipe"
    ],
    correct: 3,
    explanation: "Per 2021 IPC Table 702.1 (Above-ground Drainage and Vent Pipe), ABS plastic pipe (ASTM D2661, F628, F1488, CSA B181.1) is approved for above-ground DWV systems. PEX is a water supply material not listed in Table 702.1, copper Types K, L, M, and DWV are all approved (not Type K only), and galvanized steel pipe (ASTM A53) is approved for both above-ground drainage and vents.",
    reference: "IPC / OPC Table 702.1"
  },
  {
    id: 3,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Continuous Flow DFU Conversion",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 modifies Section 709.3 to add an exception for Section 301.6 discharges and clarifies that sump pump DFUs do not count toward building drain sizing (Oct 2025).",
    difficulty: "core",
    tags: ["dfu", "gpm", "continuous-flow", "section-709.3"],
    question: "Where discharges to a waste receptor or drainage system are known only in gallons per minute (GPM), each 1 GPM of continuous or semicontinuous flow equals how many drainage fixture units (DFU)?",
    options: [
      "1 DFU",
      "2 DFU",
      "4 DFU",
      "7.5 DFU"
    ],
    correct: 1,
    explanation: "Per 2021 IPC Section 709.3 (Values for continuous and semicontinuous flow), where discharges to a waste receptor or drainage system are only known in GPM, the DFU value is computed on the basis that 1 GPM equals 2 DFU. By contrast, Water Supply Fixture Units (WSFU) are converted to GPM non-linearly via Appendix E Table E103.3(3) (Hunter's Curve).",
    reference: "IPC / OPC Section 709.3"
  },
  {
    id: 4,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Potable Water Solder Standards",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-6-01 §605.2.1 keeps strict lead-free limits on drinking water supply piping while exempting dedicated nonpotable piping, toilets, urinals, shower valves, and >=2-in gate valves.",
    difficulty: "foundational",
    tags: ["copper", "solder", "lead-free", "section-605"],
    question: "When soldering copper potable water supply piping, what type of solder is required?",
    options: [
      "60/40 rosin-core electronics solder",
      "50/50 tin-lead standard plumbing solder",
      "High-temperature silver brazing alloy only",
      "95/5 tin-antimony or other <=0.2% lead-free solder"
    ],
    correct: 3,
    explanation: "Per 2021 IPC Sections 605.12.3 and 605.13.6, soldered joints on potable water supply piping must use lead-free solder (containing not more than 0.2% lead) and flux conforming to ASTM B32, B813, B828, and NSF 61, while Section 605.2.1 limits wetted drinking water components to a 0.25% weighted average lead content (NSF 372). 95/5 tin-antimony is a compliant lead-free solder.",
    reference: "IPC / OPC Sections 605.12.3, 605.13.6 & 605.2.1"
  },
  {
    id: 5,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Plastic Pipe Pressure Ratings",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 605.3 & Table 605.3 in OAC 4101:3-6-01.",
    difficulty: "core",
    tags: ["pvc", "astm-d1785", "pressure-rating", "water-service"],
    question: "What is true regarding the working pressure rating of standard Schedule 40 PVC pipe (ASTM D1785) at 73°F?",
    options: [
      "100 PSI constant across all pipe sizes",
      "160 PSI fixed rating up to 4 inches",
      "It decreases as pipe diameter increases",
      "300 PSI uniform Schedule 40 rating"
    ],
    correct: 2,
    explanation: "Under ASTM D1785, Schedule 40 PVC working pressure ratings at 73°F decrease as nominal diameter increases because wall-to-diameter ratio decreases (e.g., 1/2-inch is rated at 600 PSI, 1-inch at 450 PSI, and 4-inch at 220 PSI). Per IPC Section 605.3 and Table 605.3, underground water service pipe must have a minimum working pressure rating of 160 PSI at 73.4°F; rigid PVC is not approved for interior hot/cold water distribution in Table 605.4.",
    reference: "IPC / OPC Section 605.3, Table 605.3 & ASTM D1785"
  },
  {
    id: 6,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Pipe Area Plumbing Math",
    codeEdition: "Plumbing Trade Math",
    ohioAmendment: false,
    ohioNote: "Standard Lee Smith trade math calculation tested on PSI / OCILB exams.",
    difficulty: "foundational",
    tags: ["math", "area", "pipe-sizing"],
    question: "Using nominal pipe dimensions (inside diameter = 4.0 inches), what is the inside cross-sectional area of a 4-inch circular pipe?",
    options: [
      "8.726 square inches",
      "12.566 square inches",
      "16.000 square inches",
      "50.265 square inches"
    ],
    correct: 1,
    explanation: "The cross-sectional area of a circle is A = pi x r^2 (or 0.7854 x d^2). Using nominal d = 4.0 inches (radius r = 2.0 inches): A = 3.14159 x (2)^2 = 12.566 square inches. (In hydraulic design calculations under IPC Appendix E, exact inside diameters vary slightly by pipe schedule and material.)",
    reference: "Plumbing Trade Math (A = pi x r^2)"
  },
  {
    id: 7,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Drainage Directional Fittings",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 706.3 in OAC 4101:3-7-01.",
    difficulty: "core",
    tags: ["fittings", "short-sweep", "table-706.3"],
    question: "According to IPC Table 706.3, when is a short-sweep 1/4 bend permitted for a horizontal-to-horizontal change of direction in a drainage system?",
    options: [
      "Only on fixture drains 2 inches and smaller",
      "Never — short-sweep 1/4 bends are prohibited in all drainage positions",
      "On any size horizontal building drain",
      "Only on 3-inch and larger horizontal branches"
    ],
    correct: 0,
    explanation: "Per 2021 IPC Table 706.3 (Footnote a), short-sweep 1/4 bends are permitted for horizontal-to-horizontal changes of direction ONLY on pipe sizes 2 inches and smaller. For horizontal-to-horizontal turns larger than 2 inches, long-turn fittings (long sweep 1/4 bends, combination wye and 1/8 bends, or wyes) are required. Note that for vertical-to-horizontal transitions, Footnote b also allows short sweeps on 3-inch and larger pipes.",
    reference: "IPC / OPC Table 706.3 (Footnotes a & b)"
  },
  {
    id: 8,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Maximum Static Water Pressure",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 604.8 in OAC 4101:3-6-01.",
    difficulty: "foundational",
    tags: ["water-pressure", "prv", "section-604.8"],
    question: "Per the 2021 IPC and 2024 OPC, an approved water pressure-reducing valve (PRV) must be installed when the static water supply pressure within a building exceeds what limit?",
    options: [
      "60 PSI",
      "75 PSI",
      "80 PSI",
      "100 PSI"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 604.8 (Water pressure-reducing valve or regulator), where water pressure within a building exceeds 80 PSI static, an approved water pressure-reducing valve conforming to ASSE 1003 or CSA B356 with a strainer must be installed to reduce the pressure in the building water distribution piping to 80 PSI static or less.",
    reference: "IPC / OPC Section 604.8"
  },

  // ============================================================
  // CATEGORY 2: GENERAL REGULATIONS (20 questions: id 9-28)
  // ============================================================
  {
    id: 9,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Protection Against Contact",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 305.1 in OAC 4101:3-3-01.",
    difficulty: "core",
    tags: ["pipe-protection", "sheathing", "corrosion", "section-305.1"],
    question: "What is the minimum thickness of approved plastic sheathing required to protect metallic piping (other than cast iron, ductile iron, or galvanized steel) passing through concrete, cinder walls, or masonry?",
    options: [
      "0.004 inch (4 mil)",
      "0.008 inch (8 mil)",
      "0.025 inch (25 mil)",
      "0.0575 inch (No. 16 gage)"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 305.1 (Protection against contact), metallic piping other than cast iron, ductile iron, and galvanized steel cannot directly contact steel framing, concrete, cinder walls, masonry, or corrosive soil. Where sheathing is used, it must be an approved plastic material not less than 0.008 inch (8 mil / 0.203 mm) thick and allow longitudinal pipe movement at penetrations.",
    reference: "IPC / OPC Section 305.1"
  },
  {
    id: 10,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Freezing & Burial Depth",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 keeps §305.4 exterior water supply depth (>=6 in below frost line and >=12 in below grade) while DELETING §305.4.1 (building sewer depth), leaving sewer depth to local authorities.",
    difficulty: "core",
    tags: ["frost-line", "burial-depth", "water-service", "section-305.4"],
    question: "Exterior underground water supply system piping installed outside a building must be placed at what minimum depth?",
    options: [
      "At least 4 inches below the frost line and 8 inches below grade",
      "At least 6 inches below the frost line and 12 inches below grade",
      "At least 12 inches below the frost line and 24 inches below grade",
      "At least 18 inches below grade regardless of frost depth"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 305.4, exterior water supply system piping must be installed not less than 6 inches (152 mm) below the frost line and not less than 12 inches (305 mm) below grade. Note that Ohio Amendment OAC 4101:3-3-01 deletes IPC Section 305.4.1 (building sewer depth), leaving sewer depth to local sewer purveyors or health districts.",
    reference: "IPC / OPC Section 305.4 (OAC 4101:3-3-01)"
  },
  {
    id: 11,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Trenching Near Footings",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 307.5 in OAC 4101:3-3-01.",
    difficulty: "core",
    tags: ["trenching", "footings", "bearing-plane", "section-307.5"],
    question: "When a trench is dug parallel to and near a building footing or foundation wall, the trench must not extend into the bearing plane defined by what angle downward from the bottom outer edge of the footing?",
    options: [
      "60 degrees",
      "90 degrees",
      "30 degrees",
      "45 degrees"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Section 307.5 (Trench location), trenches installed parallel to footings and walls must not extend into the bearing plane of a footing or wall. The upper boundary of the bearing plane is a line extending downward from the outside bottom edge of the footing at an angle of 45 degrees from the horizontal.",
    reference: "IPC / OPC Section 307.5"
  },
  {
    id: 12,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Steel Shield Plates",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 305.6 in OAC 4101:3-3-01 (note IRC/RCO residential framing uses 1-1/2 in for P2603.2.1, whereas commercial IPC/OPC §305.6 specifies 1-1/4 in).",
    difficulty: "core",
    tags: ["shield-plates", "framing", "physical-damage", "section-305.6"],
    question: "Under IPC Section 305.6, steel shield plates are required in concealed locations where piping (other than cast iron or galvanized steel) is installed in bored holes or notches within what distance of the nearest edge of a stud, joist, or rafter?",
    options: [
      "Less than 1-1/4 inches",
      "Less than 1-1/2 inches",
      "Less than 2 inches",
      "Less than 1 inch"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Section 305.6 (Protection against physical damage), concealed piping (other than cast iron or galvanized steel) installed through holes or notches in framing members less than 1-1/4 inches (32 mm) from the nearest edge must be protected by steel shield plates at least 0.0575 inch (No. 16 gage) thick, extending at least 2 inches above sole plates and below top plates.",
    reference: "IPC / OPC Section 305.6"
  },
  {
    id: 13,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Pipe Support Spacing",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 308.5 in OAC 4101:3-3-01.",
    difficulty: "core",
    tags: ["hangers", "copper-tubing", "support-spacing", "table-308.5"],
    question: "According to IPC Table 308.5, what is the maximum horizontal hanger support interval for 1-1/2 inch copper or copper-alloy tubing?",
    options: [
      "4 feet",
      "6 feet",
      "8 feet",
      "10 feet"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Table 308.5 (Hanger Spacing), copper or copper-alloy tubing 1-1/4 inch diameter and smaller requires horizontal support every 6 feet, while copper tubing 1-1/2 inch diameter and larger requires horizontal support at maximum intervals of 10 feet. (Solid copper pipe allows 12-foot horizontal spacing.)",
    reference: "IPC / OPC Table 308.5"
  },
  {
    id: 14,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "DWV Rough-In Water Test",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 replaces IPC Section 312.2 with Ohio Section 312.2.1 (Drainage and vent rough-in water test).",
    difficulty: "core",
    tags: ["testing", "dwv", "water-test", "section-312.2.1"],
    question: "When testing a DWV system in sections with water, what minimum head of water and hold duration are required?",
    options: [
      "A 5-foot head of water for 15 minutes",
      "A 10-foot head of water for 15 minutes",
      "50 PSI for 30 minutes",
      "100 PSI for 2 hours"
    ],
    correct: 1,
    explanation: "Per 2024 OPC (OAC 4101:3-3-01) Section 312.2.1 and 2021 IPC Section 312.2, a DWV water test may test the entire system by filling to overflow at the highest opening, or test in sections. When tested in sections, no section shall be tested with less than a 10-foot head of water (except the uppermost 10 feet of the system), held for at least 15 minutes.",
    reference: "OAC 4101:3-3-01 Section 312.2.1 / IPC Section 312.2"
  },
  {
    id: 15,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "DWV Rough-In Air Test",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "CRITICAL OHIO AMENDMENT: OAC 4101:3-3-01 DELETES IPC §312.3 and adopts §312.2.2, which PERMITS a 5 PSI air test on plastic DWV ONLY if permitted by the pipe, fitting, and solvent cement manufacturers (using dual 7.5 psig relief valves). Base 2021 IPC §312.3 prohibits air tests on plastic piping.",
    difficulty: "advanced",
    tags: ["testing", "air-test", "ohio-amendment", "section-312.2.2"],
    question: "Under Ohio Plumbing Code Section 312.2.2 (when permitted by the manufacturer of the piping, fittings, and solvent cement), what uniform gauge pressure and duration are required for a DWV rough-in air test?",
    options: [
      "5 PSI (or 10-inch mercury column) for at least 15 minutes",
      "10 PSI for 15 minutes",
      "50 PSI for 15 minutes",
      "3 PSI for 10 minutes"
    ],
    correct: 0,
    explanation: "Under 2024 OPC (OAC 4101:3-3-01), Ohio deletes base IPC Section 312.3 and replaces it with Section 312.2.2: when permitted by the pipe, fitting, and solvent cement manufacturers, an air test requires 5 PSI (or 10-inch column of mercury) held for at least 15 minutes with dual 7.5 psig relief valves. (Watch the exam trap: unmodified 2021 IPC §312.3 prohibits air testing plastic piping altogether.)",
    reference: "OAC 4101:3-3-01 Section 312.2.2 (deletes IPC 312.3)"
  },
  {
    id: 16,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Approvals & Permits",
    codeEdition: "2024 OPC / OBC Ch. 1 / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-1-01 §101.3 deletes IPC Chapter 1 administration and refers to Ohio Building Code (OBC) Chapter 1 (OAC 4101:1-1-01), where Ohio uses 'approvals' instead of 'permits', coordinated with local health districts under ORC Ch. 3703.",
    difficulty: "foundational",
    tags: ["permits", "approvals", "administration", "oac-4101-3-1"],
    question: "Which of the following plumbing tasks requires a permit or plan approval rather than qualifying as an exempt minor repair?",
    options: [
      "Replacing a worn faucet washer",
      "Clearing a stoppage in a drain line without rearranging piping",
      "Installing a new water heater",
      "Tightening a loose shower head connection"
    ],
    correct: 2,
    explanation: "Per 2021 IPC Sections 106.1–106.2 (and Ohio Building Code Chapter 1 Sections 102.10/105 via OAC 4101:3-1-01 §101.3), installing a new water heater requires formal approval/permit and inspection. Minor maintenance such as clearing stoppages or stopping leaks without replacing concealed piping or rearranging fixtures/valves is exempt.",
    reference: "OAC 4101:3-1-01 §101.3 / OBC Ch. 1; 2021 IPC §§106.1–106.2"
  },
  {
    id: 17,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Nonpotable Pipe Identification",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 608.9.2 in OAC 4101:3-6-01 (note Chapter 13 nonpotable water systems are deferred to ODH OAC 3701-28, while §608.9 identification remains in Ch. 6).",
    difficulty: "foundational",
    tags: ["color-coding", "nonpotable", "purple", "section-608.9.2"],
    question: "Under the 2021 IPC and 2024 OPC, nonpotable water distribution piping must be color-coded using which required color?",
    options: [
      "Blue",
      "Red",
      "Green",
      "Purple"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Section 608.9.2 (Distribution pipe), nonpotable water distribution piping must be identified by the color purple (Pantone 512, 522, or equivalent) and labeled with 'CAUTION: NONPOTABLE WATER – DO NOT DRINK' (per §608.9.2.1). (APWA uses green for underground sewer utility locating, not an IPC Chapter 3 pipe-color mandate.)",
    reference: "IPC / OPC Sections 608.9 & 608.9.2"
  },
  {
    id: 18,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Prohibited Drainage Fittings",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 706.3 & Table 706.3 in OAC 4101:3-7-01.",
    difficulty: "core",
    tags: ["fittings", "sanitary-tee", "table-706.3", "prohibited"],
    question: "Which of the following directional fitting applications is prohibited in a sanitary drainage system?",
    options: [
      "A sanitary tee installed on a vertical-to-horizontal change of direction",
      "A long sweep 1/4 bend on a horizontal-to-horizontal branch",
      "A combination wye and 1/8 bend on a vertical-to-horizontal transition",
      "A sanitary tee installed on a horizontal-to-vertical connection"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Table 706.3 (Fittings for Change in Direction), sanitary tees are approved ONLY for horizontal-to-vertical connections and are prohibited on vertical-to-horizontal and horizontal-to-horizontal transitions. Long sweep 1/4 bends and combination wyes with 1/8 bends are approved in all three change-of-direction orientations.",
    reference: "IPC / OPC Section 706.3 & Table 706.3"
  },
  {
    id: 19,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Freeze Protection Methods",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 305.4 in OAC 4101:3-3-01.",
    difficulty: "foundational",
    tags: ["freezing", "insulation", "recirculation", "section-305.4"],
    question: "Water, soil, or waste piping installed in spaces subjected to freezing temperatures must be protected. Which of the following is NOT an approved freeze protection method by itself?",
    options: [
      "Using approved heat trace cable with thermal insulation",
      "Insulating the piping adequately",
      "Installing the piping inside a heated space",
      "Relying solely on a domestic hot water recirculation pump without insulation or heat"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Section 305.4 (Freezing), piping exposed to freezing temperatures must be protected by insulation or heat or both. Relying solely on a recirculation pump without insulation or dedicated heat is not an approved freeze protection method, as stagnant branch lines and power outages leave pipes unprotected.",
    reference: "IPC / OPC Section 305.4"
  },
  {
    id: 20,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Foundation Wall Penetrations",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §305.3 & OAC 4101:3-7-01 §706.3 mandate relieving arch or sleeve 2 pipe sizes larger AND explicitly prohibit pipe or fitting joints within exterior foundation wall assemblies.",
    difficulty: "core",
    tags: ["foundation-wall", "sleeves", "ohio-amendment", "section-305.3"],
    question: "Under Ohio Plumbing Code Section 305.3, when piping passes through an exterior foundation wall using a built-in pipe sleeve, what is required?",
    options: [
      "A sleeve 2 pipe sizes larger, with no joints inside the wall",
      "No sleeve or arch required for PVC or ABS DWV piping",
      "A 1/2-inch annular gap with couplings allowed inside the wall",
      "A tight sleeve matching the outside diameter of the pipe"
    ],
    correct: 0,
    explanation: "Per 2021 IPC Section 305.3 and Ohio Amendment OAC 4101:3-3-01 Section 305.3 (and §706.3), pipes passing through foundation walls must be protected by a relieving arch or a pipe sleeve built into the wall that is at least two nominal pipe sizes greater than the pipe passing through it, and no pipe or fitting joints may occur within the exterior foundation wall assembly.",
    reference: "OAC 4101:3-3-01 Section 305.3 & Section 706.3"
  },
  {
    id: 21,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Horizontal Drain Cleanout Spacing",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 retains §708.1.1 (100-ft horizontal drain spacing inside building) while modifying/deleting §708.1.2 building sewer cleanouts where local sewer authorities govern.",
    difficulty: "core",
    tags: ["cleanouts", "spacing", "horizontal-drain", "section-708.1.1"],
    question: "Cleanouts must be installed along horizontal drainage pipes and building drains at intervals not exceeding what maximum distance?",
    options: [
      "50 feet",
      "75 feet",
      "100 feet",
      "150 feet"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 708.1.1 (Horizontal drains and building drains), horizontal drainage pipes and building drains must be provided with cleanouts located not more than 100 feet (30,480 mm) apart regardless of pipe diameter (manholes spaced up to 400 feet apart may substitute on building drains).",
    reference: "IPC / OPC Section 708.1.1"
  },
  {
    id: 22,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Cleanout Size Limits",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 708.1.5 in OAC 4101:3-7-01.",
    difficulty: "core",
    tags: ["cleanouts", "pipe-sizing", "section-708.1.5"],
    question: "What is the minimum nominal cleanout size required for a 6-inch horizontal drain line?",
    options: [
      "2 inches",
      "3 inches",
      "4 inches",
      "6 inches"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 708.1.5 (Cleanout size), cleanouts must be the same nominal size as the piping they serve, except that cleanouts for piping larger than 4 inches need not be larger than 4 inches. Therefore, a 6-inch horizontal drain requires at least a 4-inch cleanout.",
    reference: "IPC / OPC Section 708.1.5"
  },
  {
    id: 23,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Cleanout Clearances",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 708.1.10 in OAC 4101:3-7-01.",
    difficulty: "core",
    tags: ["cleanouts", "clearance", "section-708.1.10"],
    question: "Working clearance of at least how many inches must be provided perpendicular to and in front of a cleanout opening for 6-inch and smaller piping?",
    options: [
      "6 inches",
      "12 inches",
      "18 inches",
      "24 inches"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 708.1.10 (Cleanout clearance), cleanouts on 6-inch and smaller piping require not less than 18 inches (457 mm) of clearance perpendicular to the face of the opening. Cleanouts on 8-inch and larger piping require at least 36 inches (914 mm) of clearance.",
    reference: "IPC / OPC Section 708.1.10"
  },
  {
    id: 24,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Water Supply Hydrostatic Test",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 replaces §312.5 with §312.5.1 (water test >= working pressure for 15 min) and §312.5.2 (air test >=50 psi for 15 min when permitted by piping/fitting/cement manufacturers).",
    difficulty: "core",
    tags: ["testing", "water-supply", "hydrostatic", "section-312.5.1"],
    question: "What are the minimum pressure and duration requirements for a hydrostatic (water) pressure test of a potable water supply system?",
    options: [
      "50 PSI water pressure for 10 minutes",
      "100 PSI hydrostatic test for 30 minutes",
      "At least working pressure for 15 minutes",
      "150% working pressure for 2 hours"
    ],
    correct: 2,
    explanation: "Per 2024 OPC (OAC 4101:3-3-01) Section 312.5.1 and 2021 IPC Section 312.5, a water pressure test on the potable water supply system must use potable water at not less than the working pressure of the system and hold that pressure for at least 15 minutes. (Where an air test is permitted instead under §312.5 / Ohio §312.5.2, the test pressure is at least 50 PSI for 15 minutes.)",
    reference: "OAC 4101:3-3-01 §§312.5.1–312.5.2 / IPC §312.5"
  },
  {
    id: 25,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Plastic Pipe Support Spacing",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 308.5 in OAC 4101:3-3-01.",
    difficulty: "foundational",
    tags: ["hangers", "abs", "pvc", "table-308.5"],
    question: "What is the maximum horizontal hanger spacing permitted for 2-inch ABS pipe?",
    options: [
      "4 feet",
      "6 feet",
      "8 feet",
      "10 feet"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Table 308.5, both ABS and PVC plastic pipe require horizontal support at maximum intervals of 4 feet for all pipe sizes (and vertical support every 10 feet with a mid-story guide for 2 inches and smaller).",
    reference: "IPC / OPC Table 308.5"
  },
  {
    id: 26,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Cleanouts at Direction Changes",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 708.1.4 in OAC 4101:3-7-01.",
    difficulty: "foundational",
    tags: ["cleanouts", "direction-change", "section-708.1.4"],
    question: "Where a horizontal drainage pipe changes horizontal direction by more than 45 degrees, what must be installed at the change of direction?",
    options: [
      "A cleanout",
      "A gate valve",
      "A backwater valve",
      "An air admittance valve"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Section 708.1.4 (Changes of direction), cleanouts are required where a horizontal drainage pipe, building drain, or building sewer changes direction by more than 45 degrees. Exception: where more than one >45-degree change of direction occurs within 40 feet of developed length, the cleanout for the first change serves all turns within that 40-foot run.",
    reference: "IPC / OPC Section 708.1.4"
  },
  {
    id: 27,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Bored Holes in Floor Joists",
    codeEdition: "2024 OPC / OBC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "IPC §307.2 coordinates with OBC/IBC §2308.4.2.4 (or RCO for 1-3 family dwellings).",
    difficulty: "core",
    tags: ["joists", "bored-holes", "structural", "section-307.2"],
    question: "What is the maximum diameter of a hole that may be bored in a solid sawn 2x10 floor joist?",
    options: [
      "Any size as long as it is centered in the span",
      "Not more than 1/3 of the joist depth",
      "Not more than 40% of the joist depth",
      "Not more than 60% of the joist depth"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 307.2 and IBC/OBC Section 2308.4.2.4, holes bored in solid sawn wood joists must not exceed 1/3 of the actual depth of the joist and must be at least 2 inches from the top or bottom edge. For a 2x10 (9-1/4 in actual depth), the maximum hole diameter is approximately 3-1/16 inches.",
    reference: "IPC / OPC Section 307.2 & IBC 2308.4.2.4"
  },
  {
    id: 28,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Rough-In Inspection Timing",
    codeEdition: "2024 OPC / OBC Ch. 1 / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-1-01 §101.3 refers inspection administration to OBC Chapter 1 Section 108 (OAC 4101:1-1-01); 2021 IPC moved Inspections from §107.2 to §112.2.",
    difficulty: "foundational",
    tags: ["inspection", "rough-in", "section-112.2", "obc-108"],
    question: "When must a plumbing rough-in inspection be performed?",
    options: [
      "After all piping is installed and concealed behind drywall",
      "Only if the building inspector specifically requests one",
      "Only on commercial buildings over 5,000 square feet",
      "After the piping is installed and tested, and before it is covered, concealed, or put into use"
    ],
    correct: 3,
    explanation: "Per 2021 IPC Section 112.2 (and Ohio Building Code Section 108 via OAC 4101:3-1-01 §101.3), rough-in piping must remain exposed and accessible until inspected, tested, and approved—before any part of the work is covered, concealed, or placed in service.",
    reference: "OAC 4101:3-1-01 (OBC Section 108) & 2021 IPC Section 112.2"
  },

  // ============================================================
  // CATEGORY 3: PLUMBING FIXTURES (6 questions: id 29-34)
  // ============================================================
  {
    id: 29,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Urinal Substitution Limits",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 424.2 in OAC 4101:3-4-01 (renumbered from §419.2 in pre-2018 IPC).",
    difficulty: "core",
    tags: ["urinals", "water-closets", "assembly", "section-424.2"],
    question: "In an assembly occupancy (Group A), what is the maximum percentage of required water closets in a men's toilet room that may be replaced with urinals?",
    options: [
      "25 percent",
      "50 percent",
      "67 percent",
      "100 percent"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 424.2 (Substitution for water closets), urinals shall not be substituted for more than 67 percent of the required water closets in assembly (Group A) and educational (Group E) occupancies. In all other occupancies, urinals may substitute for up to 50 percent of the required water closets.",
    reference: "IPC / OPC Section 424.2"
  },
  {
    id: 30,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Public Hand-Washing Tempered Water",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 416.5, §607.1.2, and Ch. 2 Tempered Water definition in OAC 4101:3-4-01 (renumbered from §424.5 in pre-2018 IPC).",
    difficulty: "foundational",
    tags: ["tempered-water", "lavatory", "scald-protection", "section-416.5"],
    question: "What is the maximum water temperature permitted for tempered water delivered to a public hand-washing lavatory?",
    options: [
      "110°F",
      "100°F",
      "120°F",
      "140°F"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Section 416.5, Section 607.1.2, and the Chapter 2 Section 202 definition of 'Tempered Water,' water supplied to public hand-washing facilities through an ASSE 1070 temperature-limiting device must be between 85°F and a maximum of 110°F (43°C) to prevent scalding.",
    reference: "IPC / OPC Section 416.5, Section 607.1.2 & Chapter 2"
  },
  {
    id: 31,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Drinking Fountain Exemptions",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 keeps §410.2 (<=15 occupants) & §410.4 (restaurants serving free water) and adds in §403.1 that no plumbing facilities are required in buildings <100 sq ft if fixtures are within 500 ft.",
    difficulty: "core",
    tags: ["drinking-fountains", "exemptions", "occupant-load", "section-410.2"],
    question: "Under the 2021 IPC and 2024 Ohio Plumbing Code, drinking fountains are NOT required to be installed in which of the following occupancies?",
    options: [
      "Office buildings (Group B) with 50 occupants",
      "Assembly occupancies (Group A) with 100 occupants",
      "Occupancies with an occupant load of 15 or fewer",
      "Educational facilities (Group E) with 200 students"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 410.2 (Small occupancies), drinking fountains are not required for an occupant load of 15 or fewer. Additionally, Section 410.4 exempts restaurants that provide drinking water in containers free of charge, and OAC 4101:3-4-01 §403.1 exempts buildings under 100 sq ft where facilities are within 500 ft.",
    reference: "IPC / OPC Section 410.2 & Table 403.1"
  },
  {
    id: 32,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Accessible Plumbing Facilities",
    codeEdition: "2024 OPC / OBC Ch. 11 / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 §403.3.1 clarifies accessible routes need not extend into spaces not open to the public when equivalent public facilities are provided; §404.1 points to OBC Chapter 11 & ICC A117.1.",
    difficulty: "core",
    tags: ["accessibility", "ada", "a117.1", "section-404.1"],
    question: "Per IPC Section 404.1 and OBC/IBC Chapter 11 accessibility rules, where must accessible toilet facilities be provided in a multi-story building?",
    options: [
      "On the first floor only regardless of upper-floor restrooms",
      "In every toilet room provided on floors required to have an accessible route",
      "Only in buildings with more than 100 occupants",
      "One accessible single-user restroom per building always satisfies all floors"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 404.1 (Accessible Plumbing Facilities), accessible fixtures must be provided per IBC/OBC Chapter 11 and installed per ICC A117.1. Where toilet or bathing rooms are provided on a floor on an accessible route, accessible fixtures must be provided there (subject to specific Chapter 11 multistory accessible-route exceptions).",
    reference: "IPC / OPC Section 404.1, OBC/IBC Chapter 11 & ICC A117.1"
  },
  {
    id: 33,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Minimum Fixture Count Calculations",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Table 403.1 A-2 Restaurant ratios (1 per 75 male / 1 per 75 female) adopted unmodified in OAC 4101:3-4-01.",
    difficulty: "core",
    tags: ["table-403.1", "fixture-count", "restaurant", "water-closets"],
    question: "According to IPC Table 403.1, what is the minimum number of water closets required for female occupants in a Group A-2 restaurant with a total occupant load of 200?",
    options: [
      "2",
      "3",
      "4",
      "5"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Table 403.1 for Group A-2 'Restaurants, banquet halls and food courts,' the minimum water closet ratio is 1 per 75 for males and 1 per 75 for females. Splitting 200 occupants 50/50 per Section 403.1.1 yields 100 females: 100 / 75 = 1.33, rounded up to 2 water closets. (Note: 1 per 40 applies to nightclubs/bars/taverns, not restaurants.)",
    reference: "IPC / OPC Table 403.1 & Section 403.1.1"
  },
  {
    id: 34,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Floor Drains & Strainer Requirements",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Sections 413.2, 413.4 & 304.2 in OAC 4101:3-4-01.",
    difficulty: "core",
    tags: ["floor-drains", "strainers", "laundry", "section-413"],
    question: "Per IPC Chapter 4 Section 413 and Section 304.2, floor drains must be provided with removable strainers having openings not exceeding what maximum least dimension?",
    options: [
      "1/4 inch",
      "1/2 inch",
      "3/4 inch",
      "1 inch"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 413.2, floor drains must have removable strainers providing ready access for cleaning, and per Section 304.2 (Strainer plates on drain inlets), all strainer openings must be not greater than 1/2 inch (12.7 mm) in least dimension for rodent-proofing. Additionally, Section 413.4 mandates floor drains in rooms containing automatic clothes washers in public laundries and multi-family central washing facilities.",
    reference: "IPC / OPC Sections 413.2, 413.4 & 304.2"
  },

  // ============================================================
  // CATEGORY 4: WATER SUPPLY SYSTEMS (10 questions: id 35-44)
  // ============================================================
  {
    id: 35,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "T&P Relief Discharge Piping",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 504.6 in OAC 4101:3-5-01.",
    difficulty: "core",
    tags: ["water-heater", "tp-valve", "discharge", "section-504.6"],
    question: "Where must a water heater temperature and pressure (T&P) relief valve discharge pipe terminate?",
    options: [
      "Directly connected into the building sanitary sewer line",
      "Via a same-room air gap (<=6 in. above floor/receptor) or outdoors",
      "Coupled tightly into a basement floor drain without an air gap",
      "Piped into a sealed condensate pump reservoir with check valve"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 504.6, T&P relief discharge piping must discharge through an air gap in the same room as the water heater to the floor, pan, waste receptor, or outdoors, in a readily observable location. The outlet end must be not more than 6 inches nor less than two times the discharge pipe diameter above the floor or waste receptor flood level rim, without threads, valves, or traps.",
    reference: "IPC / OPC Section 504.6"
  },
  {
    id: 36,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Water Heater Drain Pans",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: true,
    ohioNote: "Oct 15, 2025 OAC 4101:3-5-01 amendment to §504.7 adopted 2024 IPC language allowing plastic pans meeting prescribed flame-spread and smoke-developed indices (whereas base 2021 IPC banned plastic pans under gas-fired heaters).",
    difficulty: "foundational",
    tags: ["water-heater", "drain-pan", "section-504.7"],
    question: "When a storage water heater or hot water storage tank is installed in a location where leakage could cause damage, what is required?",
    options: [
      "A corrosion-resistant drain pan with >=3/4-inch drain line",
      "An automatic shutoff valve on the fuel supply",
      "Seismic bracing straps anchored to framing",
      "A second T&P relief valve on the cold inlet"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Sections 504.7 through 504.7.2, a galvanized steel (min 0.0236 in), aluminum, plastic (min 0.036 in; meeting flame-spread/smoke-developed indices under Oct 2025 OAC 4101:3-5-01 for gas units), or other approved pan is required where leaks could cause damage, fitted with at least a 3/4-inch drain terminating over an indirect waste receptor/floor drain or outdoors 6 to 24 inches above grade.",
    reference: "OAC 4101:3-5-01 / IPC Sections 504.7–504.7.2"
  },
  {
    id: 37,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "High-Hazard Backflow Protection",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC §608.17.6 & Table 608.1 in OAC 4101:3-6-01 (note Ohio OEPA OAC 3745-95 governs service-entrance containment separately).",
    difficulty: "core",
    tags: ["backflow", "rpz", "high-hazard", "section-608.17.6"],
    question: "Which backflow prevention assembly is required where a potable water line connects to a pump, tank, or equipment subject to high-hazard (health hazard) backpressure, such as a sewage pump?",
    options: [
      "Dual check valve",
      "Atmospheric vacuum breaker (AVB)",
      "Reduced pressure principle (RPZ) backflow prevention assembly",
      "Hose bibb vacuum breaker"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Section 608.17.6 (Connections subject to backpressure) and Table 608.1, a potable water connection to a nonpotable line, fixture, tank, vat, pump, or equipment subject to high-hazard backpressure must be protected by a reduced pressure principle (RPZ) backflow prevention assembly (ASSE 1013 / AWWA C511) or an approved air gap.",
    reference: "IPC / OPC Section 608.17.6 & Table 608.1"
  },
  {
    id: 38,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Minimum Fixture Flow Pressure",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 604.3 & Table 604.3 in OAC 4101:3-6-01.",
    difficulty: "core",
    tags: ["flow-pressure", "table-604.3", "sizing", "water-supply"],
    question: "Per IPC Table 604.3, what is the minimum required flow pressure at the fixture supply pipe outlet for a close-coupled tank-type water closet or a pressure-balanced/thermostatic shower mixing valve?",
    options: [
      "20 PSI",
      "8 PSI",
      "15 PSI",
      "35 PSI"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Table 604.3 (Water Distribution System Design Criteria), a tank-type water closet (close-coupled, one-piece, or flushometer tank) and a balanced-pressure/thermostatic shower or bathtub mixing valve each require at least 20 PSI flow pressure. Standard lavatories, sinks, and hose bibbs require 8 PSI, flushometer urinals require 25 PSI, and siphonic flushometer water closets require 35 PSI.",
    reference: "IPC / OPC Section 604.3 & Table 604.3"
  },
  {
    id: 39,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Potable Water Air Gaps",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Table 608.16.1 in OAC 4101:3-6-01 (renumbered from Table 608.15.1 in 2015 IPC).",
    difficulty: "foundational",
    tags: ["air-gap", "lavatory", "backflow", "table-608.16.1"],
    question: "What is the minimum required air gap above the flood level rim for a lavatory faucet supply outlet?",
    options: [
      "1/2 inch",
      "1 inch (or two times the effective opening, whichever is greater)",
      "2 inches",
      "4 inches"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Table 608.16.1 (Minimum Required Air Gaps), lavatories and other fixtures with an effective opening not greater than 1/2 inch diameter require a minimum 1-inch air gap when not affected by side walls (1-1/2 inches if affected by side walls), and generally not less than twice the effective opening.",
    reference: "IPC / OPC Table 608.16.1"
  },
  {
    id: 40,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Thermal Expansion Control",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 607.3 in OAC 4101:3-6-01.",
    difficulty: "foundational",
    tags: ["thermal-expansion", "expansion-tank", "closed-system", "section-607.3"],
    question: "A thermal expansion control device (such as an expansion tank) is required on a storage water heater installation under what condition?",
    options: [
      "Whenever a hot-water recirculation pump is installed",
      "Only when the storage tank capacity exceeds 50 gallons",
      "Only when the thermostat exceeds 140°F",
      "When a check valve, PRV, or backflow preventer creates a closed system"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Section 607.3 (Thermal expansion control), where a storage water heater is supplied with cold water that passes through a check valve, pressure-reducing valve (PRV), or backflow preventer, a thermal expansion control device must be connected to the water heater's cold water supply pipe downstream of all such devices so distribution pressure does not exceed 80 PSI.",
    reference: "IPC / OPC Section 607.3"
  },
  {
    id: 41,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Hot Water Temperature Definition",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Chapter 2 §202 & Section 607.1 in OAC 4101:3-2-01 / 4101:3-6-01.",
    difficulty: "foundational",
    tags: ["hot-water", "temperature", "definition", "section-202"],
    question: "By IPC Chapter 2 definition, 'hot water' supplied to plumbing fixtures must be at or above what minimum temperature?",
    options: [
      "90°F",
      "100°F",
      "110°F",
      "120°F"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Chapter 2 (Section 202), 'HOT WATER' is defined as water at a temperature greater than or equal to 110°F (43°C). Under Section 607.1, hot water is required for bathing, washing, culinary, cleansing, laundry, and building maintenance (with tempered water 85°F–110°F permitted for nonresidential bathing and hand washing).",
    reference: "IPC / OPC Chapter 2 (Section 202) & Section 607.1"
  },
  {
    id: 42,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Water Hammer Arrestors",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 604.9 in OAC 4101:3-6-01.",
    difficulty: "foundational",
    tags: ["water-hammer", "quick-closing-valves", "asse-1010", "section-604.9"],
    question: "Water hammer arrestors conforming to ASSE 1010 are required to be installed where what condition exists?",
    options: [
      "Where quick-closing valves (solenoids, flushometers) are used",
      "On every cold-water branch regardless of valve type",
      "Only on water distribution piping 1 inch and larger",
      "Only in commercial buildings over three stories"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Section 604.9 (Water hammer), the flow velocity of the water distribution system must be controlled to reduce the possibility of water hammer, and a water hammer arrestor (conforming to ASSE 1010) must be installed where quick-closing valves are utilized, installed in an accessible location per manufacturer instructions.",
    reference: "IPC / OPC Section 604.9"
  },
  {
    id: 43,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Lawn Irrigation Backflow Protection",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Section 608.17.5 in OAC 4101:3-6-01 (note Ohio EPA OAC 3745-95 containment rules may require RPZ at service entrance if local purveyor classifies irrigation as high hazard).",
    difficulty: "core",
    tags: ["irrigation", "backflow", "avb", "pvb", "section-608.17.5"],
    question: "Under 2021 IPC Section 608.17.5, which of the following is NOT an approved backflow preventer for a lawn irrigation system?",
    options: [
      "Atmospheric vacuum breaker (AVB) with no downstream valves",
      "Pressure vacuum breaker (PVB) assembly",
      "Reduced pressure principle (RPZ) backflow prevention assembly",
      "A dual check valve with no test ports"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Section 608.17.5 (Connections to lawn irrigation systems), plain-water lawn irrigation systems must be protected by an atmospheric vacuum breaker (AVB, with no shutoff/control valves downstream), a pressure vacuum breaker (PVB), a spill-resistant vacuum breaker, or a reduced pressure principle (RPZ) assembly (RPZ is mandatory if chemicals are injected). An untestable dual check valve is not approved.",
    reference: "IPC / OPC Section 608.17.5 & Table 608.1"
  },
  {
    id: 44,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Shower Maximum Water Temperature",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted from 2021 IPC Sections 412.3 & 412.4 in OAC 4101:3-4-01 (renumbered from §§424.3–424.4 in 2015 IPC).",
    difficulty: "foundational",
    tags: ["showers", "scald-protection", "temperature-limit", "section-412.3"],
    question: "What is the maximum hot water temperature setting permitted for shower mixing valves in a public or individual shower facility?",
    options: [
      "110°F",
      "120°F",
      "140°F",
      "There is no maximum if a pressure-balanced valve is installed"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Sections 412.3 (Individual shower valves) and 412.4 (Multiple/gang showers), anti-scald mixing valves (ASSE 1016 or ASSE 1069) must be equipped with a means to limit the maximum setting of the valve to 120°F (49°C), which must be field-adjusted per manufacturer instructions. (110°F is the limit for public hand-washing lavatories under §416.5.)",
    reference: "IPC / OPC Sections 412.3 & 412.4"
  },

  // ============================================================
  // CATEGORY 5: DRAINAGE, WASTE & VENTS (6 of 24 questions: id 45-50)
  // ============================================================
  {
    id: 45,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Water Closet DFU Value",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 709.1 in OAC 4101:3-7-01.",
    difficulty: "foundational",
    tags: ["dfu", "water-closet", "table-709.1"],
    question: "According to IPC Table 709.1, how many drainage fixture units (DFU) does a private (residential) 1.6 GPF (or less) water closet have?",
    options: [
      "2 DFU",
      "3 DFU",
      "4 DFU",
      "6 DFU"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Table 709.1, a private water closet with a flush volume of 1.6 gallons per flushing cycle or less is assigned 3 DFU (while a public 1.6 GPF water closet is 4 DFU). For water closets exceeding 1.6 GPF, the values are 4 DFU (private) and 6 DFU (public).",
    reference: "IPC / OPC Table 709.1"
  },
  {
    id: 46,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Lavatory DFU Value",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 709.1 in OAC 4101:3-7-01.",
    difficulty: "foundational",
    tags: ["dfu", "lavatory", "table-709.1"],
    question: "What is the drainage fixture unit (DFU) value for a lavatory per IPC Table 709.1?",
    options: [
      "2 DFU",
      "0.5 DFU",
      "1.5 DFU",
      "1 DFU"
    ],
    correct: 3,
    explanation: "Per 2021 IPC / 2024 OPC Table 709.1 (under 'Lavatory'), a lavatory is rated at 1 DFU with a minimum 1-1/4 inch trap size (unlike drinking fountains at 0.5 DFU or bathtubs/showers/kitchen sinks at 2 DFU).",
    reference: "IPC / OPC Table 709.1"
  },
  {
    id: 47,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Horizontal Fixture Branch Sizing",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Table 710.1(2) in OAC 4101:3-7-01.",
    difficulty: "core",
    tags: ["dfu", "horizontal-branch", "sizing", "table-710.1(2)"],
    question: "According to IPC Table 710.1(2), what is the maximum number of drainage fixture units (DFU) permitted on a 3-inch horizontal fixture branch?",
    options: [
      "20 DFU",
      "36 DFU",
      "42 DFU",
      "12 DFU"
    ],
    correct: 0,
    explanation: "Per 2021 IPC / 2024 OPC Table 710.1(2) (Horizontal Fixture Branches and Stacks), a 3-inch horizontal fixture branch can carry a maximum of 20 DFU regardless of pipe slope. (By contrast, Table 710.1(1) governs building drains and building sewers by slope, where a 3-inch building drain carries 36 DFU at 1/8 in/ft or 42 DFU at 1/4 in/ft.)",
    reference: "IPC / OPC Table 710.1(2)"
  },
  {
    id: 48,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Minimum Vent Pipe Size",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Sections 906.1 & 906.2 in OAC 4101:3-9-01.",
    difficulty: "foundational",
    tags: ["vents", "minimum-size", "section-906"],
    question: "What is the absolute minimum nominal diameter permitted for any vent pipe under the IPC?",
    options: [
      "3/4 inch",
      "1 inch",
      "1-1/4 inches",
      "1-1/2 inches"
    ],
    correct: 2,
    explanation: "Per 2021 IPC / 2024 OPC Sections 906.1 and 906.2, no vent pipe shall be less than one-half the diameter of the drain served, and in no case shall any vent pipe be smaller than 1-1/4 inches (32 mm) in diameter.",
    reference: "IPC / OPC Sections 906.1 & 906.2"
  },
  {
    id: 49,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Ohio Vent Roof Termination Height",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "CRITICAL OHIO AMENDMENT: OAC 4101:3-9-01 §903.1.1 explicitly fills the base 2021 IPC [NUMBER] blank with 12 inches (304.8 mm) above the roof; §903.1.2 requires 7 ft above roofs used for assembly/promenade within 10 ft of the occupiable area.",
    difficulty: "core",
    tags: ["vent-terminal", "roof-extension", "ohio-amendment", "section-903.1.1"],
    question: "Under the 2024 Ohio Plumbing Code (OAC 4101:3-9-01 Section 903.1.1), an open vent pipe terminating through an unprotected roof must extend at least how many inches above the roof surface?",
    options: [
      "4 inches",
      "6 inches",
      "10 inches",
      "12 inches"
    ],
    correct: 3,
    explanation: "While base 2021 IPC Section 903.1.1 leaves the roof extension height bracketed for local jurisdiction adoption, Ohio Amendment OAC 4101:3-9-01 Section 903.1.1 explicitly inserts 12 inches (304.8 mm) as the mandatory minimum height above the roof. Additionally, Section 903.2 requires vent extensions of at least 3 inches diameter (enlarged >=1 ft inside the thermal envelope) where 97.5% design temperatures are 0°F or below.",
    reference: "OAC 4101:3-9-01 Section 903.1.1 (2024 OPC)"
  },
  {
    id: 50,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Prohibited Fixture Traps",
    codeEdition: "2024 OPC / 2021 IPC",
    ohioAmendment: false,
    ohioNote: "Adopted unmodified from 2021 IPC Section 1002.3 in OAC 4101:3-10-01.",
    difficulty: "foundational",
    tags: ["traps", "prohibited-traps", "s-trap", "section-1002.3"],
    question: "Which of the following trap types is specifically prohibited for general plumbing fixtures by IPC Section 1002.3?",
    options: [
      "P-trap",
      "S-trap",
      "Integral water-seal trap in a water closet",
      "Drum trap used as a solids interceptor"
    ],
    correct: 1,
    explanation: "Per 2021 IPC / 2024 OPC Section 1002.3 (Prohibited traps), S-traps, bell traps, crown-vented traps, mechanical moving-part traps, non-integral interior-partition traps (unless corrosion-resistant), and drum traps (EXCEPT drum traps used as solids interceptors or serving chemical waste systems) are prohibited. S-traps lose their seal through self-siphonage.",
    reference: "IPC / OPC Section 1002.3"
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = window.QUESTION_BANKS.core1;
