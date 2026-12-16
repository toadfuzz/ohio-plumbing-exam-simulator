// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Calculators & Reference Data
// Aligned with 2024 Ohio Plumbing Code (OAC 4101:3 / 2021 IPC),
// 2021 IFGC, OSHA 29 CFR 1926, ORC 4740/1311, & Pipefitting Math
// ============================================================

(function (global) {
  "use strict";

  const DFU_FIXTURES = [
    { id: "wc-private", label: "Water Closet, Private (1.6 gpf)", dfu: 3, minTrap: "Fixture", isWc: true },
    { id: "wc-public", label: "Water Closet, Public (1.6 gpf)", dfu: 4, minTrap: "Fixture", isWc: true },
    { id: "lavatory", label: "Lavatory (Sink)", dfu: 1, minTrap: "1-1/4\"" },
    { id: "bathtub", label: "Bathtub (w/ or w/o shower)", dfu: 2, minTrap: "1-1/2\"" },
    { id: "shower-std", label: "Shower (<= 5.7 gpm)", dfu: 2, minTrap: "1-1/2\"" },
    { id: "kitchen-sink", label: "Kitchen Sink, Domestic (w/ disposer/DW)", dfu: 2, minTrap: "1-1/2\"" },
    { id: "clothes-washer", label: "Automatic Clothes Washer (2\" standpipe)", dfu: 2, minTrap: "2\"" },
    { id: "floor-drain", label: "Floor Drain (2\" minimum)", dfu: 2, minTrap: "2\"" },
    { id: "service-sink", label: "Service / Mop Sink", dfu: 2, minTrap: "1-1/2\"" },
    { id: "urinal-1gpf", label: "Urinal (<= 1.0 gpf)", dfu: 2, minTrap: "Fixture" },
    { id: "drinking-fountain", label: "Drinking Fountain", dfu: 0.5, minTrap: "1-1/4\"" }
  ];

  // 2021 IPC / 2024 OPC Table 710.1(1): Building Drains and Sewers
  const TABLE_710_1_1 = [
    { size: "1-1/4", inches: 1.25, "1/16": null, "1/8": null, "1/4": 1, "1/2": 1 },
    { size: "1-1/2", inches: 1.5, "1/16": null, "1/8": null, "1/4": 3, "1/2": 3 },
    { size: "2", inches: 2, "1/16": null, "1/8": null, "1/4": 21, "1/2": 26 },
    { size: "2-1/2", inches: 2.5, "1/16": null, "1/8": null, "1/4": 24, "1/2": 31 },
    { size: "3", inches: 3, "1/16": null, "1/8": 36, "1/4": 42, "1/2": 50 },
    { size: "4", inches: 4, "1/16": null, "1/8": 180, "1/4": 216, "1/2": 250 },
    { size: "5", inches: 5, "1/16": null, "1/8": 390, "1/4": 480, "1/2": 575 },
    { size: "6", inches: 6, "1/16": null, "1/8": 700, "1/4": 840, "1/2": 1000 },
    { size: "8", inches: 8, "1/16": 1400, "1/8": 1600, "1/4": 1920, "1/2": 2300 },
    { size: "10", inches: 10, "1/16": 2500, "1/8": 2900, "1/4": 3500, "1/2": 4200 },
    { size: "12", inches: 12, "1/16": 3900, "1/8": 4600, "1/4": 5600, "1/2": 6700 },
    { size: "15", inches: 15, "1/16": 7000, "1/8": 8300, "1/4": 10000, "1/2": 12000 }
  ];

  // 2021 IPC / 2024 OPC Table 710.1(2): Horizontal Fixture Branches and Stacks
  const TABLE_710_1_2 = [
    { size: "1-1/2", inches: 1.5, branch: 3, oneInterval: 2, stack3OrLess: 4, stackOver3: 8 },
    { size: "2", inches: 2, branch: 6, oneInterval: 6, stack3OrLess: 10, stackOver3: 24 },
    { size: "2-1/2", inches: 2.5, branch: 12, oneInterval: 9, stack3OrLess: 20, stackOver3: 42 },
    { size: "3", inches: 3, branch: 20, oneInterval: 20, stack3OrLess: 48, stackOver3: 72 },
    { size: "4", inches: 4, branch: 160, oneInterval: 90, stack3OrLess: 240, stackOver3: 500 },
    { size: "5", inches: 5, branch: 360, oneInterval: 200, stack3OrLess: 540, stackOver3: 1100 },
    { size: "6", inches: 6, branch: 620, oneInterval: 350, stack3OrLess: 960, stackOver3: 1900 }
  ];

  // 2021 IPC / 2024 OPC Table 912.3: Wet Vent Size
  const TABLE_912_3 = [
    { size: "1-1/2", inches: 1.5, maxDfu: 1 },
    { size: "2", inches: 2, maxDfu: 4 },
    { size: "2-1/2", inches: 2.5, maxDfu: 6 },
    { size: "3", inches: 3, maxDfu: 12 }
  ];

  // 2021 IPC / 2024 OPC Table 909.1: Maximum Distance of Fixture Trap from Vent
  const TABLE_909_1 = [
    { size: "1-1/4", inches: 1.25, slope: "1/4 in/ft", slopeKey: "1/4", maxFeet: 5 },
    { size: "1-1/2", inches: 1.5, slope: "1/4 in/ft", slopeKey: "1/4", maxFeet: 6 },
    { size: "2", inches: 2, slope: "1/4 in/ft", slopeKey: "1/4", maxFeet: 8 },
    { size: "3", inches: 3, slope: "1/8 in/ft", slopeKey: "1/8", maxFeet: 12 },
    { size: "4", inches: 4, slope: "1/8 in/ft", slopeKey: "1/8", maxFeet: 16 }
  ];

  // 2021 IPC / 2024 OPC Table 906.1: Size & Developed Length of Stack Vents and Vent Stacks (1-1/4" to 6" stacks)
  const TABLE_906_1 = [
    { stack: "1-1/4", stackIn: 1.25, maxDfu: 2, lengths: { "1-1/4": 30 } },
    { stack: "1-1/2", stackIn: 1.5, maxDfu: 8, lengths: { "1-1/4": 50, "1-1/2": 150 } },
    { stack: "1-1/2", stackIn: 1.5, maxDfu: 10, lengths: { "1-1/4": 30, "1-1/2": 100 } },
    { stack: "2", stackIn: 2, maxDfu: 12, lengths: { "1-1/4": 30, "1-1/2": 75, "2": 200 } },
    { stack: "2", stackIn: 2, maxDfu: 20, lengths: { "1-1/4": 26, "1-1/2": 50, "2": 150, "2-1/2": 300 } },
    { stack: "2-1/2", stackIn: 2.5, maxDfu: 42, lengths: { "1-1/2": 30, "2": 100, "2-1/2": 300 } },
    { stack: "3", stackIn: 3, maxDfu: 10, lengths: { "1-1/2": 42, "2": 150, "2-1/2": 360, "3": 1040 } },
    { stack: "3", stackIn: 3, maxDfu: 21, lengths: { "1-1/2": 32, "2": 110, "2-1/2": 270, "3": 810 } },
    { stack: "3", stackIn: 3, maxDfu: 53, lengths: { "1-1/2": 27, "2": 94, "2-1/2": 230, "3": 680 } },
    { stack: "3", stackIn: 3, maxDfu: 102, lengths: { "1-1/2": 25, "2": 86, "2-1/2": 210, "3": 620 } },
    { stack: "4", stackIn: 4, maxDfu: 43, lengths: { "2": 35, "2-1/2": 85, "3": 250, "4": 980 } },
    { stack: "4", stackIn: 4, maxDfu: 140, lengths: { "2": 27, "2-1/2": 65, "3": 200, "4": 750 } },
    { stack: "4", stackIn: 4, maxDfu: 320, lengths: { "2": 23, "2-1/2": 55, "3": 170, "4": 640 } },
    { stack: "4", stackIn: 4, maxDfu: 540, lengths: { "2": 21, "2-1/2": 50, "3": 150, "4": 580 } },
    { stack: "5", stackIn: 5, maxDfu: 190, lengths: { "2-1/2": 28, "3": 82, "4": 320, "5": 990 } },
    { stack: "5", stackIn: 5, maxDfu: 490, lengths: { "2-1/2": 21, "3": 63, "4": 250, "5": 760 } },
    { stack: "5", stackIn: 5, maxDfu: 940, lengths: { "2-1/2": 18, "3": 53, "4": 210, "5": 670 } },
    { stack: "5", stackIn: 5, maxDfu: 1400, lengths: { "2-1/2": 16, "3": 49, "4": 190, "5": 590 } },
    { stack: "6", stackIn: 6, maxDfu: 500, lengths: { "3": 33, "4": 130, "5": 400, "6": 1000 } },
    { stack: "6", stackIn: 6, maxDfu: 1100, lengths: { "3": 26, "4": 100, "5": 310, "6": 780 } },
    { stack: "6", stackIn: 6, maxDfu: 2000, lengths: { "3": 22, "4": 84, "5": 260, "6": 660 } }
  ];

  // 2021 IPC / 2024 OPC Table 1106.2: Storm Drain Pipe Sizing (GPM)
  const TABLE_1106_2 = [
    { size: "2", vertical: 34, "1/16": 15, "1/8": 22, "1/4": 31, "1/2": 44 },
    { size: "3", vertical: 87, "1/16": 39, "1/8": 55, "1/4": 79, "1/2": 111 },
    { size: "4", vertical: 180, "1/16": 81, "1/8": 115, "1/4": 163, "1/2": 231 },
    { size: "5", vertical: 311, "1/16": 117, "1/8": 165, "1/4": 234, "1/2": 331 },
    { size: "6", vertical: 538, "1/16": 243, "1/8": 344, "1/4": 487, "1/2": 689 },
    { size: "8", vertical: 1117, "1/16": 505, "1/8": 714, "1/4": 1010, "1/2": 1429 },
    { size: "10", vertical: 2050, "1/16": 927, "1/8": 1311, "1/4": 1855, "1/2": 2623 },
    { size: "12", vertical: 3272, "1/16": 1480, "1/8": 2093, "1/4": 2960, "1/2": 4187 },
    { size: "15", vertical: 5543, "1/16": 2508, "1/8": 3546, "1/4": 5016, "1/2": 7093 }
  ];

  // 2021 IFGC Table 402.4(2): Schedule 40 Metallic Pipe, Natural Gas, <2 psi, 0.5 in. w.c. drop, 0.60 SG (CFH)
  const TABLE_IFGC_402_4_2 = [
    { length: 10, "1/2": 172, "3/4": 360, "1": 678, "1-1/4": 1390, "1-1/2": 2090, "2": 4020 },
    { length: 20, "1/2": 118, "3/4": 247, "1": 466, "1-1/4": 957, "1-1/2": 1430, "2": 2760 },
    { length: 30, "1/2": 95, "3/4": 199, "1": 374, "1-1/4": 768, "1-1/2": 1150, "2": 2220 },
    { length: 40, "1/2": 81, "3/4": 170, "1": 320, "1-1/4": 657, "1-1/2": 985, "2": 1900 },
    { length: 50, "1/2": 72, "3/4": 151, "1": 284, "1-1/4": 583, "1-1/2": 873, "2": 1680 },
    { length: 60, "1/2": 65, "3/4": 137, "1": 257, "1-1/4": 528, "1-1/2": 791, "2": 1520 },
    { length: 70, "1/2": 60, "3/4": 126, "1": 237, "1-1/4": 486, "1-1/2": 728, "2": 1400 },
    { length: 80, "1/2": 56, "3/4": 117, "1": 220, "1-1/4": 452, "1-1/2": 677, "2": 1300 },
    { length: 90, "1/2": 52, "3/4": 110, "1": 207, "1-1/4": 424, "1-1/2": 635, "2": 1220 },
    { length: 100, "1/2": 50, "3/4": 104, "1": 195, "1-1/4": 400, "1-1/2": 600, "2": 1160 },
    { length: 125, "1/2": 44, "3/4": 92, "1": 173, "1-1/4": 355, "1-1/2": 532, "2": 1020 },
    { length: 150, "1/2": 40, "3/4": 83, "1": 157, "1-1/4": 322, "1-1/2": 482, "2": 928 },
    { length: 175, "1/2": 37, "3/4": 77, "1": 144, "1-1/4": 296, "1-1/2": 443, "2": 854 },
    { length: 200, "1/2": 34, "3/4": 71, "1": 134, "1-1/4": 275, "1-1/2": 412, "2": 794 }
  ];

  // Ohio Mechanics' Lien Law (ORC Chapter 1311) Statutory Timeline
  const ORC_1311_TIMELINE = [
    { milestone: "Notice of Commencement (Owner)", statute: "ORC §1311.04", deadline: "Before first work / recording; valid 6 years", appliesTo: "Private commercial & residential (if recorded)" },
    { milestone: "Notice of Furnishing (Sub / Supplier)", statute: "ORC §1311.05", deadline: "Within 21 days of first labor or material delivery", appliesTo: "Non-prime contractors/suppliers when NOC recorded" },
    { milestone: "Affidavit for Mechanic's Lien — 1–2 Family", statute: "ORC §1311.06(B)(1)", deadline: "Within 60 days from last labor or material delivery", appliesTo: "1- or 2-family dwellings / residential condo units" },
    { milestone: "Affidavit for Mechanic's Lien — Commercial", statute: "ORC §1311.06(B)(3)", deadline: "Within 75 days from last labor or material delivery", appliesTo: "Commercial & general private improvements (120d oil/gas)" },
    { milestone: "Serve Recorded Affidavit on Owner", statute: "ORC §1311.07", deadline: "Within 30 days of recording (+10 days posting fallback)", appliesTo: "Owner, part owner, or lessee (via ORC §1311.19)" },
    { milestone: "Lien Enforcement / Notice to Commence Suit", statute: "ORC §§1311.13 / 1311.11", deadline: "Valid 6 years (60 days to file suit after Owner Notice)", appliesTo: "All perfected Ohio private mechanics' liens" }
  ];

  const OHIO_AMENDMENT_CHEATSHEET = [
    {
      section: "OAC 4101:3-1-01 (§101.3)",
      topic: "Administration & Permits",
      baseIpc: "Model IPC Ch 1 (§103–115) governs building official, permits, inspections, appeals.",
      ohioOpc: "Deletes model Ch 1 §103–115 and redirects to Ohio Building Code (OBC Ch 1 / OAC 4101:1-1-01) or RCO.",
      trap: "Authority Having Jurisdiction & permit rules come from OBC Ch 1 / ORC 3781.10, not model IPC 106.",
      drillCategory: "General Knowledge",
      drillKeywords: ["101.3", "101.1.1", "4101:3-1-01", "OBC", "RCO"]
    },
    {
      section: "OAC 4101:3-3-01 (§305.3)",
      topic: "Foundation Wall Protection",
      baseIpc: "Sleeve required where pipe passes through foundation wall.",
      ohioOpc: "Sleeve must be 2 pipe sizes larger (or relieving arch) AND NO pipe/fitting joints permitted inside exterior foundation wall assembly.",
      trap: "Never place a coupling, hub, or joint inside the foundation sleeve!",
      drillCategory: "Isometric Analysis",
      drillKeywords: ["305.3", "foundation", "sleeve", "706.3"]
    },
    {
      section: "OAC 4101:3-3-01 (§305.4 / §305.4.1)",
      topic: "Frost Depth & Sewer Burial",
      baseIpc: "Water >= 6\" below frost line & >= 12\" below grade; §305.4.1 sets sewer burial depth.",
      ohioOpc: "Retains §305.4 water depth; DELETES §305.4.1 (building sewer depth governed by local AHJ/sewer purveyor).",
      trap: "Exterior water still requires >= 6\" below frost line AND >= 12\" cover; building sewer depth is local.",
      drillCategory: "General Regulations",
      drillKeywords: ["305.4", "305.4.1", "frost", "burial", "sewer"]
    },
    {
      section: "OAC 4101:3-3-01 (§312.2 / §312.5)",
      topic: "DWV & Water Testing (Deletes 312.3/312.6/312.7)",
      baseIpc: "IPC §312.3 prohibits air-testing plastic DWV piping; separate §312.6/§312.7 sewer test sections.",
      ohioOpc: "DELETES §312.3, §312.6, §312.7. New §312.2.2 permits 5 psi / 10\" Hg DWV air test (15 min, dual 7.5 psig relief valves) ONLY IF pipe/fitting/cement mfr permits.",
      trap: "Memorize §312.2.1 (10-ft head / 15 min) and §312.2.2 (Ohio plastic air test condition + dual 7.5 psi relief).",
      drillCategory: "General Regulations",
      drillKeywords: ["312.2", "312.5", "312.9", "air test", "relief"]
    },
    {
      section: "OAC 4101:3-3-01 (§312.10)",
      topic: "Backflow Testing Jurisdiction",
      baseIpc: "IPC §312.10 covers testable backflow assemblies generally.",
      ohioOpc: "Separates OPC isolation backflow from Ohio EPA containment backflow (OAC 3745-95).",
      trap: "OEPA regulates containment at service/meter; OPC regulates premise isolation.",
      drillCategory: "General Regulations",
      drillKeywords: ["312.10", "3745-95", "backflow", "OEPA"]
    },
    {
      section: "OAC 4101:3-4-01 (§403.1–.4)",
      topic: "Minimum Plumbing Fixtures & Access",
      baseIpc: "IPC Table 403.1 requires facilities in all occupancies; §403.2 Exception 6 allows single-user mixed-sex rooms generally.",
      ohioOpc: "Exempts buildings < 100 sq ft if facilities are within 500 ft; allows adjusted actual occupant load on CofO; §403.2 Ex. 6 (Oct 2025) excludes Group E & higher ed; §403.3.1 allows key/code locks with signage; Table 403.1 fn. f -> OBC §3109.3.3 pools.",
      trap: "Buildings < 100 sq ft (toilets <= 500 ft) need no plumbing; Group E / higher-ed cannot replace sex-designated restrooms with mixed-sex single-user rooms.",
      drillCategory: "Plumbing Fixtures",
      drillKeywords: ["403.1", "403.2", "403.3.1", "100 square feet", "4101:3-4-01"]
    },
    {
      section: "OAC 4101:3-5-01 (§501.1 / §504.7)",
      topic: "Water Heaters vs Ohio Boiler Rules",
      baseIpc: "IPC Ch 5 governs water heaters; §504.7 pan materials.",
      ohioOpc: "Under §501.1, units > 200,000 BTU/hr, > 210°F, or > 120 gal fall under Ohio Boiler Rules (OAC 4101:4). Oct 2025 §504.7 allows rated plastic pans.",
      trap: "Remember the 200k BTU / 210°F / 120 gal Ohio boiler threshold in §501.1!",
      drillCategory: "Water Supply Systems",
      drillKeywords: ["504.7", "4101:4", "4101:3-5-01", "boiler", "200,000"]
    },
    {
      section: "OAC 4101:3-6-01 (§602.3 / §603.2)",
      topic: "Private Wells & Water/Sewer Separation",
      baseIpc: "IPC §602.3 regulates private water wells; §603.2 covers water/sewer spacing.",
      ohioOpc: "Deletes §602.3 & §608.17.1–.8 private wells -> Ohio Dept of Health (OAC 3701-28). §603.2 requires 5 ft undisturbed earth unless Table 702.2 sewer material or >=12\" vertical separation / sleeved >=5 ft.",
      trap: "Private water systems = ODH (OAC 3701-28), NOT OPC.",
      drillCategory: "Water Supply Systems",
      drillKeywords: ["602.3", "603.2", "3701-28", "4101:3-6-01", "608.17"]
    },
    {
      section: "OAC 4101:3-7-01 (§701.2 / §709.3 / §714.1)",
      topic: "Sewer Connection, Sump DFUs & Backwater",
      baseIpc: "IPC §709.3 assigns DFUs to sump/ejector GPM; §714.1 backwater valves per flood level.",
      ohioOpc: "§701.2 requires public sewer unless OEPA/ODH approves; §709.3 (Oct 2025) sump pump DFUs do NOT add to building drain sizing; §714.1 backwater valve when required by OEPA/purveyor.",
      trap: "Sump pump GPM does not add DFUs to the gravity building drain under Ohio §709.3!",
      drillCategory: "Drainage, Waste & Vents",
      drillKeywords: ["701.2", "709.3", "712.2", "714.1", "4101:3-7-01"]
    },
    {
      section: "OAC 4101:3-9-01 (§903.1.1 / §903.1.2 / §903.2)",
      topic: "Roof Vent Termination & Frost Closure",
      baseIpc: "IPC §903.1.1 requires vent >= 6 inches above roof; frost closure min 3\".",
      ohioOpc: "§903.1.1 requires >= 12 inches (304.8 mm) above roof! >= 7 ft above promenade/occupiable roof within 10 ft; frost closure >= 3\" increased >= 1 ft inside thermal envelope.",
      trap: "Huge Ohio trap: 12 inches above roof (NOT 6 inches)!",
      drillCategory: "Drainage, Waste & Vents",
      drillKeywords: ["903.1", "903.2", "4101:3-9-01", "918.8", "919.1"]
    },
    {
      section: "OAC 4101:3-10-01 (§1002.4.1 / §1003.4)",
      topic: "Garage Trap Seals & Elevator Pits",
      baseIpc: "IPC §1002.4.1 requires trap seal protection on floor drains; §1003.4 oil separators for elevator pits.",
      ohioOpc: "Exempts 1–3 family garage floor drains from trap seal protection; DELETES §1003.4 hydraulic elevator pit rules (deferred to OBC Ch 30 / OAC 4101:5).",
      trap: "Elevator sumps/separators are under OBC Ch 30 / Elevator Code in Ohio.",
      drillCategory: "Specialty Plumbing",
      drillKeywords: ["1002.4.1", "1003.4", "1003.1", "4101:3-10-01"]
    },
    {
      section: "OAC 4101:3-11-01 / Ch 12–13",
      topic: "Storm Sewers, Med Gas & Nonpotable",
      baseIpc: "IPC Table 1102.4 storm sewer materials; Ch 12 Med Gas; Ch 13 Nonpotable.",
      ohioOpc: "DELETES §1102.4 & Table 1102.4; Med Gas in §1202.1 (NFPA 99 / ASSE 6010); DELETES Ch 13 Nonpotable (deferred to ODH OAC 3701-28).",
      trap: "Med Gas = Ch 12 (§1202.1), NOT Ch 13! Ch 13 is deleted in Ohio.",
      drillCategory: "Specialty Plumbing",
      drillKeywords: ["1102.4", "1202.1", "4101:3-11-01", "4101:3-12-01", "4101:3-13-01"]
    }
  ];

  // Complete Code & Exam Section Index covering all 22 Trade + Business & Law categories
  const CODE_SECTION_INDEX = [
    // --- OCILB Trade (11 Categories) ---
    { code: "OAC 4101:3-1-01 / OBC §101", title: "Scope, Definitions & OBC vs. RCO 1–3 Family Applicability", keywords: "scope rco obc 1-3 family administration permit building official", category: "General Knowledge", track: "ocilb-trade" },
    { code: "IPC / OPC §305–§312", title: "Sleeves, Frost Depth, Nail Plates (16 ga), Hangers (Table 308.5) & Ohio DWV/Water Tests", keywords: "sleeve frost depth 305.1 305.3 305.6 308.5 312.2 air test water test backflow", category: "General Regulations", track: "ocilb-trade" },
    { code: "IPC / OPC §403–§425", title: "Table 403.1 Fixtures, Ohio <100 sq ft/500 ft, Clearances (15\"/21\"), Showers (900 sq in) & Tempered Water", keywords: "fixture clearance 15 inch 21 inch 403.1 416.5 tempered 110 120 shower 900", category: "Plumbing Fixtures", track: "ocilb-trade" },
    { code: "IPC / OPC §501–§608", title: "Water Heaters (Ohio Boiler >200k BTU/210°F/120 gal), T&P, WSFU, 5-ft Separation & Backflow", keywords: "water heater t&p boiler 501.1 504.7 603.2 607.3 wsfu rpz pvb vacuum breaker backflow", category: "Water Supply Systems", track: "ocilb-trade" },
    { code: "IPC / OPC §704–§714 & §903–§918", title: "Slopes, Fittings (706.3), Cleanouts (708), DFU (709/710), 12\" Ohio Roof Vent, Wet/Circuit/Island/AAVs", keywords: "slope 1/8 1/4 dfu branch stack cleanout 100 ft vent 903.1.1 906.1 909.1 912 914 916", category: "Drainage, Waste & Vents", track: "ocilb-trade" },
    { code: "IPC / OPC §802–§803", title: "Indirect Waste (2× Air Gap vs. Air Break), 3-Well Sinks, Standpipes (18\"–42\") & Neutralizing", keywords: "indirect waste food ice air gap air break standpipe chemical neutralizing", category: "Indirect Waste", track: "ocilb-trade" },
    { code: "IPC / OPC §1106–§1108", title: "Roof Drains (Eq. 11-1 GPM), Table 1106.2 Storm Sizing, Wall Area (+50%) & Secondary Scuppers", keywords: "storm roof drain rainfall gpm 1106.2.1 1106.4 secondary scupper", category: "Roof Drain Piping", track: "ocilb-trade" },
    { code: "IPC / OPC §1002–§1003 & §1202.1", title: "Traps (2\"–4\" seal), Ohio Garage/Fixture-to-Trap Limits, Grease Interceptors & NFPA 99 Med Gas", keywords: "trap seal grease interceptor retention time medical gas asse 6010 nfpa 99 house trap", category: "Specialty Plumbing", track: "ocilb-trade" },
    { code: "2024 OPC / 2021 IPC Blueprints", title: "Visual 30° Isometric Analysis (Branch/Stack DFU, Vents, Fittings, Cleanouts & Ohio Code Traps)", keywords: "isometric diagram blueprint visual branch stack wet circuit trench", category: "Isometric Analysis", track: "ocilb-trade" },
    { code: "OSHA 29 CFR 1926 & Pipe Math", title: "45° & Rolling Offsets (×1.414), Static Head (0.433/2.31), Trenching (5'/25'/2') & OHIO811", keywords: "osha trench ladder 45 offset rolling head 0.433 2.31 ohio811 excavation", category: "Plumbing Math & Safety", track: "ocilb-trade" },
    { code: "2021 IFGC §310, §402–§406, §408.4, §409 & §503", title: "Fuel Gas Sizing (Table 402.4), CSST Bonding (6 AWG), Pressure Test, Sediment Trap (§408.4) & Flue Venting", keywords: "ifgc gas csst bonding 310 402.4 406 408.4 sediment trap shutoff 503", category: "Fuel Gas (IFGC)", track: "ocilb-trade" },
    // --- Business & Law (11 Categories) ---
    { code: "ORC 4740 / OAC 4101:16", title: "OCILB Licensing Qualifications, $500k GL Insurance, 10-hr/8-hr CE & Renewal", keywords: "ocilb license insurance 500000 ce continuing education renewal 4740", category: "Licensing (OCILB)", track: "business-law" },
    { code: "ORC Chapter 1311", title: "Ohio Mechanics' Liens: Notice of Commencement, 21-Day Furnishing, 60/75-Day Affidavit & Suit", keywords: "lien mechanics notice commencement furnishing 21 60 75 30 days 1311", category: "Mechanics' Lien Law", track: "business-law" },
    { code: "NASCLA Ohio Ch 2 / ORC 1701–1776", title: "Business Entities: Sole Proprietorship, Partnership, LLC, S-Corp & C-Corp Liability", keywords: "llc corporation sole proprietorship partnership entity liability", category: "Business Organization", track: "business-law" },
    { code: "NASCLA Ohio Ch 7", title: "Estimating & Bidding: Take-Offs, Labor Burden, Overhead, Markup vs. Margin & Bid Bonds", keywords: "estimate bid markup margin overhead labor burden takeoff", category: "Estimating & Bidding", track: "business-law" },
    { code: "NASCLA Ohio Ch 8 / Ohio CSPA", title: "Contracts: Offer/Acceptance, Change Orders, Substantial Completion & 3-Day Cancellation", keywords: "contract change order breach substantial completion cspa 3 day", category: "Contract Management", track: "business-law" },
    { code: "NASCLA Ohio Ch 9", title: "Project Management: CPM Critical Path, Submittals, RFIs, Punch Lists & Closeout", keywords: "project schedule cpm critical path rfi submittal punch list", category: "Project Management", track: "business-law" },
    { code: "NASCLA Ohio Ch 13", title: "Financial Management: Balance Sheet, Cash vs. Accrual, Working Capital & Retainage", keywords: "financial balance sheet income statement cash accrual retainage ratio", category: "Financial Management", track: "business-law" },
    { code: "NASCLA Ohio Ch 4 / ORC 4123", title: "Insurance & Bonding: CGL, Ohio BWC Workers' Comp, Builders Risk & Surety Bonds", keywords: "insurance bonding workers comp bwc builders risk surety performance payment", category: "Insurance & Bonding", track: "business-law" },
    { code: "OSHA 29 CFR 1926 & 1904", title: "Jobsite Safety: OSHA 300/300A Logs, 8-hr/24-hr Reporting, Fall Protection & HazCom SDS", keywords: "osha 300 log fatality hospitalization fall 6 ft 10 ft scaffold sds ppe", category: "OSHA & Jobsite Safety", track: "business-law" },
    { code: "FLSA / Title VII / I-9 / ORC 4115", title: "Personnel: Overtime (1.5× >40 hr), Form I-9, Employee vs. 1099 & Ohio Prevailing Wage", keywords: "flsa overtime i9 discrimination prevailing wage employee independent contractor", category: "Personnel Regulations", track: "business-law" },
    { code: "IRS / Ohio Dept. of Taxation", title: "Tax Laws: FICA (7.65%), FUTA/SUTA, Form 941/W-2/1099-NEC, Ohio CAT & Sales Tax", keywords: "tax fica futa suta 941 w2 1099 cat commercial activity sales tax", category: "Tax Laws", track: "business-law" }
  ];

  function parsePipeSizeInches(sizeStr) {
    if (sizeStr === "1/2") return 0.5;
    if (sizeStr === "3/4") return 0.75;
    if (sizeStr === "1-1/4") return 1.25;
    if (sizeStr === "1-1/2") return 1.5;
    if (sizeStr === "2-1/2") return 2.5;
    return Number(sizeStr) || 0;
  }

  function calculateDfuAndPipeSize(params) {
    const p = params || {};
    let totalDfu = 0;
    let hasWc = Boolean(p.hasWaterCloset);
    const notes = [];

    const hasExplicitOverride =
      p.customDfu !== undefined &&
      p.customDfu !== null &&
      p.customDfu !== "" &&
      Number.isFinite(Number(p.customDfu));

    if (hasExplicitOverride) {
      const rawCustom = Number(p.customDfu);
      if (rawCustom < 0) {
        totalDfu = 0;
        notes.push("Warning: Negative DFU input clamped to 0 DFU.");
      } else {
        totalDfu = rawCustom;
      }
      // Clear fixture-list WC interference when explicit DFU override is active unless forceWc or checkbox explicitly sets it
      hasWc = Boolean(p.forceWc !== undefined ? p.forceWc : p.hasWaterCloset);
    } else if (Array.isArray(p.fixtureCounts)) {
      p.fixtureCounts.forEach((entry) => {
        const def = DFU_FIXTURES.find((f) => f.id === entry.id);
        const count = Math.max(0, Number(entry.count) || 0);
        if (def && count > 0) {
          totalDfu += def.dfu * count;
          if (def.isWc) hasWc = true;
        }
      });
      if (p.forceWc !== undefined) {
        hasWc = Boolean(p.forceWc);
      }
    }

    const application = p.application || "building-drain";
    const slope = p.slope || "1/4";
    let match = null;
    let maxCapacity = null;
    let reference = "IPC / OPC Table 710.1(1)";
    let overflowLabel = "> 15\" (Engineered)";

    if (application === "building-drain") {
      reference = "IPC / OPC Table 710.1(1)";
      overflowLabel = "> 15\" (Engineered)";
      const candidates = TABLE_710_1_1.filter((row) => {
        const cap = row[slope];
        if (cap === null || cap === undefined) return false;
        if (hasWc && row.inches < 3) return false;
        return cap >= totalDfu;
      });
      match = candidates[0] || null;

      // Footnote a applies wherever a 2" or 2-1/2" pipe would numerically hold the DFUs (<=24 @ 1/4", <=31 @ 1/2")
      const sub3Limit = slope === "1/2" ? 31 : slope === "1/4" ? 24 : 0;
      if (hasWc && (totalDfu <= sub3Limit || (match && match.inches === 3))) {
        notes.push("Footnote a: Minimum 3-inch building drain/sewer required when serving a water closet.");
      }
      if (match) {
        maxCapacity = match[slope];
        if (match.inches >= 8 && slope === "1/16") {
          notes.push("1/16 in/ft slope permitted only for 8-inch and larger drains.");
        }
      }
    } else {
      reference = "IPC / OPC Table 710.1(2)";
      overflowLabel = "> 6\" (Engineered)";
      const fieldMap = {
        "horizontal-branch": "branch",
        "branch-interval": "oneInterval",
        "stack-3-or-less": "stack3OrLess",
        "stack-over-3": "stackOver3"
      };
      const field = fieldMap[application] || "branch";
      const candidates = TABLE_710_1_2.filter((row) => {
        if (hasWc && row.inches < 3) return false;
        return row[field] >= totalDfu;
      });
      match = candidates[0] || null;
      if (hasWc) {
        notes.push("Water closet outlet requires minimum 3-inch drainage pipe.");
      }
      if (match) {
        maxCapacity = match[field];
      }
    }

    return {
      totalDfu: Math.round(totalDfu * 10) / 10,
      recommendedSize: match ? `${match.size}"` : overflowLabel,
      maxCapacity,
      reference,
      notes
    };
  }

  function calculateSlopeAndFall(params) {
    const runFeet = Math.max(0, Number(params && params.runFeet) || 0);
    const pitchKey = (params && params.pitch) || "1/4";
    const pitchMap = {
      "1/16": 0.0625,
      "1/8": 0.125,
      "1/4": 0.25,
      "1/2": 0.5
    };
    const pitchInPerFt = pitchMap[pitchKey] || Number(pitchKey) || 0.25;
    const totalDropInches = runFeet * pitchInPerFt;
    const totalDropFeet = totalDropInches / 12;
    const percentGrade = (pitchInPerFt / 12) * 100;

    let minPipeRule = "Applies to 2-1/2\" and smaller horizontal drains (IPC Table 704.1).";
    if (pitchInPerFt === 0.125) {
      minPipeRule = "Permitted for 3\" to 6\" horizontal drains (IPC Table 704.1).";
    } else if (pitchInPerFt === 0.0625) {
      minPipeRule = "Permitted ONLY for 8\" and larger drains (IPC Table 704.1).";
    } else if (pitchInPerFt === 0.5) {
      minPipeRule = "High-slope / storm capacity; permitted for all sizes.";
    }

    return {
      runFeet,
      pitchInPerFt,
      totalDropInches: Number(totalDropInches.toFixed(3)),
      totalDropFeet: Number(totalDropFeet.toFixed(3)),
      percentGrade: Number(percentGrade.toFixed(2)),
      minPipeRule
    };
  }

  function calculateVentSizing(params) {
    const p = params || {};
    const rawWet = Number(p.wetDfu);
    const wetDfu = Number.isFinite(rawWet) ? Math.max(0, rawWet) : 0;
    const drainSize = p.drainSize || "3";
    const drainIn = parsePipeSizeInches(drainSize);
    const rawStackDfu = Number(p.stackDfu);
    const stackDfu = Number.isFinite(rawStackDfu) ? Math.max(0, rawStackDfu) : 0;

    const hasLen = p.ventLengthFt !== undefined && p.ventLengthFt !== null && p.ventLengthFt !== "";
    const parsedLen = hasLen ? Number(p.ventLengthFt) : 30;
    const ventLengthFt = Number.isFinite(parsedLen) ? Math.max(0, parsedLen) : 30;

    // Wet vent per Table 912.3 (validate 0 DFU explicitly)
    let wetVentSize = "None (0 DFU)";
    let wetMaxDfu = 0;
    if (wetDfu > 0) {
      const wetMatch = TABLE_912_3.find((row) => row.maxDfu >= wetDfu) || null;
      wetVentSize = wetMatch ? `${wetMatch.size}"` : "> 3\" (Exceeds 12 DFU Table 912.3)";
      wetMaxDfu = wetMatch ? wetMatch.maxDfu : 12;
    }

    // Dry individual/branch vent half-size rule per §906.2 (min 1-1/4", +1 nominal size if > 40 ft)
    const halfDrainIn = Math.max(1.25, drainIn / 2);
    const stdSizes = [1.25, 1.5, 2, 2.5, 3, 4, 5, 6];
    const sizeLabels = {
      1.25: "1-1/4\"",
      1.5: "1-1/2\"",
      2: "2\"",
      2.5: "2-1/2\"",
      3: "3\"",
      4: "4\"",
      5: "5\"",
      6: "6\""
    };
    const baseIdx = Math.max(0, stdSizes.findIndex((s) => s >= halfDrainIn));
    const baseMatchIn = stdSizes[baseIdx] || 6;
    const upsizedOver40Ft = ventLengthFt > 40;
    const finalDryIdx = upsizedOver40Ft ? Math.min(stdSizes.length - 1, baseIdx + 1) : baseIdx;
    const finalDryIn = stdSizes[finalDryIdx] || 6;

    // Stack vent / vent stack per Table 906.1
    let stackVentSize = stackDfu === 0 ? "None (0 DFU)" : "Verify Table 906.1 (exceeds standard row)";
    let maxAllowedLength = null;

    if (stackDfu > 0) {
      const stackRows = TABLE_906_1.filter((r) => r.stack === drainSize && r.maxDfu >= stackDfu);
      const targetRow = stackRows[0] || null;
      if (targetRow) {
        const ventCandidates = Object.keys(targetRow.lengths).sort(
          (a, b) => parsePipeSizeInches(a) - parsePipeSizeInches(b)
        );
        for (const vSize of ventCandidates) {
          if (parsePipeSizeInches(vSize) >= halfDrainIn && targetRow.lengths[vSize] >= ventLengthFt) {
            stackVentSize = `${vSize}"`;
            maxAllowedLength = targetRow.lengths[vSize];
            break;
          }
        }
      }
    }

    return {
      wetVentSize,
      wetMaxDfu,
      baseDryBranchVent: sizeLabels[baseMatchIn] || `${baseMatchIn}"`,
      minDryBranchVent: sizeLabels[finalDryIn] || `${finalDryIn}"`,
      upsizedOver40Ft,
      ventLengthFt,
      stackVentSize,
      maxAllowedLength,
      dryVentNote: upsizedOver40Ft
        ? `IPC/OPC §906.2: ${ventLengthFt} ft > 40 ft developed length — dry branch/individual vent upsized +1 nominal size from ${sizeLabels[baseMatchIn]} to ${sizeLabels[finalDryIn]}.`
        : `IPC/OPC §906.2: Min 1/2 drain diameter (${sizeLabels[baseMatchIn]}) and >= 1-1/4" (<= 40 ft developed length; no upsize required).`,
      ohioFrostNote:
        "Ohio OPC §903.2: In areas with 97.5% winter design temp <= 0°F, vent terminals must be >= 3\" (enlarged >= 1 ft inside thermal envelope) and extend >= 12\" above roof (§903.1.1)."
    };
  }

  function calculatePipeMath(params) {
    const p = params || {};
    const mode = p.mode || "offset45";

    if (mode === "offset45") {
      const offset = Math.max(0, Number(p.offset) || 0);
      const travel = offset * 1.41421356;
      return {
        mode,
        primaryLabel: "45° Travel (Center-to-Center)",
        primaryValue: `${travel.toFixed(2)} in`,
        details: [
          `Run = Offset = ${offset.toFixed(2)} in`,
          `Formula: Travel = Offset × 1.414 = ${travel.toFixed(2)} in`
        ]
      };
    }

    if (mode === "rolling") {
      const roll = Math.max(0, Number(p.roll) || 0);
      const rise = Math.max(0, Number(p.rise) || 0);
      const trueOffset = Math.sqrt(roll * roll + rise * rise);
      const travel45 = trueOffset * 1.41421356;
      return {
        mode,
        primaryLabel: "45° Rolling Travel",
        primaryValue: `${travel45.toFixed(2)} in`,
        details: [
          `True Offset = √(${roll}² + ${rise}²) = ${trueOffset.toFixed(2)} in`,
          `45° Travel = True Offset × 1.414 = ${travel45.toFixed(2)} in`
        ]
      };
    }

    if (mode === "head") {
      const direction = p.direction || "ft-to-psi";
      const val = Math.max(0, Number(p.value) || 0);
      if (direction === "ft-to-psi") {
        const psi = val * 0.433;
        return {
          mode,
          primaryLabel: "Static Pressure",
          primaryValue: `${psi.toFixed(2)} PSI`,
          details: [`${val} ft head × 0.433 psi/ft = ${psi.toFixed(2)} PSI`]
        };
      }
      const feet = val * 2.31;
      return {
        mode,
        primaryLabel: "Static Head Elevation",
        primaryValue: `${feet.toFixed(2)} ft`,
        details: [`${val} PSI × 2.31 ft/psi = ${feet.toFixed(2)} ft`]
      };
    }

    // storm-gpm
    const area = Math.max(0, Number(p.areaSqFt) || 0);
    const rawRain = p.rainfallInHr === undefined || p.rainfallInHr === null || p.rainfallInHr === "" ? NaN : Number(p.rainfallInHr);
    const rain = Math.max(0, Number.isFinite(rawRain) ? rawRain : 3);
    const validSlopes = ["1/16", "1/8", "1/4", "1/2"];
    const slope = validSlopes.includes(p.slope) ? p.slope : "1/4";
    const gpm = 0.0104 * area * rain;

    if (gpm <= 0) {
      return {
        mode: "storm-gpm",
        slope,
        gpm: 0,
        verticalLeader: "None (0 GPM)",
        horizontalDrain: "None (0 GPM)",
        primaryLabel: "Storm Design Flow",
        primaryValue: "0.0 GPM",
        details: [
          `Formula (IPC Eq. 11-1, §1106.2.1): 0.0104 × ${area} sq ft × ${rain} in/hr = 0.0 GPM`,
          "Enter roof area > 0 sq ft and rainfall > 0 in/hr to size storm piping."
        ]
      };
    }

    const vertRow = TABLE_1106_2.find((r) => r.vertical >= gpm);
    const horizRow = TABLE_1106_2.find((r) => r[slope] >= gpm);
    const vertSize = vertRow ? `${vertRow.size}"` : '> 15"';
    const horizSize = horizRow ? `${horizRow.size}"` : '> 15"';

    return {
      mode: "storm-gpm",
      slope,
      gpm: Number(gpm.toFixed(1)),
      verticalLeader: vertSize,
      horizontalDrain: horizSize,
      primaryLabel: "Storm Design Flow",
      primaryValue: `${gpm.toFixed(1)} GPM`,
      details: [
        `Formula (IPC Eq. 11-1, §1106.2.1): 0.0104 × ${area} sq ft × ${rain} in/hr = ${gpm.toFixed(1)} GPM`,
        `Min Vertical Leader (Table 1106.2): ${vertSize}`,
        `Min Horizontal @ ${slope}"/ft (Table 1106.2): ${horizSize}`
      ]
    };
  }

  // Trap Arm Max Length Calculator (IPC/OPC Table 909.1 & §§909.1-909.2)
  function calculateTrapArm(pipeSizeOrOpts, slopeArg) {
    const opts = typeof pipeSizeOrOpts === "object" && pipeSizeOrOpts !== null
      ? pipeSizeOrOpts
      : { pipeSize: pipeSizeOrOpts, slope: slopeArg };
    const pipeSize = opts.pipeSize || "1-1/2";
    const inches = parsePipeSizeInches(pipeSize);
    const defaultSlope = inches >= 3 ? "1/8" : "1/4";
    const slope = opts.slope || defaultSlope;

    const row = TABLE_909_1.find((r) => r.size === pipeSize) || null;
    const notes = [];
    let compliant = true;
    let warning = "";
    let maxFeet = row ? row.maxFeet : null;

    if (inches <= 2.5 && (slope === "1/8" || slope === "1/16")) {
      compliant = false;
      warning = `VIOLATION (Table 704.1 / Table 909.1): ${slope}"/ft slope is ILLEGAL on ${pipeSize}" (<= 2-1/2") horizontal drains; minimum 1/4"/ft slope is required.`;
      notes.push(warning);
    } else if (inches >= 3 && inches < 8 && slope === "1/16") {
      compliant = false;
      warning = `VIOLATION (Table 704.1): 1/16"/ft slope is only permitted for 8" and larger drains.`;
      notes.push(warning);
    } else if (pipeSize === "2-1/2") {
      notes.push('Note: Table 909.1 specifies 1-1/4", 1-1/2", 2", 3", and 4" trap arms; use Table 704.1 1/4"/ft min slope for 2-1/2".');
    }

    if (compliant && slope === "1/2" && inches > 0) {
      const fallLimitFt = Number((inches / 0.5).toFixed(1));
      if (maxFeet === null || fallLimitFt < maxFeet) {
        maxFeet = fallLimitFt;
      }
      notes.push(`§909.2 Fall Limit: Total vertical fall of trap arm cannot exceed one pipe diameter (${inches}" / 0.5 in/ft = ${fallLimitFt} ft max).`);
    } else if (compliant && inches >= 3 && slope === "1/4" && row) {
      const fallLimitFt = Number((inches / 0.25).toFixed(1));
      if (fallLimitFt <= row.maxFeet) {
        maxFeet = fallLimitFt;
      }
      notes.push(`Table 909.1 lists ${row.maxFeet} ft at 1/8"/ft; at 1/4"/ft, §909.2 one-diameter fall limit (${inches}" ÷ 0.25) is ${fallLimitFt} ft.`);
    }

    const wcException = "Exception (§909.1): Self-siphoning fixtures (such as water closets) are exempt from Table 909.1 trap-to-vent distance limits.";
    notes.push(wcException);

    return {
      pipeSize,
      inches,
      slope,
      codeSlope: row ? row.slope : (inches >= 3 ? "1/8 in/ft" : "1/4 in/ft"),
      maxFeet: compliant ? maxFeet : null,
      compliant,
      warning,
      wcException,
      reference: "IPC / OPC §§909.1–909.2 & Table 909.1",
      notes
    };
  }

  // Fuel Gas Sizing Calculator (2021 IFGC Table 402.4(2) Schedule 40 Metallic, <2 psi, 0.5" w.c. drop)
  function calculateGasPipe(lengthOrOpts, demandCfhArg) {
    const opts = typeof lengthOrOpts === "object" && lengthOrOpts !== null
      ? lengthOrOpts
      : { lengthFt: lengthOrOpts, demandCfh: demandCfhArg };

    const rawLen = Number(opts.lengthFt);
    const lengthFt = Number.isFinite(rawLen) ? Math.max(0, rawLen) : 0;
    const rawCfh = opts.demandCfh !== undefined && opts.demandCfh !== null && opts.demandCfh !== ""
      ? Number(opts.demandCfh)
      : (Number(opts.demandBtuHr) || 0) / 1000;
    const demandCfh = Number.isFinite(rawCfh) ? Math.max(0, rawCfh) : 0;

    const sizes = ["1/2", "3/4", "1", "1-1/4", "1-1/2", "2"];
    const csstBondingNote =
      "2021 IFGC §310.2 / §310.3: Non-arc-resistant CSST gas piping must be bonded to the electrical grounding electrode system using a minimum 6 AWG copper wire (clamp on metallic pipe/fitting, never on corrugated tubing; <= 75 ft).";
    const sedimentTrapNote =
      "2021 IFGC §408.4 & §406.4: Install a sediment trap downstream of equipment shutoff (except illuminating appliances, ranges, dryers, grills) and pressure-test >= 3 psig for >= 10 min.";

    if (lengthFt <= 0 || demandCfh <= 0) {
      return {
        lengthFt,
        lookupLengthFt: null,
        demandCfh: Number(demandCfh.toFixed(1)),
        demandBtuHr: Math.round(demandCfh * 1000),
        recommendedSize: "Enter length & CFH > 0",
        maxCapacityCfh: null,
        reference: "2021 IFGC Table 402.4(2)",
        csstBondingNote,
        notes: [csstBondingNote, sedimentTrapNote]
      };
    }

    const row = TABLE_IFGC_402_4_2.find((r) => r.length >= lengthFt) || null;
    let recommendedSize = null;
    let maxCapacityCfh = null;

    if (!row) {
      recommendedSize = "Length > 200 ft (Use full Table 402.4(2) / higher pressure)";
    } else {
      for (const sz of sizes) {
        if (row[sz] >= demandCfh) {
          recommendedSize = `${sz}"`;
          maxCapacityCfh = row[sz];
          break;
        }
      }
      if (!recommendedSize) {
        recommendedSize = "> 2\" (Use larger Sch 40 size)";
      }
    }

    return {
      lengthFt,
      lookupLengthFt: row ? row.length : null,
      demandCfh: Number(demandCfh.toFixed(1)),
      demandBtuHr: Math.round(demandCfh * 1000),
      recommendedSize,
      maxCapacityCfh,
      reference: "2021 IFGC Table 402.4(2) (Sch 40 Nat. Gas, <2 psi, 0.5\" w.c. drop, 0.60 SG)",
      csstBondingNote,
      notes: [
        row
          ? `Lookup row: ${row.length} ft longest-length column -> ${recommendedSize} handles up to ${maxCapacityCfh ?? "exceeds 2\" table"} CFH.`
          : "Developed length exceeds 200 ft standard short-table range.",
        csstBondingNote,
        sedimentTrapNote
      ]
    };
  }

  // OSHA 29 CFR 1926 Subpart P Trenching + OPC Table 403.1 Occupancy Fixture Estimator
  function calculateTrenchAndFixtures(params) {
    const p = params || {};

    // --- Part A: OSHA 29 CFR 1926 Subpart P Trenching ---
    const depthFt = Math.max(0, Number(p.depthFt !== undefined ? p.depthFt : p.trenchDepthFt) || 0);
    const bottomWidthFt = Math.max(1, Number(p.bottomWidthFt) || 3);
    const soilType = String(p.soilType || "B").toUpperCase();
    const soilSpecs = {
      ROCK: { ratio: 0, label: "Stable Rock (Vertical 90°)", angle: "90°" },
      A: { ratio: 0.75, label: "Type A (3/4:1)", angle: "53°" },
      B: { ratio: 1.0, label: "Type B (1:1)", angle: "45°" },
      C: { ratio: 1.5, label: "Type C (1-1/2:1)", angle: "34°" }
    };
    const soil = soilSpecs[soilType] || soilSpecs.B;
    const setbackPerSideFt = depthFt * soil.ratio;
    const topWidthFt = bottomWidthFt + 2 * setbackPerSideFt;
    const caveInProtectionRequired = depthFt >= 5 && soilType !== "ROCK";
    const egressLadderRequired = depthFt >= 4;
    const atmosphereTestRequired = depthFt > 4;

    const trenchNotes = [
      caveInProtectionRequired
        ? `OSHA §1926.652(a)(1): Depth >= 5 ft requires cave-in protection (sloping at ${soil.label}, shoring, or trench box).`
        : soilType === "ROCK"
        ? "Stable rock is exempt from cave-in sloping/shoring; monitor fissures daily."
        : "Depth < 5 ft: protective system required only if competent person identifies cave-in potential.",
      egressLadderRequired
        ? "OSHA §1926.651(c)(2): Depth >= 4 ft requires ladder/stairway/ramp within 25 ft of lateral travel."
        : "Depth < 4 ft: 25-ft egress ladder trigger not yet reached.",
      "OSHA §1926.651(j)(2): Keep spoil piles, pipe & tools >= 2 ft back from trench edge.",
      depthFt > 20
        ? "OSHA Subpart P Table B-1 applies up to 20 ft; excavations > 20 ft deep require Registered Professional Engineer design."
        : "OSHA §1926.651(k)(1): Competent person inspection required daily & after every rainstorm."
    ];
    if (atmosphereTestRequired) {
      trenchNotes.push("OSHA §1926.651(g)(1)(i): Test atmosphere (> 4 ft deep) before entry where O2 deficiency/gas hazard may exist.");
    }

    const trench = {
      depthFt,
      bottomWidthFt,
      soilType,
      slopeSpec: soil.label,
      slopeRatio: soil.ratio,
      slopeAngle: soil.angle,
      topWidthFt: Number(topWidthFt.toFixed(2)),
      caveInProtectionRequired,
      egressLadderRequired,
      maxLadderTravelFt: 25,
      spoilSetbackFt: 2,
      notes: trenchNotes
    };

    // --- Part B: OPC Table 403.1 Minimum Plumbing Fixtures Estimator ---
    const occupancy = p.occupancy || "B";
    const occupants = Math.max(0, Math.round(Number(p.occupants) || 0));
    const units = Math.max(1, Math.round(Number(p.units) || Math.ceil(occupants / 2) || 1));
    const buildingSqFt = Math.max(0, Number(p.buildingSqFt) || 0);
    const half = occupants / 2;

    let maleWc = 0;
    let femaleWc = 0;
    let maleLav = 0;
    let femaleLav = 0;
    let drinkingFountains = 0;
    let serviceSinks = 0;
    let tubsShowers = 0;
    let kitchenSinks = 0;
    let urinalSubPct = 50;
    const fixtureNotes = [];

    if (occupancy === "R-2") {
      maleWc = units;
      femaleWc = 0;
      maleLav = units;
      femaleLav = 0;
      tubsShowers = units;
      kitchenSinks = units;
      serviceSinks = 0;
      fixtureNotes.push(`Group R-2 (${units} dwelling units): 1 WC, 1 Lavatory, 1 Bathtub/Shower, and 1 Kitchen Sink per dwelling unit.`);
    } else if (occupants > 0) {
      if (occupancy === "B") {
        const calcB_Wc = (n) => (n <= 50 ? Math.ceil(n / 25) : 2 + Math.ceil((n - 50) / 50));
        const calcB_Lav = (n) => (n <= 80 ? Math.ceil(n / 40) : 2 + Math.ceil((n - 80) / 80));
        maleWc = calcB_Wc(half);
        femaleWc = calcB_Wc(half);
        maleLav = calcB_Lav(half);
        femaleLav = calcB_Lav(half);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 100);
        serviceSinks = occupants <= 15 ? 0 : 1;
      } else if (occupancy === "M") {
        const calcM = (n) => (n <= 500 ? Math.ceil(n / 500) : 1 + Math.ceil((n - 500) / 750));
        maleWc = calcM(half);
        femaleWc = calcM(half);
        maleLav = calcM(half);
        femaleLav = calcM(half);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 1000);
        serviceSinks = occupants <= 15 ? 0 : 1;
      } else if (occupancy === "A-2-restaurant") {
        maleWc = Math.ceil(half / 75);
        femaleWc = Math.ceil(half / 75);
        maleLav = Math.ceil(half / 200);
        femaleLav = Math.ceil(half / 200);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 500);
        serviceSinks = 1;
        fixtureNotes.push("§410.4: Drinking fountains not required in restaurants where free water is served in containers.");
      } else if (occupancy === "A-2-bar") {
        maleWc = Math.ceil(half / 40);
        femaleWc = Math.ceil(half / 40);
        maleLav = Math.ceil(half / 75);
        femaleLav = Math.ceil(half / 75);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 500);
        serviceSinks = 1;
      } else if (occupancy === "E") {
        maleWc = Math.ceil(half / 50);
        femaleWc = Math.ceil(half / 50);
        maleLav = Math.ceil(half / 50);
        femaleLav = Math.ceil(half / 50);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 100);
        serviceSinks = 1;
        urinalSubPct = 67;
        fixtureNotes.push("Ohio OAC 4101:3-4-01 §403.2 Ex. 6 (Oct 2025): Group E & higher ed CANNOT substitute mixed-sex single-user rooms for separate sex-designated restrooms.");
      } else if (occupancy === "F") {
        const calcF = (n) => (n <= 400 ? Math.ceil(n / 100) : 4 + Math.ceil((n - 400) / 400));
        maleWc = calcF(half);
        femaleWc = calcF(half);
        maleLav = calcF(half);
        femaleLav = calcF(half);
        drinkingFountains = occupants <= 15 ? 0 : Math.ceil(occupants / 400);
        serviceSinks = 1;
      }

      if (occupants <= 15) {
        fixtureNotes.push("IPC/OPC §410.2 & Table 403.1 fn. e: <= 15 occupants exempts drinking fountains (and service sinks in Group B/M).");
      }
      if (buildingSqFt > 0 && buildingSqFt < 100) {
        fixtureNotes.push("Ohio OAC 4101:3-4-01 §403.1: Buildings < 100 sq ft need NO internal plumbing if accessible toilets exist within 500 ft.");
      }
      fixtureNotes.push(`Split 50/50 (${Math.ceil(half)} M / ${Math.floor(half)} F per §403.1.1; rounded up); urinals may substitute up to ${urinalSubPct}% of male WCs (§424.2).`);
    }

    const fixtures = {
      occupancy,
      occupants,
      buildingSqFt,
      maleWc,
      femaleWc,
      totalWc: maleWc + femaleWc,
      maleLav,
      femaleLav,
      totalLav: maleLav + femaleLav,
      drinkingFountains,
      serviceSinks,
      tubsShowers,
      kitchenSinks,
      urinalSubstitutionMaxPct: urinalSubPct,
      smallBuildingExempt: buildingSqFt > 0 && buildingSqFt < 100,
      reference: "2024 OPC / 2021 IPC Table 403.1 & OAC 4101:3-4-01",
      notes: fixtureNotes
    };

    return { trench, fixtures };
  }

  // Structured Quick Reference Tables (cleanly split 912.3 Wet Vent & 909.1 Trap Arm, plus 906.1, 1106.2 w/ 1/16"+12"/15", IFGC 402.4(2), ORC 1311)
  const QUICK_TABLES = {
    dfu: {
      id: "dfu",
      title: "Fixture DFU & Minimum Trap Sizes",
      reference: "2024 OPC / 2021 IPC Table 709.1",
      columns: ["Fixture", "DFU", "Min Trap"],
      rows: DFU_FIXTURES.map((f) => [f.label, String(f.dfu), f.minTrap])
    },
    drain: {
      id: "drain",
      title: "Building Drains & Sewers (Max DFU)",
      reference: "2024 OPC / 2021 IPC Table 710.1(1)",
      columns: ["Size", "1/16\"", "1/8\"", "1/4\"", "1/2\""],
      rows: TABLE_710_1_1.map((r) => [`${r.size}"`, r["1/16"] ?? "—", r["1/8"] ?? "—", r["1/4"] ?? "—", r["1/2"] ?? "—"]),
      notes: ["Footnote a: Minimum 3-inch building drain/sewer serving any water closet."]
    },
    branch: {
      id: "branch",
      title: "Horizontal Fixture Branches & Stacks (Max DFU)",
      reference: "2024 OPC / 2021 IPC Table 710.1(2)",
      columns: ["Size", "Horiz Branch", "1 Interval", "Stack <=3", "Stack >3"],
      rows: TABLE_710_1_2.map((r) => [`${r.size}"`, r.branch, r.oneInterval, r.stack3OrLess, r.stackOver3])
    },
    wetVent: {
      id: "wetVent",
      title: "Horizontal Wet Vent Sizing",
      reference: "2024 OPC / 2021 IPC Table 912.3",
      columns: ["Wet Vent Pipe Size", "Max Fixture Units (DFU)"],
      rows: TABLE_912_3.map((r) => [`${r.size}"`, `${r.maxDfu} DFU`]),
      notes: ["Restricted to fixtures within 1 or 2 bathroom groups on same floor (§912.1). Dry vent cannot anchor on an emergency floor drain (§912.2.1)."]
    },
    trapArm: {
      id: "trapArm",
      title: "Max Distance of Fixture Trap from Vent",
      reference: "2024 OPC / 2021 IPC Table 909.1",
      columns: ["Trap Arm Size", "Slope", "Max Distance (Weir to Vent)"],
      rows: TABLE_909_1.map((r) => [`${r.size}"`, r.slope, `${r.maxFeet} ft`]),
      notes: ["Self-siphoning fixtures (water closets) are exempt from Table 909.1 distance limits (§909.1)."]
    },
    stackVent: {
      id: "stackVent",
      title: "Size & Developed Length of Stack Vents & Vent Stacks",
      reference: "2024 OPC / 2021 IPC Table 906.1",
      columns: ["Stack", "Max DFU", "1-1/4\"", "1-1/2\"", "2\"", "2-1/2\"", "3\"", "4\"", "5\"", "6\""],
      rows: TABLE_906_1.map((r) => [
        `${r.stack}"`,
        r.maxDfu,
        r.lengths["1-1/4"] ?? "—",
        r.lengths["1-1/2"] ?? "—",
        r.lengths["2"] ?? "—",
        r.lengths["2-1/2"] ?? "—",
        r.lengths["3"] ?? "—",
        r.lengths["4"] ?? "—",
        r.lengths["5"] ?? "—",
        r.lengths["6"] ?? "—"
      ]),
      notes: ["Values are max developed length in feet. Vent shall not be < 1/2 drain diameter or < 1-1/4\" (§906.1–.2)."]
    },
    storm: {
      id: "storm",
      title: "Storm Drain Pipe Sizing (Max GPM)",
      reference: "2024 OPC / 2021 IPC Table 1106.2",
      columns: ["Size", "Vertical", "1/16\"", "1/8\"", "1/4\"", "1/2\""],
      rows: TABLE_1106_2.map((r) => [`${r.size}"`, r.vertical, r["1/16"], r["1/8"], r["1/4"], r["1/2"]]),
      notes: ["Eq. 11-1 (§1106.2.1): GPM = 0.0104 × R (in/hr) × A (sq ft). Add 50% of largest adjacent vertical wall area (§1106.4)."]
    },
    gas: {
      id: "gas",
      title: "Natural Gas Sch 40 Metallic Pipe (<2 psi, 0.5\" w.c. Drop, CFH)",
      reference: "2021 IFGC Table 402.4(2)",
      columns: ["Length", "1/2\"", "3/4\"", "1\"", "1-1/4\"", "1-1/2\"", "2\""],
      rows: TABLE_IFGC_402_4_2.map((r) => [`${r.length} ft`, r["1/2"], r["3/4"], r["1"], r["1-1/4"], r["1-1/2"], r["2"]]),
      notes: ["1,000 BTU/hr ≈ 1 CFH natural gas (0.60 SG). CSST requires >= 6 AWG bonding jumper (§310.2)."]
    },
    lienTimeline: {
      id: "lienTimeline",
      title: "Ohio Mechanics' Lien Statutory Deadlines",
      reference: "Ohio Revised Code Chapter 1311",
      columns: ["Filing / Notice", "Statute", "Deadline", "Scope"],
      rows: ORC_1311_TIMELINE.map((r) => [r.milestone, r.statute, r.deadline, r.appliesTo])
    }
  };

  // OCILB Exam-Day Playbook & PSI Open-Book Tabbing Map
  const EXAM_PLAYBOOK = {
    ocilbQualifications: [
      { label: "Statutory Authority", detail: "Ohio Construction Industry Licensing Board (OCILB) — ORC Chapter 4740 & OAC 4101:16" },
      { label: "Age & Eligibility", detail: "At least 18/21 years old (ORC §4740.06: 18+ statutory minimum, US citizen or authorized work status, no disqualifying offense)" },
      { label: "Field Experience", detail: "5 years verified tradesperson experience in plumbing immediately prior to application (or 3 years with registered engineer/related degree)" },
      { label: "Liability Insurance", detail: "Minimum $500,000 contractor general liability insurance certificate required before license issuance & at every renewal" },
      { label: "Continuing Education", detail: "10 hours/year (30 hours per 3-year cycle) standard; reduced to 8 hours/year (24 hours triennial) under Compliant Contractor Program (OAC 4101:16-1-08)" },
      { label: "Passing Score", detail: "70% minimum on BOTH the OCILB Plumbing Trade Exam AND the Business & Law Exam (administered via PSI)" }
    ],
    examStructure: [
      { exam: "OCILB Plumbing Trade", questions: "100 scored questions (+ pretest)", time: "240 minutes (4 hours · 2.4 min/Q)", passing: "70% (70/100)", format: "Open-book PSI CBT" },
      { exam: "Ohio Business & Law", questions: "50 scored questions (+ pretest)", time: "120 minutes (2 hours · 2.4 min/Q)", passing: "70% (35/50)", format: "Open-book PSI CBT" }
    ],
    psiOpenBookRules: [
      "Permitted tabs: Permanently attached, printed/typed index tabs (no sticky notes or loose unattached page markers).",
      "Highlighting & writing: Highlighting and brief handwritten notes directly in bound codebooks are typically permitted; loose papers, scratch pads, and programmable calculators are prohibited.",
      "Approved references: 2024 Ohio Plumbing Code (OAC 4101:3 / 2021 IPC w/ Ohio BBS inserts), 2021 IFGC, OSHA 29 CFR 1926, and NASCLA Ohio Contractor's Guide (4th Ed.).",
      "Verify Ohio Amendments: ALWAYS check whether a question cites '2024 OPC / Ohio' (e.g., 12\" roof vent, no joint in foundation wall, sump DFU exclusion, 5 psi plastic air test)."
    ],
    tabbingMap: [
      { color: "Orange (Ohio)", book: "2024 OPC Ch 1 & 3", sections: "OAC 4101:3-1-01 (§101.3 OBC redirect); §305.3/.4 foundation & frost; Table 308.5 hangers; §312.2.2 air test" },
      { color: "Blue (Fixtures/Water)", book: "2024 OPC Ch 4, 5 & 6", sections: "Table 403.1 & Ohio <100 sq ft / §403.2 Ex. 6; §501.1 Ohio Boiler (>200k/210°F/120g); §603.2 5-ft separation; Table 608.1 backflow" },
      { color: "Green (DWV/Vents)", book: "2024 OPC Ch 7 & 9", sections: "Table 704.1 slopes; Table 706.3 fittings; §708 cleanouts; Tables 709.1 & 710.1; §903.1.1 12\" roof; Tables 906.1, 909.1, 912.3" },
      { color: "Teal (Indirect/Storm)", book: "2024 OPC Ch 8, 10, 11, 12", sections: "§802 air gap/wells; §1002.1/.4.1 Ohio traps; §1106.2.1 GPM & Table 1106.2; §1108 scuppers; §1202.1 Med Gas" },
      { color: "Yellow (Gas)", book: "2021 IFGC", sections: "§310 CSST 6 AWG bonding; Table 402.4(2)/(28) pipe sizing; §406.4 pressure test; §408.4 sediment trap; §503 flue venting" },
      { color: "Red (Safety/Law)", book: "OSHA 1926 & NASCLA Ohio", sections: "1926 Subpart P trenching (5'/4'/25'/2'), 1926.501/451 fall; ORC 4740 OCILB; ORC 1311 Liens (21/60/75/30/6yr); Ohio Tax & BWC" }
    ],
    examDayChecklist: [
      "Arrive 30 minutes early at PSI with two valid IDs (one government photo ID matching registration name).",
      "Do a 3-pass run: (1) Answer immediate recall & quick math in <60 sec; (2) Flag codebook table lookups & multi-step DFU/gas problems; (3) Final pass on tough questions—never leave blanks.",
      "Watch Ohio vs. Model IPC traps: 12\" vs 6\" vent terminal (§903.1.1), 5 psi plastic air test (§312.2.2), sump DFU exclusion (§709.3), and 1–3 family garage drain exemption (§1002.4.1)."
    ]
  };

  // Math Constants & Plumbing Code Formula Glossary
  const FORMULA_GLOSSARY = {
    mathConstants: [
      { name: "45° Offset Travel", formula: "Travel = Offset × 1.414", note: "Also: Offset = Travel × 0.707; 22.5° multiplier = 2.613; 60° multiplier = 1.155." },
      { name: "45° Rolling Offset", formula: "True Offset = √(Roll² + Rise²); Travel = True Offset × 1.414", note: "Combine horizontal roll and vertical rise via Pythagorean theorem first." },
      { name: "Static Head & Pressure", formula: "PSI = Head (ft) × 0.433 | Head (ft) = PSI × 2.31", note: "1 ft water column = 0.433 psi; 1 psi = 2.31 ft (27.7 in. w.c.)." },
      { name: "Storm Roof Flow (Eq. 11-1)", formula: "GPM = 0.0104 × R (in/hr) × A (sq ft)", note: "Ohio design rainfall R ≈ 2.6–2.9 in/hr (use 3 in/hr when stated); add +50% largest adjacent wall (§1106.4)." },
      { name: "Pipe Cross-Sectional Area", formula: "Area = 0.7854 × D² (or π × r²)", note: "Capacity scales with D² (one 4\" pipe = four 2\" pipes in area)." },
      { name: "Water Weight & Volume", formula: "1 cu ft = 7.48 gal | 1 gal = 8.33 lb | 1 cu ft = 62.4 lb", note: "Cylinder volume (gal) = 0.7854 × D(ft)² × L(ft) × 7.48." },
      { name: "Scupper Width & Fall", formula: "Scupper Width >= π × Drain Dia. | Fall = Run (ft) × Pitch (in/ft)", note: "§1108.3 scupper min height = 4\"; §704.1 drain slopes = 1/4\", 1/8\" (3\"–6\"), 1/16\" (8\"+)." },
      { name: "Natural Gas CFH & Markup", formula: "CFH = BTU/hr ÷ 1,000 | Sell = Cost × (1 + Markup) | Margin = Cost ÷ (1 − Margin%)", note: "Do not confuse 25% markup (×1.25) with 25% gross margin (÷0.75 = ×1.333)." }
    ],
    codeGlossary: [
      { term: "Branch Interval", code: "IPC Ch 2", definition: "A vertical length of soil/waste stack, generally one story high (not less than 8 ft), within which horizontal branches connect." },
      { term: "Developed Length", code: "IPC Ch 2", definition: "Length of a pipeline measured along the centerline of the pipe and fittings." },
      { term: "Flood Level Rim", code: "IPC Ch 2", definition: "Edge of the receptacle from which water overflows; dry vents must rise >= 6\" above rim before horizontal turn (§905.4)." },
      { term: "Trap Seal & Trap Weir", code: "IPC §1002.4", definition: "Vertical column of water retained between trap dip and crown weir (2\" min, 4\" max). Trap arm length is measured from weir to inner edge of vent (§909.2)." },
      { term: "Air Gap vs. Air Break", code: "IPC Ch 2 / §802", definition: "Air Gap: unobstructed vertical space >= 2× effective opening above flood rim (food/ice/potable). Air Break: indirect pipe enters waste receptor below flood rim." },
      { term: "Wet Vent vs. Circuit Vent", code: "IPC §§912 & 914", definition: "Wet Vent carries bathroom-group waste while venting other bathroom fixtures (Table 912.3). Circuit Vent vents 2–8 battery fixtures between #1 and #2." },
      { term: "Stack Vent vs. Vent Stack", code: "IPC Ch 2 / §906", definition: "Stack Vent is the dry extension of a soil/waste stack above the highest drain connection. Vent Stack is a dedicated vertical vent pipe installed parallel to a stack." },
      { term: "Building Drain vs. Building Sewer", code: "IPC Ch 2", definition: "Building Drain extends inside the building to 30\" outside the foundation wall (Ohio/IPC); Building Sewer runs from 30\" outside wall to public sewer/disposal." },
      { term: "Protective System & Spoil Setback", code: "OSHA 1926 Subpart P", definition: "Sloping/shoring/trench box required at >= 5 ft depth; egress ladder within 25 ft at >= 4 ft depth; spoil setback >= 2 ft from trench edge." },
      { term: "OHIO811 / Underground Utilities", code: "ORC 3781.25–.32", definition: "Excavators must notify OHIO811 at least 48 hours (2 working days, max 10 working days) before digging; hand-dig within tolerance zone." }
    ]
  };

  const api = {
    DFU_FIXTURES,
    TABLE_710_1_1,
    TABLE_710_1_2,
    TABLE_912_3,
    TABLE_909_1,
    TABLE_906_1,
    TABLE_1106_2,
    TABLE_IFGC_402_4_2,
    ORC_1311_TIMELINE,
    OHIO_AMENDMENT_CHEATSHEET,
    CODE_SECTION_INDEX,
    QUICK_TABLES,
    EXAM_PLAYBOOK,
    FORMULA_GLOSSARY,
    calculateDfuAndPipeSize,
    calculateSlopeAndFall,
    calculateVentSizing,
    calculatePipeMath,
    calculateTrapArm,
    calculateGasPipe,
    calculateTrenchAndFixtures
  };

  global.PlumbingCalculators = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
