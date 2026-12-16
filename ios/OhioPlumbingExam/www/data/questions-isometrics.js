// Ohio Contractor Plumbing Exam Simulator — Visual Isometric & Sizing Math Bank (IDs 171-225)
// 55 Brand-New Visual Isometric Questions aligned with 2024 Ohio Plumbing Code (OAC 4101:3) & 2021/2024 IPC
// Every question includes a `diagram` spec rendered by `src/js/svg-isometrics.js`

(function () {
  const _root = typeof window !== "undefined" ? window : globalThis;
  _root.QUESTION_BANKS = _root.QUESTION_BANKS || {};

  const isometrics = [
    // ============================================================
    // GROUP A: DFU & DRAIN / BRANCH / STACK SIZING (IDs 171-182)
    // ============================================================
    {
      id: 171,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal Branch DFU & Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Tables 709.1 and 710.1(2) are adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "core",
      tags: ["isometric", "dfu", "horizontal-branch", "table-709.1", "table-710.1(2)"],
      question: "The isometric shows a residential horizontal fixture branch serving 1 domestic kitchen sink with dishwasher and food waste disposer (2 DFU total), 1 laundry tray (2 DFU), and 1 floor drain (2 DFU). What is the minimum nominal size for this horizontal branch?",
      options: [
        "2 inches",
        "1-1/2 inches",
        "2-1/2 inches",
        "3 inches"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Table 709.1, a domestic kitchen sink with disposer and/or dishwasher counts as 2 DFU total (not extra), a laundry tray is 2 DFU, and a floor drain is 2 DFU, totaling 6 DFU. Under Table 710.1(2), a 1-1/2 inch horizontal branch handles 3 DFU max while a 2-inch horizontal branch handles up to 6 DFU.",
      reference: "IPC / OPC Tables 709.1 & 710.1(2)",
      diagram: {
        template: "horizontal-branch",
        title: "Kitchen, Laundry & Floor Drain Horizontal Branch",
        subtitle: "2024 OPC / 2021 IPC Tables 709.1 & 710.1(2)",
        params: {
          slope: "1/4 in/ft",
          targetLabel: "Min Horizontal Branch Size: ?",
          solvedLabel: "6 DFU Total -> 2 in. Min (Max 6 DFU)",
          fixtures: [
            { type: "sink", label: "Kitchen Sink + DW/Disp", count: 1, dfu: 2 },
            { type: "sink", label: "Laundry Tray", count: 1, dfu: 2 },
            { type: "fd", label: "Floor Drain", count: 1, dfu: 2 }
          ]
        },
        solutionLabels: ["2 + 2 + 2 = 6 DFU -> 2 in. Branch Min"]
      }
    },
    {
      id: 172,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal Branch Overload Verification",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "horizontal-branch", "violation", "table-710.1(2)"],
      question: "The isometric depicts a 2-inch horizontal fixture branch serving 2 bathtubs (2 DFU each), 2 standard showers (2 DFU each, <= 5.7 GPM), and 1 lavatory (1 DFU). Is the 2-inch branch size compliant?",
      options: [
        "No — 9 DFU exceeds 6 DFU max; requires 2-1/2 inches",
        "No — bathtubs always require a 3-inch horizontal branch",
        "Yes — 2-inch horizontal branches carry up to 21 DFU",
        "Yes — 2-inch horizontal branches carry up to 10 DFU"
      ],
      correct: 0,
      explanation: "Total DFU = 2(2) + 2(2) + 1 = 9 DFU. Per IPC / OPC Table 710.1(2), a 2-inch horizontal fixture branch is limited to 6 DFU max (21 DFU applies only to 2-in. building drains/sewers under Table 710.1(1)). Nine DFU requires at least a 2-1/2 inch horizontal fixture branch (12 DFU max).",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "horizontal-branch",
        title: "2-Inch Horizontal Branch Capacity Check",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          slope: "1/4 in/ft",
          violation: true,
          targetLabel: "2 in. Branch Loaded at 9 DFU: Compliant?",
          solvedLabel: "VIOLATION: 9 DFU > 6 DFU Max (Needs 2-1/2 in.)",
          fixtures: [
            { type: "tub", label: "Bathtub", count: 2, dfu: 4 },
            { type: "shower", label: "Shower (<=5.7 GPM)", count: 2, dfu: 4 },
            { type: "lav", label: "Lavatory", count: 1, dfu: 1 }
          ]
        },
        solutionLabels: ["9 DFU > 6 DFU (2 in. Branch Limit) -> Upsize to 2-1/2 in."]
      }
    },
    {
      id: 173,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Minimum Building Drain Size with Water Closet",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(1) Footnote a is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "building-drain", "water-closet", "table-710.1(1)"],
      question: "The isometric shows a tiny outbuilding with only 1 private water closet (3 DFU) and 1 lavatory (1 DFU) totaling 4 DFU on a building drain sloped at 1/4 inch per foot. What is the minimum permitted size for this building drain?",
      options: [
        "1-1/2 inches",
        "2 inches",
        "2-1/2 inches",
        "3 inches"
      ],
      correct: 3,
      explanation: "Even though 4 DFU is numerically below the 21 DFU capacity of a 2-inch pipe in IPC / OPC Table 710.1(1), Footnote a mandates that any building drain or building sewer serving a water closet shall be not less than 3 inches in diameter.",
      reference: "IPC / OPC Table 710.1(1) (Footnote a)",
      diagram: {
        template: "building-drain",
        title: "Minimum Building Drain Serving a Water Closet",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1) Footnote a",
        params: {
          loadLabel: "1 Private WC (3) + 1 Lav (1) = 4 DFU",
          slope: "1/4 in/ft",
          targetLabel: "Min Building Drain Size: ?",
          solvedLabel: "3 in. Min (Footnote a: Any WC Drain >= 3 in.)"
        },
        solutionLabels: ["Water Closet on Building Drain -> 3 in. Minimum"]
      }
    },
    {
      id: 174,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "3-Inch Building Drain Slope Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(1) slope capacities are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "building-drain", "slope", "table-710.1(1)"],
      question: "In the isometric, a 3-inch building drain carries 40 DFU at a 1/8-inch per foot slope. Which design adjustment brings this building drain into compliance with IPC Table 710.1(1)?",
      options: [
        "Increase the slope to 1/4 inch per foot (42 DFU max) or upsize the pipe to 4 inches",
        "Decrease the slope to 1/16 inch per foot to slow velocity",
        "Replace the cleanout with a 4-inch cleanout",
        "No adjustment is needed — 3 inches at 1/8 in/ft holds 42 DFU"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Table 710.1(1), a 3-inch building drain is limited to 36 DFU at 1/8-inch per foot slope, 42 DFU at 1/4-inch per foot slope, and 50 DFU at 1/2-inch per foot slope. At 40 DFU, 1/8 in/ft is overloaded; increasing the slope to 1/4 in/ft (42 DFU max) or upsizing to 4 inches (180 DFU max at 1/8 in/ft) solves the violation.",
      reference: "IPC / OPC Table 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "3-Inch Building Drain at 1/8 in/ft Slope (40 DFU)",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "3-in. Pipe Carrying 40 DFU",
          slope: "1/8 in/ft (36 DFU max)",
          targetLabel: "Compliance & Fix: ?",
          solvedLabel: "40 > 36 DFU: Pitch to 1/4 in/ft (42 max) or Upsize to 4 in."
        },
        solutionLabels: ["3 in. @ 1/8 = 36 DFU Max; @ 1/4 = 42 DFU Max"]
      }
    },
    {
      id: 175,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "6-Inch Building Drain Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(1) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "building-drain", "6-inch", "table-710.1(1)"],
      question: "The isometric shows a 6-inch building drain installed at a 1/8-inch per foot slope. Per IPC Table 710.1(1), what is the maximum DFU load permitted on this drain?",
      options: [
        "700 DFU",
        "840 DFU",
        "480 DFU",
        "620 DFU"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Table 710.1(1), a 6-inch building drain or sewer accommodates up to 700 DFU at 1/8-inch per foot slope (840 DFU at 1/4 in/ft and 1,000 DFU at 1/2 in/ft).",
      reference: "IPC / OPC Table 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "6-Inch Building Drain at 1/8 in/ft Slope",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "6-in. Building Drain",
          slope: "1/8 in/ft",
          targetLabel: "Max Capacity: ? DFU",
          solvedLabel: "700 DFU Max (840 @ 1/4 in/ft)"
        },
        solutionLabels: ["6 in. @ 1/8 in/ft = 700 DFU Max"]
      }
    },
    {
      id: 176,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "8-Inch Building Sewer at 1/16 in/ft",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "Table 710.1(1) sets DFU limits; OAC 4101:3-7-01 §701.2 coordinates exterior sewer jurisdiction with local sewer purveyors.",
      difficulty: "advanced",
      tags: ["isometric", "building-sewer", "8-inch", "table-710.1(1)"],
      question: "The isometric shows an 8-inch building sewer sloped at the minimum permitted grade of 1/16 inch per foot. What is its maximum DFU capacity under IPC Table 710.1(1)?",
      options: [
        "840 DFU",
        "1,000 DFU",
        "1,400 DFU",
        "1,600 DFU"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Table 704.1, 8-inch and larger pipes may slope at 1/16 inch per foot. Under Table 710.1(1), an 8-inch building drain or sewer handles up to 1,400 DFU at 1/16 in/ft slope (1,600 DFU at 1/8 in/ft, 1,920 DFU at 1/4 in/ft, and 2,300 DFU at 1/2 in/ft).",
      reference: "IPC / OPC Tables 704.1 & 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "8-Inch Building Sewer at 1/16 in/ft Slope",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "8-in. Building Sewer",
          slope: "1/16 in/ft",
          targetLabel: "Max Capacity: ? DFU",
          solvedLabel: "1,400 DFU Max (1,600 @ 1/8 in/ft)"
        },
        solutionLabels: ["8 in. @ 1/16 in/ft = 1,400 DFU Max"]
      }
    },
    {
      id: 177,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "4-Inch Horizontal Fixture Branch Limit",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "horizontal-branch", "4-inch", "table-710.1(2)"],
      question: "The isometric highlights an upper-floor 4-inch horizontal fixture branch feeding into a vertical soil stack. Per IPC Table 710.1(2), what is the maximum total DFU permitted on this 4-inch horizontal fixture branch?",
      options: [
        "90 DFU",
        "160 DFU",
        "180 DFU",
        "240 DFU"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 710.1(2), a 4-inch horizontal fixture branch is capped at 160 DFU (the shown bathroom/restroom fixtures total 52 DFU, well within capacity). Do not confuse 160 DFU with 90 DFU per single branch interval on a 4-in. stack, 180 DFU for a 4-in. building drain at 1/8 in/ft, or 240 DFU for a 4-in. stack <= 3 branch intervals.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "horizontal-branch",
        title: "Upper-Floor 4-Inch Horizontal Fixture Branch",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          slope: "1/8 in/ft",
          targetLabel: "Max 4-in. Branch Capacity: ?",
          solvedLabel: "160 DFU Max (Shown Load = 52 DFU OK)",
          fixtures: [
            { type: "wc", label: "WC Battery A", count: 8, note: "Public", dfu: 32 },
            { type: "urinal", label: "Urinals", count: 6, dfu: 12 },
            { type: "lav", label: "Lavatories", count: 8, dfu: 8 }
          ]
        },
        solutionLabels: ["4-in. Horizontal Branch Limit = 160 DFU"]
      }
    },
    {
      id: 178,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "3-Inch Stack Single Branch Interval Cap",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) branch interval limits are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "stack", "branch-interval", "table-710.1(2)"],
      question: "The isometric shows a 3-inch soil stack with 4 branch intervals (48 DFU total across the building). On Floor 2 alone, 24 DFU discharges into one branch interval. Is Floor 2 compliant with IPC Table 710.1(2)?",
      options: [
        "Yes — total stack load of 48 DFU is below the 72 DFU stack limit",
        "Yes — a single branch interval on a 3-inch stack may carry up to 48 DFU",
        "No — 3-inch stacks cannot have more than 3 branch intervals",
        "No — discharge into any single branch interval of a 3-inch stack is capped at 20 DFU"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Table 710.1(2), although a 3-inch stack with more than 3 branch intervals permits 72 DFU total, the total discharge into ANY ONE branch interval of a 3-inch stack shall not exceed 20 DFU. Therefore, 24 DFU on Floor 2 violates the single-branch-interval limit.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "stack-intervals",
        title: "3-Inch Stack Single Branch Interval Check",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          intervals: 4,
          violation: true,
          stackLabel: "3-in. Soil Stack (48 DFU Total)",
          existingLoad: "Floor 2 = 24 DFU",
          targetLabel: "Max Single Interval DFU: ?",
          solvedLabel: "VIOLATION: 24 DFU > 20 DFU / Interval Max",
          floorLabels: ["Fl 1 (8 DFU)", "Fl 2 (24 DFU)", "Fl 3 (8 DFU)", "Fl 4 (8 DFU)"]
        },
        solutionLabels: ["3-in. Stack Single Branch Interval Max = 20 DFU"]
      }
    },
    {
      id: 179,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "4-Inch Stack Single Branch Interval Cap",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "stack", "branch-interval", "table-710.1(2)"],
      question: "The isometric shows a 4-inch vertical soil stack spanning 6 branch intervals. What is the maximum DFU permitted to discharge into any single branch interval of this 4-inch stack?",
      options: [
        "48 DFU",
        "90 DFU",
        "160 DFU",
        "240 DFU"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 710.1(2), the maximum total discharge permitted into one branch interval of a 4-inch vertical stack is 90 DFU (while the overall stack limits are 240 DFU for <=3 intervals and 500 DFU for >3 intervals).",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "stack-intervals",
        title: "4-Inch Soil Stack Single Branch Interval Cap",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          intervals: 6,
          stackLabel: "4-in. Soil Stack (6 Branch Intervals)",
          targetLabel: "Max DFU into One Interval: ?",
          solvedLabel: "90 DFU Max per Single Branch Interval",
          floorLabels: ["Fl 1", "Fl 2", "Fl 3", "Fl 4", "Fl 5", "Fl 6"]
        },
        solutionLabels: ["4-in. Stack Single Interval Limit = 90 DFU"]
      }
    },
    {
      id: 180,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "High-Flow Shower, Public WC & Waterless Urinal DFUs",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 flow-based shower and waterless urinal DFUs are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "dfu", "shower", "urinal", "table-709.1"],
      question: "In the isometric, a locker-room branch serves 2 public water closets (> 1.6 GPF, 6 DFU each), 2 nonwater-supplied (waterless) urinals, and 1 multi-head shower delivering 8.0 GPM total. What is the total DFU load?",
      options: [
        "13 DFU",
        "15 DFU",
        "16 DFU",
        "18 DFU"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Table 709.1: 2 public WCs (> 1.6 GPF) = 6 DFU × 2 = 12 DFU; 2 nonwater-supplied urinals = 0.5 DFU × 2 = 1 DFU; 1 shower flowing > 5.7 to 12.3 GPM (here 8.0 GPM) = 3 DFU (and requires a 2-in. trap). Total = 12 + 1 + 3 = 16 DFU.",
      reference: "IPC / OPC Table 709.1",
      diagram: {
        template: "horizontal-branch",
        title: "Locker Room Branch DFU Calculation",
        subtitle: "2024 OPC / 2021 IPC Table 709.1",
        params: {
          slope: "1/8 in/ft",
          targetLabel: "Total Locker Room DFU: ?",
          solvedLabel: "2×6 + 2×0.5 + 3 = 16 DFU",
          fixtures: [
            { type: "wc", label: "Public WC (>1.6 GPF)", count: 2, dfu: 12 },
            { type: "urinal", label: "Waterless Urinal", count: 2, dfu: 1 },
            { type: "shower", label: "Shower (8.0 GPM)", count: 1, dfu: 3 }
          ]
        },
        solutionLabels: ["12 + 1 + 3 = 16 DFU (8.0 GPM Shower = 3 DFU, 2 in. Trap)"]
      }
    },
    {
      id: 181,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Clothes Washer Standpipe Branch Connection",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 406.2 suds-zone connection requirement is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "clothes-washer", "standpipe", "section-406.2"],
      question: "The isometric shows a 2-inch automatic clothes washer standpipe (2 DFU) connecting directly into a 2-inch horizontal fixture branch carrying a laundry sink (2 DFU). Why does this violate IPC Section 406.2?",
      options: [
        "The total connected load exceeds 3 DFU",
        "Standpipes must tie into a >=3-inch branch or stack",
        "A laundry tray cannot share a branch with a washer",
        "Automatic clothes washers require a 4-inch standpipe"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 406.2 (and Table 709.1 Footnote g), to prevent high-volume sudsing backups, the 2-inch fixture drain serving an automatic clothes washer standpipe shall connect to a 3-inch or larger diameter fixture branch or stack.",
      reference: "IPC / OPC Section 406.2 & Table 709.1 (Footnote g)",
      diagram: {
        template: "horizontal-branch",
        title: "Clothes Washer Standpipe Branch Tie-In Check",
        subtitle: "2024 OPC / 2021 IPC Section 406.2",
        params: {
          slope: "1/4 in/ft",
          violation: true,
          targetLabel: "2 in. Tie-In to 2 in. Branch: Compliant?",
          solvedLabel: "VIOLATION: Must Tie Into >=3 in. Branch/Stack",
          fixtures: [
            { type: "washer", label: "Washer Standpipe (2 in.)", count: 1, dfu: 2 },
            { type: "sink", label: "Laundry Tray", count: 1, dfu: 2 }
          ]
        },
        solutionLabels: ["Washer Standpipe Drain Must Connect to >=3 in. Branch/Stack"]
      }
    },
    {
      id: 182,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Three-Compartment Sink Indirect Discharge",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 802.1.1 independent compartment discharge is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "food-handling", "indirect-waste", "section-802.1.1"],
      question: "The isometric shows a commercial 3-compartment food preparation sink in a restaurant. Under IPC Section 802.1.1, how must the three compartments discharge to the floor sink waste receptor?",
      options: [
        "Manifolded upstream of a single air break without individual drains",
        "Directly connected to a grease interceptor without an air gap",
        "Manifolded together into a single P-trap directly connected to the sanitary drain",
        "Each well (compartment) must discharge independently through an indirect waste pipe by means of an air gap to the waste receptor"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 802.1.1 (Food handling), fixtures and equipment used for food storage, preparation, and handling must discharge through an indirect waste pipe by means of an air gap, and each well of a multiple-compartment sink shall discharge independently to a waste receptor.",
      reference: "IPC / OPC Section 802.1.1",
      diagram: {
        template: "indirect-special",
        title: "3-Compartment Food-Prep Sink Indirect Waste",
        subtitle: "2024 OPC / 2021 IPC Section 802.1.1",
        params: {
          kind: "air-gap",
          wells: 3,
          targetLabel: "Multi-Well Indirect Discharge: ?",
          solvedLabel: "Each Well Independent via Air Gap to Receptor"
        },
        solutionLabels: ["Each Compartment Discharges Independently via Air Gap"]
      }
    },

    // ============================================================
    // GROUP B: WET, CIRCUIT, ISLAND, WASTE STACK & COMBO VENTING (IDs 183-194)
    // ============================================================
    {
      id: 183,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Single Bathroom Group Wet Vent Size",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 912.3 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "foundational",
      tags: ["isometric", "wet-vent", "table-912.3"],
      question: "The isometric shows a single bathroom group where a dry-vented lavatory (1 DFU) and a bathtub (2 DFU) discharge through a horizontal wet-vented section (3 DFU) serving a downstream water closet. What is the minimum diameter of this wet vent?",
      options: [
        "2 inches",
        "2-1/2 inches",
        "1-1/4 inches",
        "1-1/2 inches"
      ],
      correct: 0,
      explanation: "The cumulative load carried by the horizontal wet vent upstream of the water closet is 1 DFU (lavatory) + 2 DFU (bathtub) = 3 DFU. Per IPC / OPC Table 912.3, a 1-1/2 inch wet vent is limited to 1 DFU, whereas a 2-inch wet vent serves up to 4 DFU.",
      reference: "IPC / OPC Table 912.3",
      diagram: {
        template: "wet-vent",
        title: "Single Bathroom Group Horizontal Wet Vent",
        subtitle: "2024 OPC / 2021 IPC Table 912.3",
        params: {
          groups: 1,
          bathType: "tub",
          lavLabel: "Lavatory (1 DFU)",
          bathLabel: "Bathtub (2 DFU)",
          wcLabel: "Private WC (Downstream)",
          targetLabel: "Min Wet Vent Size (3 DFU): ?",
          solvedLabel: "2 in. Min (1-1/2 in. = 1 DFU max; 2 in. = 4 DFU max)"
        },
        solutionLabels: ["1 + 2 = 3 DFU in Wet Vent -> 2 in. Min"]
      }
    },
    {
      id: 184,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Dry Vent Sizing for Wet-Vented System",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.3 dry vent sizing rule is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "wet-vent", "dry-vent", "section-912.3", "section-906.2"],
      question: "In a horizontal wet-vented bathroom group, the largest required pipe diameter within the wet-vent system is a 3-inch drain receiving the water closet, and the dry vent taken off the lavatory has a developed length of 25 feet. Per IPC Sections 912.3 and 906.2, what is the minimum required size of this dry vent?",
      options: [
        "1-1/2 inches",
        "2 inches",
        "3 inches",
        "1-1/4 inches"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 912.3, the dry vent serving the wet vent shall be sized based on the largest required diameter of pipe within the wet-vent system served (here, 3 inches). Applying Section 906.2, a vent must be not less than one-half the required drain diameter (1/2 × 3 in. = 1-1/2 in.) and >= 1-1/4 in. Since 25 ft does not exceed 40 ft, 1-1/2 inches is the minimum dry vent size.",
      reference: "IPC / OPC Sections 912.3 & 906.2",
      diagram: {
        template: "wet-vent",
        title: "Wet-Vent System Dry Vent Sizing (25 ft Run)",
        subtitle: "2024 OPC / 2021 IPC Sections 912.3 & 906.2",
        params: {
          groups: 1,
          bathType: "shower",
          dryVentLabel: "Dry Vent (25 ft): Size = ?",
          lavLabel: "Lavatory (1 DFU)",
          bathLabel: "Shower (2 DFU)",
          wcLabel: "WC on 3-in. Wet-Vent Drain",
          targetLabel: "Min Dry Vent Size: ?",
          solvedLabel: "1-1/2 in. Min (1/2 of 3 in. Largest Pipe)"
        },
        solutionLabels: ["Largest Wet-Vent Pipe = 3 in. -> Dry Vent >= 1-1/2 in."]
      }
    },
    {
      id: 185,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Emergency Floor Drain Wet-Vent Exclusion",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.2.1 emergency floor drain exclusion is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "wet-vent", "floor-drain", "section-912.2.1"],
      question: "In the isometric of a wet-vented bathroom group, the installer connected the system's sole dry vent to the fixture drain of an emergency floor drain. Under IPC Section 912.2.1, is this permitted?",
      options: [
        "Yes — provided the emergency floor drain has a 2-inch trap",
        "No — emergency floor drains are banned in bathroom groups",
        "Yes — any fixture within a bathroom group may host the dry vent",
        "No — the dry vent connection must serve a bathroom group fixture OTHER than an emergency floor drain"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 912.2.1, the dry-vent connection for a horizontal wet-vent system shall be an individual vent or common vent for any bathroom group fixture EXCEPT an emergency floor drain (because floor drain traps rarely receive regular flow and risk evaporation).",
      reference: "IPC / OPC Section 912.2.1",
      diagram: {
        template: "wet-vent",
        title: "Bathroom Group Dry Vent Connection Verification",
        subtitle: "2024 OPC / 2021 IPC Section 912.2.1",
        params: {
          groups: 1,
          showEfd: true,
          dryVentSource: "efd",
          violation: true,
          dryVentLabel: "Inspect Dry Vent Source",
          targetLabel: "Dry Vent on Emergency Floor Drain: OK?",
          solvedLabel: "VIOLATION: EFD Cannot Serve as Wet-Vent Dry Vent"
        },
        solutionLabels: ["912.2.1 Excludes Emergency Floor Drain as Dry-Vent Anchor"]
      }
    },
    {
      id: 186,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Wet Vent Upstream Fixture Drain Limit",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.2.1 upstream drain limit is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "wet-vent", "upstream-limit", "section-912.2.1"],
      question: "Under IPC Section 912.2.1, how many wet-vented fixture drains are permitted to discharge UPSTREAM of the dry-vented fixture drain connection in a horizontal wet-vent system?",
      options: [
        "Up to four wet-vented fixture drains",
        "None — the dry vent must always be at the extreme upstream end",
        "Up to two wet-vented fixture drains",
        "Not more than one wet-vented fixture drain"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 912.2.1, 'Not more than one wet-vented fixture drain shall discharge upstream of the dry-vented fixture drain connection.' For example, a tub/shower drain may tie in immediately upstream of a dry-vented lavatory drain, but two separate wet-vented drains cannot discharge upstream of that dry vent.",
      reference: "IPC / OPC Section 912.2.1",
      diagram: {
        template: "wet-vent",
        title: "Horizontal Wet Vent Upstream Fixture Limit",
        subtitle: "2024 OPC / 2021 IPC Section 912.2.1",
        params: {
          groups: 1,
          dryVentLabel: "Dry-Vented Fixture Connection",
          targetLabel: "Max Wet-Vented Drains Upstream: ?",
          solvedLabel: "Max 1 Wet-Vented Drain Upstream of Dry Vent"
        },
        solutionLabels: ["Max 1 Wet-Vented Drain Upstream of Dry-Vented Drain (912.2.1)"]
      }
    },
    {
      id: 187,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Non-Bathroom Fixture Excluded from Wet Vent",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.1 bathroom-group restriction is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "wet-vent", "kitchen-sink", "section-912.1"],
      question: "The isometric shows a horizontal wet vent serving a bathroom group, with an adjacent kitchen sink tying into the wet-vented horizontal branch upstream of the water closet. Is this compliant?",
      options: [
        "Yes, if the kitchen sink adds 2 DFU within Table 912.3",
        "Yes, if the horizontal wet vent is upsized to 3 inches",
        "No — only bathroom-group fixtures may connect to a wet vent",
        "Yes, provided the kitchen sink is separately P-trapped"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Section 912.1, horizontal wet venting is restricted to any combination of fixtures within two bathroom groups on the same floor level. A kitchen sink is not part of a bathroom group and must connect downstream of the wet-vented horizontal branch.",
      reference: "IPC / OPC Section 912.1",
      diagram: {
        template: "wet-vent",
        title: "Bathroom Wet Vent with Kitchen Sink Tie-In Check",
        subtitle: "2024 OPC / 2021 IPC Section 912.1",
        params: {
          groups: 1,
          bathType: "sink",
          violation: true,
          bathLabel: "Kitchen Sink Tied Into Wet Vent",
          targetLabel: "Kitchen Sink on Wet Vent: Compliant?",
          solvedLabel: "VIOLATION: Kitchen Sink Must Connect Downstream"
        },
        solutionLabels: ["Only Bathroom-Group Fixtures Allowed on Wet Vent (912.1)"]
      }
    },
    {
      id: 188,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Circuit Vent Maximum Fixture Count",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 914.1 battery limit is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "circuit-vent", "section-914.1"],
      question: "The isometric shows 8 floor-outlet water closets on a uniformly sized horizontal branch with a single circuit vent between fixtures #1 and #2. If a 9th water closet is added to this battery, what occurs?",
      options: [
        "It violates IPC Section 914.1 because a circuit vent may serve a maximum of 8 fixtures on a horizontal branch",
        "It remains compliant if the branch is upsized to 6 inches",
        "It remains compliant if an air admittance valve is added",
        "It violates Section 914.1 unless the circuit vent moves to the center"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 914.1, a maximum of eight (8) fixtures connected to a horizontal branch drain shall be permitted to be circuit vented. Adding a 9th fixture exceeds the code limit for a single circuit-vented battery.",
      reference: "IPC / OPC Section 914.1",
      diagram: {
        template: "circuit-vent",
        title: "8-Fixture Battery Circuit Vent Limit",
        subtitle: "2024 OPC / 2021 IPC Section 914.1",
        params: {
          count: 8,
          fixtureType: "wc",
          ventPosition: "upstream",
          ventLabel: "Circuit Vent (Max Battery = ?)"
        },
        solutionLabels: ["Max 8 Fixtures per Circuit-Vented Horizontal Branch (914.1)"]
      }
    },
    {
      id: 189,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Circuit Vent Relief Vent Requirement",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 914.4 relief vent trigger is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "circuit-vent", "relief-vent", "section-914.4"],
      question: "The isometric shows a circuit-vented horizontal branch serving 5 water closets that connects to a soil stack receiving waste from upper-floor horizontal branches. Under IPC Section 914.4, what additional vent is required?",
      options: [
        "No additional relief or dry vent is required",
        "A relief vent between the stack and last fixture drain",
        "A wet vent attached to the most upstream water closet",
        "An air admittance valve installed at the stack base"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Sections 914.4 and 914.4.1, a relief vent shall be provided for circuit-vented horizontal branches receiving the discharge of four (4) or more water closets and connecting to a drainage stack that receives the discharge of soil or waste from upper horizontal branches. It connects between the drainage stack and the most downstream fixture drain.",
      reference: "IPC / OPC Sections 914.4 & 914.4.1",
      diagram: {
        template: "circuit-vent",
        title: "5-WC Circuit-Vented Branch with Upper-Floor Stack Waste",
        subtitle: "2024 OPC / 2021 IPC Section 914.4",
        params: {
          count: 5,
          fixtureType: "wc",
          ventPosition: "upstream",
          ventLabel: "Circuit Vent",
          showRelief: true,
          targetLabel: "4+ WCs + Upper Stack Flow: Needs?",
          solvedLabel: "Relief Vent Required Downstream (914.4)"
        },
        solutionLabels: [">=4 WCs + Upper Stack Flow -> Relief Vent Downstream"]
      }
    },
    {
      id: 190,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Circuit-Vent Relief Vent Fixture Drain Cap",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 914.4.2 is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "circuit-vent", "relief-vent", "section-914.4.2"],
      question: "In the isometric, a relief vent serving a circuit-vented battery also functions as a fixture drain for fixtures located on the same branch interval. Under IPC Section 914.4.2, what is the maximum discharge permitted into that relief vent?",
      options: [
        "4 DFU",
        "2 DFU",
        "6 DFU",
        "1 DFU"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 914.4.2, a relief vent is permitted to be a fixture drain or fixture branch for fixtures located within the same branch interval as the circuit-vented horizontal branch, provided the maximum discharge to the relief vent does not exceed 4 DFU.",
      reference: "IPC / OPC Section 914.4.2",
      diagram: {
        template: "circuit-vent",
        title: "Relief Vent Serving as Fixture Drain",
        subtitle: "2024 OPC / 2021 IPC Section 914.4.2",
        params: {
          count: 4,
          fixtureType: "wc",
          ventPosition: "upstream",
          ventLabel: "Circuit Vent",
          showRelief: true,
          targetLabel: "Max Fixture Load on Relief Vent: ?",
          solvedLabel: "Max 4 DFU on Same Branch Interval (914.4.2)"
        },
        solutionLabels: ["Relief Vent Max Wet-Drain Load = 4 DFU (914.4.2)"]
      }
    },
    {
      id: 191,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Island Fixture Vent Cleanout Requirement",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 916.4 cleanout rules are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "island-vent", "cleanout", "section-916.4"],
      question: "The isometric details an island fixture vent for a kitchen island sink. Under IPC Sections 916.2–916.4, where must cleanouts be installed on this island venting arrangement?",
      options: [
        "On both the vertical vent drop and the drainage pipe below the flood level rim",
        "Only on the outdoor building sewer",
        "Only on the horizontal foot vent below the slab",
        "Cleanouts are prohibited on island fixture vents"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 916.4 (Cleanouts), cleanouts shall be provided on the vent pipe and the drainage pipe below the flood level rim of the fixture (at accessible locations under the island cabinet) so the under-slab loop and foot vent can be rodded if obstructed.",
      reference: "IPC / OPC Sections 916.1–916.4",
      diagram: {
        template: "island-vent",
        title: "Kitchen Island Fixture Vent Isometric",
        subtitle: "2024 OPC / 2021 IPC Section 916",
        params: {
          targetLabel: "Required Cleanout Locations: ?",
          solvedLabel: "Cleanouts on Vent & Drain Drops Below Rim"
        },
        solutionLabels: ["Cleanouts Required on Vent & Drain Below Rim (916.4)"]
      }
    },
    {
      id: 192,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Combination Waste and Vent Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 915.2.2 is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "combination-waste-vent", "table-915.2.2"],
      question: "The isometric shows a combination waste and vent system serving 4 floor drains and 4 sinks (16 DFU total) that connects into a standard horizontal branch (not directly to a building drain). Per IPC Table 915.2.2, what minimum pipe size is required?",
      options: [
        "5 inches",
        "2-1/2 inches",
        "3 inches",
        "4 inches"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Table 915.2.2 (Size of Combination Waste and Vent Pipe), when connecting to a horizontal branch or stack, maximum loads are: 2-1/2 in. = 6 DFU, 3 in. = 12 DFU, and 4 in. = 20 DFU. Because 16 DFU exceeds 12 DFU, a 4-inch combination waste and vent pipe is required.",
      reference: "IPC / OPC Table 915.2.2",
      diagram: {
        template: "indirect-special",
        title: "Combination Waste & Vent Branch Sizing (16 DFU)",
        subtitle: "2024 OPC / 2021 IPC Table 915.2.2",
        params: {
          kind: "combo-wv",
          drops: 4,
          systemLabel: "Combo W&V Tying to Horizontal Branch (16 DFU)",
          targetLabel: "Min Combo Pipe Size: ?",
          solvedLabel: "4 in. Min (3 in. = 12 DFU max; 4 in. = 20 DFU max)"
        },
        solutionLabels: ["16 DFU to Branch -> 4 in. Combo W&V Min (Table 915.2.2)"]
      }
    },
    {
      id: 193,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Combination Waste and Vent Drop & Slope Limits",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 915.2 limits are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "combination-waste-vent", "slope", "section-915.2"],
      question: "In the isometric of a combination waste and vent system, what are the maximum permitted vertical drop between a fixture drain and the horizontal combination pipe, and the maximum slope of that horizontal pipe?",
      options: [
        "8 feet vertical max; 1/2 inch per foot slope max",
        "Unlimited vertical drop; 1/8 inch per foot slope max",
        "4 feet vertical max; 1/4 inch per foot slope max",
        "12 feet vertical max; 1 inch per foot slope max"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 915.2 (and 915.2.1), the only vertical pipe permitted (other than the dry vent) is the connection between the fixture drain and the horizontal combination waste and vent pipe, which shall not exceed 8 feet, and the horizontal slope shall not exceed 1/2 inch per foot (so air space remains above the water flow).",
      reference: "IPC / OPC Sections 915.2 & 915.2.1",
      diagram: {
        template: "indirect-special",
        title: "Combination Waste & Vent Vertical Drop & Slope Limits",
        subtitle: "2024 OPC / 2021 IPC Section 915.2",
        params: {
          kind: "combo-wv",
          drops: 3,
          systemLabel: "Check Vertical Fixture Drops & Horizontal Slope",
          targetLabel: "Max Vertical Drop & Max Slope: ?",
          solvedLabel: "Max 8 ft Vertical Drop | Max 1/2 in/ft Slope"
        },
        solutionLabels: ["Max 8 ft Vertical Drop & Max 1/2 in/ft Slope (915.2)"]
      }
    },
    {
      id: 194,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Waste Stack Vent Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 913 and Table 913.4 are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "waste-stack-vent", "table-913.4"],
      question: "The isometric shows a 2-inch vertical waste stack vent serving only 2 lavatories (1 DFU each) on Floor 1 and 1 shower (2 DFU) on Floor 2 (4 DFU total, max 2 DFU per branch interval), with no water closets or urinals. Is this 2-inch waste stack vent compliant under IPC Table 913.4?",
      options: [
        "No — waste stack vents must be at least 3 inches",
        "Yes — a 2-inch waste stack vent allows up to 2 DFU per branch interval and 4 DFU total on the stack",
        "No — waste stack vents cannot span more than one floor",
        "No — every fixture on a waste stack vent still needs an individual dry vent"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 913 and Table 913.4 (Waste Stack Vent Size), a 2-inch waste stack vent is permitted up to 2 DFU into one branch interval and up to 4 DFU total on the stack, provided each fixture connects independently to the stack and no water closets or urinals discharge into it.",
      reference: "IPC / OPC Section 913 & Table 913.4",
      diagram: {
        template: "stack-intervals",
        title: "2-Inch Waste Stack Vent Isometric (4 DFU Total)",
        subtitle: "2024 OPC / 2021 IPC Section 913 & Table 913.4",
        params: {
          intervals: 2,
          showVentStack: false,
          stackLabel: "2-in. Waste Stack Vent (No WCs/Urinals)",
          targetLabel: "2-in. Capacity (4 DFU Total, 2/Interval): OK?",
          solvedLabel: "COMPLIANT: Table 913.4 Allows 4 DFU (2/Interval)",
          floorLabels: ["Fl 1 (2 Lav = 2 DFU)", "Fl 2 (1 Shwr = 2 DFU)"]
        },
        solutionLabels: ["2 in. Waste Stack Vent = 2 DFU/Interval, 4 DFU Total"]
      }
    },

    // ============================================================
    // GROUP C: VENT SIZING, DEVELOPED LENGTH, TRAP ARMS & ELEVATIONS (IDs 195-205)
    // ============================================================
    {
      id: 195,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Branch/Individual Vent 40-Foot Upsizing Rule",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 906.2 40-foot rule is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "vents", "40-foot-rule", "section-906.2"],
      question: "The isometric shows an individual dry vent serving a 3-inch fixture drain (minimum base vent size = 1-1/2 inches). The vent has a developed length of 52 feet to the vent stack. What is the minimum required vent diameter?",
      options: [
        "1-1/4 inches",
        "1-1/2 inches",
        "2 inches",
        "2-1/2 inches"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Section 906.2, individual, branch, circuit, and relief vents shall be at least 1/2 the drain diameter (1/2 × 3 in. = 1-1/2 in.) and >= 1-1/4 in. However, vents EXCEEDING 40 feet in developed length shall be increased by one nominal pipe size for the entire developed length—upsizing 1-1/2 inches to 2 inches.",
      reference: "IPC / OPC Section 906.2",
      diagram: {
        template: "vent-elevation",
        title: "Individual Dry Vent Exceeding 40 ft Developed Length",
        subtitle: "2024 OPC / 2021 IPC Section 906.2",
        params: {
          mode: "flood-rim",
          connection: "above",
          fixtureType: "wc",
          drainLabel: "3-in. Fixture Drain",
          ventLabel: "52-ft Dry Vent Run",
          ventLength: "52 ft",
          targetLabel: "3-in. Drain, 52 ft Vent Run -> Min Vent Size: ?",
          solvedLabel: "2 in. Min (1-1/2 in. Base + 1 Size for >40 ft)"
        },
        solutionLabels: ["52 ft > 40 ft -> Increase 1-1/2 in. by 1 Size to 2 in."]
      }
    },
    {
      id: 196,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Vent Half-Size Minimum Rule",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 906.2 half-size rule is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "vents", "half-size", "section-906.2"],
      question: "The isometric shows a 4-inch horizontal branch drain served by a 1-1/2 inch dry branch vent with a 20-foot developed length. Is the 1-1/2 inch vent compliant?",
      options: [
        "Yes — 20 feet is under the 40-foot developed length threshold",
        "Yes — 1-1/2 inches is larger than the 1-1/4 inch absolute minimum",
        "No — a vent cannot be less than one-half the required diameter of the drain served (2 inches minimum)",
        "Yes — provided it serves fewer than 10 DFU"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Sections 906.1 and 906.2, no vent pipe shall be less than 1-1/4 inches OR less than one-half the required diameter of the drain served. Half of a 4-inch drain is 2 inches, making a 1-1/2 inch vent undersized regardless of its short 20-foot length.",
      reference: "IPC / OPC Section 906.2",
      diagram: {
        template: "vent-elevation",
        title: "4-Inch Drain with 1-1/2 Inch Branch Vent (20 ft)",
        subtitle: "2024 OPC / 2021 IPC Section 906.2",
        params: {
          mode: "flood-rim",
          connection: "above",
          violation: true,
          fixtureType: "wc",
          drainLabel: "4-in. Branch Drain",
          ventLabel: "1-1/2 in. Vent (20 ft)",
          ventLength: "20 ft",
          targetLabel: "1-1/2 in. Vent on 4 in. Drain: Compliant?",
          solvedLabel: "VIOLATION: Vent >= 1/2 Drain = 2 in. Min"
        },
        solutionLabels: ["1/2 of 4-in. Drain = 2 in. Min Vent (906.2)"]
      }
    },
    {
      id: 197,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "3-Inch Stack Vent Short Developed Length",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 906.1 is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "stack-vent", "table-906.1"],
      question: "In the isometric, a 3-inch soil stack carries 53 DFU and its stack vent extends 25 feet (developed length) to the roof terminal. Per IPC Table 906.1, what is the minimum permitted diameter of this stack vent?",
      options: [
        "2 inches",
        "2-1/2 inches",
        "1-1/4 inches",
        "1-1/2 inches"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Table 906.1, for a 3-inch soil stack with 53 DFU, a 1-1/2 inch vent permits up to 27 feet of developed length (and satisfies 1/2 of the 3-in. stack diameter). Since 25 feet <= 27 feet, 1-1/2 inches is compliant.",
      reference: "IPC / OPC Table 906.1",
      diagram: {
        template: "stack-intervals",
        title: "3-Inch Soil Stack Vent (53 DFU, 25 ft Run)",
        subtitle: "2024 OPC / 2021 IPC Table 906.1",
        params: {
          intervals: 3,
          stackLabel: "3-in. Soil Stack (53 DFU)",
          devLength: "25 ft",
          targetLabel: "Min Stack Vent Diameter: ?",
          solvedLabel: "1-1/2 in. Min (Max 27 ft @ 53 DFU)",
          floorLabels: ["Fl 1", "Fl 2", "Fl 3"]
        },
        solutionLabels: ["3 in. Stack, 53 DFU, 25 ft <= 27 ft -> 1-1/2 in. Vent"]
      }
    },
    {
      id: 198,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "2-Inch Soil/Waste Stack Vent Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 906.1 is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "stack-vent", "2-inch-stack", "table-906.1"],
      question: "The isometric shows a 2-inch waste stack carrying 20 DFU with a vent stack developed length of 45 feet. Per IPC Table 906.1, a 1-1/2 inch vent is sufficient up to what maximum developed length for this 20-DFU load (requiring a 2-inch vent if exceeded, up to 150 ft)?",
      options: [
        "30 feet",
        "40 feet",
        "50 feet",
        "150 feet"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Table 906.1, for a 2-inch waste stack carrying 20 DFU, a 1-1/4 inch vent is permitted up to 26 feet, a 1-1/2 inch vent is permitted up to 50 feet, and a 2-inch vent is permitted up to 150 feet. At 45 feet, a 1-1/2 inch vent is compliant (within the 50-foot limit).",
      reference: "IPC / OPC Table 906.1",
      diagram: {
        template: "stack-intervals",
        title: "2-Inch Waste Stack (20 DFU, 45 ft Vent)",
        subtitle: "2024 OPC / 2021 IPC Table 906.1",
        params: {
          intervals: 3,
          stackLabel: "2-in. Waste Stack (20 DFU)",
          devLength: "45 ft",
          targetLabel: "1-1/2 in. Max Length (45 ft Shown): ?",
          solvedLabel: "50 ft Max (1-1/4 in. = 26 ft; 2 in. = 150 ft)",
          floorLabels: ["Fl 1", "Fl 2", "Fl 3"]
        },
        solutionLabels: ["2 in. Stack, 20 DFU -> 1-1/2 in. Vent Max = 50 ft (2 in. = 150 ft)"]
      }
    },
    {
      id: 199,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "High-Rise 10th-Interval Relief Vent Placement",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 908.1 is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "relief-vent", "section-908.1"],
      question: "The isometric depicts a 14-story building soil stack with 14 branch intervals (1 per floor). Per IPC Section 908.1, where must the relief vent be installed?",
      options: [
        "At the 10th branch interval counting upward from the basement",
        "At the 10th interval counting down from top (5th floor)",
        "At every floor level above the 10th floor of the building",
        "Only at the lowest base offset of the soil stack"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 908.1, stacks having more than 10 branch intervals require a relief vent at each 10th interval installed, starting with the top floor (counting downward from the highest branch interval).",
      reference: "IPC / OPC Section 908.1",
      diagram: {
        template: "stack-intervals",
        title: "High-Rise Stack (>10 Branch Intervals) Relief Vent",
        subtitle: "2024 OPC / 2021 IPC Section 908.1",
        params: {
          intervals: 5,
          showRelief: true,
          reliefFloor: 2,
          stackLabel: "14-Interval High-Rise Stack",
          targetLabel: "Relief Vent Interval Rule: ?",
          solvedLabel: "At 10th Interval Counting Down from Top Floor",
          floorLabels: ["2nd", "5th", "8th", "11th", "14th (Top)"]
        },
        solutionLabels: ["Relief Vent at Every 10th Interval Starting From Top Floor"]
      }
    },
    {
      id: 200,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "1-1/4 Inch Trap Arm Maximum Length",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 909.1 is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "trap-arm", "table-909.1"],
      question: "The isometric shows a lavatory served by a 1-1/4 inch P-trap and 1-1/4 inch trap arm sloped at 1/4 inch per foot. What is the maximum developed distance permitted from the trap weir to the vent fitting?",
      options: [
        "3 feet",
        "5 feet",
        "6 feet",
        "8 feet"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 909.1, a 1-1/4 inch trap arm sloped at 1/4 inch per foot has a maximum developed length of 5 feet from the trap weir to the inner edge of the vent fitting (Section 909.2).",
      reference: "IPC / OPC Table 909.1 & Section 909.2",
      diagram: {
        template: "trap-arm",
        title: "1-1/4 Inch Lavatory Trap Arm Distance Check",
        subtitle: "2024 OPC / 2021 IPC Table 909.1",
        params: {
          fixtureType: "lav",
          pipeLabel: "1-1/4 in. Trap Arm @ 1/4 in/ft",
          targetLabel: "Max Weir-to-Vent Distance: ?",
          solvedLabel: "5 ft Maximum (Table 909.1)"
        },
        solutionLabels: ["1-1/4 in. Trap Arm @ 1/4 in/ft -> 5 ft Max"]
      }
    },
    {
      id: 201,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "3-Inch Trap Arm Maximum Length",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 909.1 is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "trap-arm", "3-inch", "table-909.1"],
      question: "The isometric shows a 3-inch floor drain trap arm sloped at 1/8 inch per foot. Per IPC Table 909.1, what is the maximum distance allowed from the trap weir to its vent?",
      options: [
        "6 feet",
        "8 feet",
        "12 feet",
        "16 feet"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Table 909.1, a 3-inch trap arm at 1/8-inch per foot slope has a maximum allowable distance of 12 feet from the trap weir to the inner edge of the vent connection.",
      reference: "IPC / OPC Table 909.1",
      diagram: {
        template: "trap-arm",
        title: "3-Inch Floor Drain Trap Arm Distance",
        subtitle: "2024 OPC / 2021 IPC Table 909.1",
        params: {
          fixtureType: "fd",
          pipeLabel: "3-in. Trap Arm @ 1/8 in/ft",
          targetLabel: "Max Trap-to-Vent Distance: ?",
          solvedLabel: "12 ft Maximum (Table 909.1)"
        },
        solutionLabels: ["3 in. Trap Arm @ 1/8 in/ft -> 12 ft Max"]
      }
    },
    {
      id: 202,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "4-Inch Trap Arm & Self-Siphoning Fixture Rule",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 909.1 and Table 909.1 are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "trap-arm", "4-inch", "table-909.1", "section-909.1"],
      question: "In the isometric, a 4-inch interceptor/floor drain trap arm is sloped at 1/8 inch per foot (Table 909.1 max = 16 ft), whereas a nearby water closet has a 20-foot fixture drain to the vented stack. Under IPC Section 909.1, which statement is true?",
      options: [
        "Both violate Table 909.1 because 16 feet is the limit for all 4-inch drains",
        "4-inch arm = 16 ft max; self-siphoning WCs are exempt from 909.1 limits",
        "Water closets are restricted to 6 feet developed distance from a vent",
        "A 4-inch floor drain trap arm at 1/8 in/ft is limited to 8 feet"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 909.1, a 4-inch trap arm at 1/8-inch per foot slope has a maximum trap-to-vent distance of 16 feet. However, Section 909.1 expressly exempts self-siphoning fixtures (such as water closets) from the trap-to-vent distance limitations of Table 909.1.",
      reference: "IPC / OPC Section 909.1 & Table 909.1",
      diagram: {
        template: "trap-arm",
        title: "4-Inch Trap Arm Limit & Self-Siphoning Exemption",
        subtitle: "2024 OPC / 2021 IPC Section 909.1 & Table 909.1",
        params: {
          fixtureType: "fd",
          pipeLabel: "4-in. Trap Arm @ 1/8 in/ft",
          targetLabel: "4-in. Limit vs. Water Closet: ?",
          solvedLabel: "16 ft Max (Self-Siphoning WCs Exempt per 909.1)"
        },
        solutionLabels: ["4 in. = 16 ft Max; WCs Exempt Under Section 909.1"]
      }
    },
    {
      id: 203,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Dry Vent Connection Below Drain Centerline",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 905.3 is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "vents", "centerline", "section-905.3"],
      question: "The isometric highlights a dry vent connecting into the lower quadrant (below the horizontal centerline) of a 3-inch horizontal branch drain. Under IPC Section 905.3, why is this a violation?",
      options: [
        "Dry vents must connect at the exact horizontal drain centerline",
        "Dry vents must tie in above the centerline to avoid clogging",
        "Dry vents may tie in below centerline if a cleanout is present",
        "Only 1-1/4 inch dry vents are prohibited below the centerline"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 905.3, every dry vent connecting to a horizontal drain pipe shall connect above the centerline of the horizontal drain pipe so wastewater cannot back up into and obstruct the vent airway.",
      reference: "IPC / OPC Section 905.3",
      diagram: {
        template: "vent-elevation",
        title: "Dry Vent Takeoff Below Horizontal Drain Centerline",
        subtitle: "2024 OPC / 2021 IPC Section 905.3",
        params: {
          mode: "centerline",
          connection: "below",
          fixtureType: "sink",
          targetLabel: "Takeoff Below Centerline: Compliant?",
          solvedLabel: "VIOLATION: Must Connect ABOVE Centerline (905.3)"
        },
        solutionLabels: ["Dry Vent Must Connect ABOVE Horizontal Drain Centerline"]
      }
    },
    {
      id: 204,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Dry Vent Vertical Rise Before Offset",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 905.4 vertical rise rule is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "vents", "flood-level-rim", "section-905.4"],
      question: "The isometric shows a lavatory dry vent rising vertically only 3 inches above the sink's flood level rim before turning 90 degrees horizontally to reach a vent stack. What is the minimum height above the flood level rim required before that horizontal offset?",
      options: [
        "2 inches",
        "4 inches",
        "6 inches",
        "12 inches"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Section 905.4, where dry vents connect to a horizontal drain pipe, the vent must rise vertically (or at an angle not greater than 45 degrees from vertical) to a point not less than 6 inches above the flood level rim of the highest trapped fixture being vented before offsetting horizontally.",
      reference: "IPC / OPC Section 905.4",
      diagram: {
        template: "vent-elevation",
        title: "Dry Vent Vertical Rise Above Flood Level Rim",
        subtitle: "2024 OPC / 2021 IPC Section 905.4",
        params: {
          mode: "flood-rim",
          connection: "below-rim",
          fixtureType: "lav",
          targetLabel: "Min Vertical Rise Above Flood Rim: ?",
          solvedLabel: ">= 6 in. Above Flood Level Rim Before Horizontal Turn"
        },
        solutionLabels: ["Dry Vent Must Rise >=6 in. Above Flood Rim (905.4)"]
      }
    },
    {
      id: 205,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Roof Vent Terminal Extension (Amendment)",
      codeEdition: "2024 OPC / OAC 4101:3-9-01",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-9-01 Section 903.1.1 replaces base 2021 IPC 6 inches with 12 inches (304.8 mm) above the roof.",
      difficulty: "core",
      tags: ["isometric", "vent-terminal", "ohio-amendment", "section-903.1.1"],
      question: "The isometric shows an open vent stack terminating through a standard pitched roof in Columbus, Ohio (not used as a promenade). Under the 2024 Ohio Plumbing Code (OAC 4101:3-9-01 Section 903.1.1), what minimum height must the vent extend above the roof?",
      options: [
        "6 inches (152 mm)",
        "10 inches (254 mm)",
        "12 inches (304.8 mm)",
        "24 inches (610 mm)"
      ],
      correct: 2,
      explanation: "While base 2021 IPC Section 903.1.1 allows 6 inches above a roof, Ohio amends Section 903.1.1 in OAC 4101:3-9-01 to require open vent pipes extending through a roof to terminate at least 12 inches (304.8 mm) above the roof.",
      reference: "2024 OPC (OAC 4101:3-9-01) Section 903.1.1",
      diagram: {
        template: "vent-elevation",
        title: "Ohio Roof Vent Terminal Extension Height",
        subtitle: "2024 Ohio Plumbing Code Section 903.1.1 Amendment",
        params: {
          mode: "roof-ext",
          fixtureType: "lav",
          targetLabel: "Min Ohio Extension Above Roof: ?",
          solvedLabel: "12 in. (304.8 mm) Min (Ohio OAC 4101:3-9-01)"
        },
        solutionLabels: ["Ohio OPC 903.1.1 = 12 in. Min (vs. 6 in. Base IPC)"]
      }
    },

    // ============================================================
    // GROUP D: FITTINGS, CLEANOUTS, AIR GAPS, STORM & WATER SUPPLY (IDs 206-217)
    // ============================================================
    {
      id: 206,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Double Sanitary Tee Restriction",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 706.3 double sanitary tee restriction is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "fittings", "double-sanitary-tee", "section-706.3"],
      question: "The isometric shows back-to-back water closets on a single vertical stack joined by a standard double sanitary tee where the developed horizontal distance from each closet to the tee is 12 inches. Under IPC Section 706.3, what is required?",
      options: [
        "Violation — needs >=18 in. developed length or double fixture fitting",
        "Adding a 4-inch cleanout above the tee makes the setup compliant",
        "The double sanitary tee is compliant at any distance",
        "A double sanitary tee is permitted only when using cast-iron pipe"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Section 706.3, double sanitary tees are prohibited from receiving the discharge of back-to-back water closets or fixtures with pumping action (to prevent cross-flow/blowout), EXCEPT that double sanitary tees are permitted for back-to-back water closets where the horizontal developed length between the closet outlet and the double sanitary tee is 18 inches or greater.",
      reference: "IPC / OPC Section 706.3",
      diagram: {
        template: "fitting-transition",
        title: "Back-to-Back Water Closets on Double Sanitary Tee",
        subtitle: "2024 OPC / 2021 IPC Section 706.3",
        params: {
          direction: "horizontal-to-vertical",
          fitting: "double-sanitary-tee",
          violation: true,
          pipeSize: "Back-to-Back WCs (12 in. to Tee)",
          fittingLabel: "Double Sanitary Tee (<18 in. Developed Length)",
          targetLabel: "Code Compliance: ?",
          solvedLabel: "VIOLATION: Needs >=18 in. Run or Double Combo/Fixture Fitting"
        },
        solutionLabels: ["Back-to-Back WCs on Double San Tee Require >=18 in. Run"]
      }
    },
    {
      id: 207,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Quarter Bend on 1-1/2 Inch Fixture Drain",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 706.3 Footnote a is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "fittings", "quarter-bend", "table-706.3"],
      question: "The isometric shows a 1-1/2 inch lavatory fixture drain making a horizontal-to-horizontal 90-degree turn using a standard quarter bend. Under IPC Table 706.3, is this permitted?",
      options: [
        "No — quarter bends are prohibited on all horizontal-to-horizontal turns",
        "Yes — Table 706.3 Footnote a permits quarter bends horizontally for 2-inch or smaller fixture drains",
        "No — only 45-degree wyes may be used horizontally",
        "Yes — only if the trap arm is under 2 feet"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 706.3 Footnote a, quarter bends and short sweeps are permitted for horizontal-to-horizontal (and vertical-to-horizontal) changes of direction specifically for 2-inch or smaller fixture drains.",
      reference: "IPC / OPC Table 706.3 (Footnote a)",
      diagram: {
        template: "fitting-transition",
        title: "1-1/2 Inch Lavatory Fixture Drain Horizontal Turn",
        subtitle: "2024 OPC / 2021 IPC Table 706.3 Footnote a",
        params: {
          direction: "horizontal-to-horizontal",
          fitting: "quarter-bend",
          violation: false,
          pipeSize: "1-1/2 in. Fixture Drain",
          fittingLabel: "Standard 90° Quarter Bend",
          targetLabel: "Table 706.3 Compliance: ?",
          solvedLabel: "COMPLIANT: Footnote a Allows <=2 in. Fixture Drain"
        },
        solutionLabels: ["Table 706.3 Footnote a Permits <=2 in. Quarter Bends"]
      }
    },
    {
      id: 208,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal-to-Vertical Stack Fitting",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 706.3 horizontal-to-vertical rules are adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "fittings", "sanitary-tee", "table-706.3"],
      question: "In the isometric, a 3-inch horizontal fixture branch drops vertically into a 4-inch vertical soil stack using a sanitary tee. Per IPC Table 706.3, is a sanitary tee approved for this horizontal-to-vertical connection?",
      options: [
        "Yes — sanitary tees are approved for horizontal-to-vertical directional changes",
        "No — a long-sweep 1/4 bend must always be used when entering a stack",
        "Yes — only for 2-inch and smaller drains",
        "No — sanitary tees may never be used in drainage systems"
      ],
      correct: 0,
      explanation: "Per IPC / OPC Table 706.3, a sanitary tee IS permitted for horizontal-to-vertical drainage connections (such as a horizontal branch entering a vertical stack), whereas it is prohibited for vertical-to-horizontal and horizontal-to-horizontal flow transitions.",
      reference: "IPC / OPC Table 706.3",
      diagram: {
        template: "fitting-transition",
        title: "3-Inch Horizontal Branch Entering Vertical Stack",
        subtitle: "2024 OPC / 2021 IPC Table 706.3",
        params: {
          direction: "horizontal-to-vertical",
          fitting: "sanitary-tee",
          violation: false,
          pipeSize: "3-in. Horizontal to 4-in. Stack",
          fittingLabel: "Sanitary Tee",
          targetLabel: "Sanitary Tee (H-to-V): Compliant?",
          solvedLabel: "COMPLIANT: Sanitary Tee Approved H-to-V"
        },
        solutionLabels: ["Sanitary Tee Permitted for Horizontal-to-Vertical Flow"]
      }
    },
    {
      id: 209,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Cleanout Spacing on Multi-Turn Horizontal Drain",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 708.1.4 cleanout rules are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "cleanouts", "change-of-direction", "section-708.1.4"],
      question: "The isometric shows a horizontal building drain making a 60-degree directional change, followed 25 feet downstream by another 60-degree turn. Per IPC Section 708.1.4, how are cleanouts required at changes of direction greater than 45 degrees?",
      options: [
        "No cleanout is required if the building drain is 4 in. or larger",
        "Required at >45° turns, max 1 cleanout per 40 ft developed run",
        "Cleanouts are required only on 90-degree horizontal turns",
        "One cleanout at the sewer main covers all interior drain turns"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 708.1.4, cleanouts are required at each change of direction greater than 45 degrees in horizontal drainage piping, provided that not more than one cleanout is required in each 40 feet of developed length of horizontal drainage piping.",
      reference: "IPC / OPC Section 708.1.4",
      diagram: {
        template: "cleanout-layout",
        title: "Cleanout Rules on >45° Horizontal Drain Turns",
        subtitle: "2024 OPC / 2021 IPC Section 708.1.4",
        params: {
          pipeLabel: "Building Drain with Two 60° Turns (25 ft Apart)",
          featureLabel: "60° Directional Change (>45°)",
          targetLabel: "Turn Cleanout Rule: ?",
          solvedLabel: "Required >45°, Max 1 Cleanout per 40 ft Run"
        },
        solutionLabels: ["Cleanouts at Turns >45° (Max 1 per 40 ft Run)"]
      }
    },
    {
      id: 210,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "8-Inch Drain Cleanout Working Clearance",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 708.1.10 clearances are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "cleanouts", "clearance", "8-inch", "section-708.1.10"],
      question: "The isometric shows a cleanout installed on an 8-inch horizontal building drain with 24 inches of open space in front of the cleanout plug before a concrete wall. Per IPC Section 708.1.10, what minimum clearance is required?",
      options: [
        "12 inches",
        "18 inches",
        "24 inches",
        "36 inches"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 708.1.10 (Required clearance), cleanouts on 6-inch and smaller pipes require at least 18 inches of clearance, whereas cleanouts on 8-inch and larger pipes require not less than 36 inches (914 mm) of clearance perpendicular to the face of the opening. Therefore, 24 inches is insufficient.",
      reference: "IPC / OPC Section 708.1.10",
      diagram: {
        template: "cleanout-layout",
        title: "8-Inch Drain Cleanout Working Clearance",
        subtitle: "2024 OPC / 2021 IPC Section 708.1.10",
        params: {
          violation: true,
          pipeLabel: "8-in. Horizontal Building Drain",
          featureLabel: "Shown Clearance: 24 in. to Wall",
          targetLabel: "Min Clearance for 8-in. Pipe: ?",
          solvedLabel: "VIOLATION: 8 in.+ Requires >= 36 in. Clearance"
        },
        solutionLabels: ["8-in. and Larger Cleanouts Require 36 in. Min Clearance"]
      }
    },
    {
      id: 211,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "6-Inch Horizontal Drain Cleanout Spacing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 708.1.1 100-foot interval applies to all horizontal drain sizes in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "cleanouts", "spacing", "section-708.1.1"],
      question: "The isometric depicts a straight 140-foot run of 6-inch horizontal building drain inside a warehouse with cleanouts only at both ends. Under IPC Section 708.1.1, is an intermediate cleanout required?",
      options: [
        "No — 6-inch drains allow 150-foot spacing between cleanouts",
        "No — 6-inch drains allow 200-foot spacing between cleanouts",
        "Yes — horizontal drains of ALL sizes require cleanouts at intervals not exceeding 100 feet",
        "No — intermediate cleanouts are only required on 3-inch and smaller drains"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Section 708.1.1, horizontal drainage pipes and building drains of ALL diameters shall be provided with cleanouts located not more than 100 feet apart (the legacy 150-ft >4-in. spacing no longer exists in modern IPC/OPC). A 140-ft run requires an intermediate cleanout.",
      reference: "IPC / OPC Section 708.1.1",
      diagram: {
        template: "cleanout-layout",
        title: "140-Foot Straight 6-Inch Building Drain",
        subtitle: "2024 OPC / 2021 IPC Section 708.1.1",
        params: {
          pipeLabel: "140 ft Straight 6-in. Horizontal Drain",
          featureLabel: "Intermediate Cleanout Check",
          targetLabel: "Max Cleanout Interval (6 in.): ?",
          solvedLabel: "100 ft Max All Sizes -> Intermediate Cleanout Required"
        },
        solutionLabels: ["Max Cleanout Interval = 100 ft Regardless of Pipe Size"]
      }
    },
    {
      id: 212,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Indirect Waste Air Gap Dimension Check",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 802.3.1 is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "indirect-waste", "air-gap", "section-802.3.1"],
      question: "The isometric shows a commercial ice machine discharging via a 1-1/2 inch indirect waste pipe (effective opening = 1-1/2 inches) terminating 2 inches above the flood level rim of a floor sink. Is this air gap compliant?",
      options: [
        "No — the air gap must be at least 6 inches",
        "Yes — 2 inches exceeds the 1-inch minimum",
        "Yes — ice machines only require a 1/2-inch air break",
        "No — the air gap must be at least 3 inches (twice the 1-1/2 inch effective opening)"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 802.3.1, the air gap between an indirect waste pipe and the flood level rim of the waste receptor shall be not less than twice the effective opening of the indirect waste pipe. For a 1-1/2 inch effective opening, the minimum required air gap is 2 × 1.5 = 3 inches.",
      reference: "IPC / OPC Section 802.3.1",
      diagram: {
        template: "indirect-special",
        title: "Commercial Ice Machine Indirect Waste Air Gap",
        subtitle: "2024 OPC / 2021 IPC Section 802.3.1",
        params: {
          kind: "air-gap",
          violation: true,
          targetLabel: "1-1/2 in. Pipe with 2 in. Gap: Compliant?",
          solvedLabel: "VIOLATION: Needs >= 3 in. Air Gap (2 × 1-1/2 in.)"
        },
        solutionLabels: ["2 × 1-1/2 in. = 3 in. Min Air Gap (2 in. Fails)"]
      }
    },
    {
      id: 213,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal Building Storm Drain Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1106.1 and Table 1106.2 are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "storm-drain", "gpm", "table-1106.2"],
      question: "The isometric shows a 10,000 sq ft flat roof in a 3.0 in/hr design rainfall zone (GPM = 0.0104 × 3.0 × 10,000 = 312 GPM) draining into a horizontal building storm drain sloped at 1/4 inch per foot. Per IPC Table 1106.2, what is the minimum required horizontal storm drain diameter?",
      options: [
        "4 inches",
        "5 inches",
        "6 inches",
        "8 inches"
      ],
      correct: 2,
      explanation: "Using Section 1106.2.1 Equation 11-1, flow = 0.0104 × 3.0 × 10,000 = 312 GPM. Per IPC / OPC Table 1106.2 at 1/4-inch per foot slope, a 4-inch horizontal storm drain handles 163 GPM, a 5-inch handles 234 GPM, and a 6-inch handles 487 GPM. Because 312 GPM exceeds 234 GPM, a 6-inch horizontal storm drain is required.",
      reference: "IPC / OPC Section 1106.2.1 & Table 1106.2",
      diagram: {
        template: "roof-storm",
        title: "10,000 sq ft Roof Storm Drain Sizing (3.0 in/hr)",
        subtitle: "2024 OPC / 2021 IPC Section 1106.2.1 & Table 1106.2",
        params: {
          roofLabel: "10,000 sq ft @ 3.0 in/hr -> 312 GPM (1/4 in/ft Slope)",
          leaderLabel: "Vertical Leader",
          targetLabel: "Min Horizontal Storm Drain Size: ?",
          solvedLabel: "6 in. Min (5 in. = 234 GPM; 6 in. = 487 GPM)"
        },
        solutionLabels: ["312 GPM @ 1/4 in/ft -> 6 in. Storm Drain (487 GPM Max)"]
      }
    },
    {
      id: 214,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Secondary Emergency Roof Scupper Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1108.3 scupper dimensions are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "scupper", "secondary-roof-drain", "section-1108.3"],
      question: "The isometric shows a parapet wall overflow scupper serving as secondary roof drainage for a roof area requiring a 4-inch primary roof drain. Under IPC Section 1108.3, what are the minimum opening height and width of this scupper?",
      options: [
        "At least 2 inches high and 4 inches wide",
        "At least 4 in. high × 4-in. circumference (~12.6 in.) wide",
        "At least 6 inches high and 6 inches wide",
        "At least 4 inches high and 8 inches wide"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 1108.3, secondary emergency scuppers must have an opening height of not less than 4 inches (102 mm) and an opening width equal to the circumference of the roof drain required for the area served (π × 4 in. ≈ 12.57 in.).",
      reference: "IPC / OPC Section 1108.3",
      diagram: {
        template: "roof-storm",
        title: "Secondary Emergency Parapet Scupper Dimensions",
        subtitle: "2024 OPC / 2021 IPC Section 1108.3",
        params: {
          showScupper: true,
          roofLabel: "Parapet Roof (Required Primary Drain = 4 in.)",
          leaderLabel: "4 in. Primary Drain",
          targetLabel: "Min Scupper Height & Width: ?",
          solvedLabel: ">= 4 in. High × Circumference (pi × 4 ≈ 12.6 in.) Wide"
        },
        solutionLabels: ["Scupper Min Height = 4 in.; Width = pi × Drain Dia. (~12.6 in.)"]
      }
    },
    {
      id: 215,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Secondary Roof Drain Independent Discharge",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1108.2 separate system requirement is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "secondary-roof-drain", "section-1108.2"],
      question: "The isometric shows a secondary (emergency) roof drain piping network connecting directly into the primary building storm drain inside the basement. Under IPC Section 1108.2, is this compliant?",
      options: [
        "Yes — provided a backwater valve is installed on the tie-in",
        "Yes — as long as the primary drain is upsized for both flows",
        "No — secondary system must discharge independently above grade",
        "Yes — provided the building uses a flat parapet roof deck"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Section 1108.2 (Separate systems required), secondary roof drain systems must be completely independent from the primary system and discharge above grade in a location readily observable by building occupants or maintenance personnel (providing an unmistakable visual warning when the primary drains block).",
      reference: "IPC / OPC Section 1108.2",
      diagram: {
        template: "roof-storm",
        title: "Secondary Roof Drain Discharge Termination Check",
        subtitle: "2024 OPC / 2021 IPC Section 1108.2",
        params: {
          showImproperTie: true,
          violation: true,
          roofLabel: "Primary + Secondary Overflow Drains",
          leaderLabel: "Primary Storm Drain",
          secondaryLabel: "Secondary Tied Into Primary Inside?",
          targetLabel: "Separate Discharge Rule: ?",
          solvedLabel: "VIOLATION: Must Discharge Independently Above Grade"
        },
        solutionLabels: ["Secondary Drain Must Discharge Separately Above Grade (1108.2)"]
      }
    },
    {
      id: 216,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "WSFU to GPM Demand Conversion",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Appendix E Table E103.3(3) demand curves are recognized sizing practice under Section 604.1.",
      difficulty: "advanced",
      tags: ["isometric", "wsfu", "gpm", "table-e103.3(3)"],
      question: "The isometric shows two buildings each carrying a 20 WSFU total load: Building A uses predominantly flush-tank water closets and Building B uses predominantly flushometer-valve water closets. Using IPC Table E103.3(3), how do their estimated peak GPM demands compare?",
      options: [
        "Building A (flush tanks) = 35.0 GPM; Building B (flushometer valves) = 19.6 GPM",
        "Building A (flush tanks) = 14.6 GPM; Building B (flushometer valves) = 27.0 GPM",
        "Both equal 20.0 GPM",
        "Building A (flush tanks) = 19.6 GPM; Building B (flushometer valves) = 35.0 GPM"
      ],
      correct: 3,
      explanation: "Per IPC Appendix E Table E103.3(3) (Table for Estimating Demand), 20 WSFU corresponds to 19.6 GPM in supply systems predominantly for flush tanks versus 35.0 GPM in supply systems predominantly for flushometer valves due to higher instantaneous flushometer flow rates.",
      reference: "IPC Appendix E Table E103.3(3)",
      diagram: {
        template: "water-supply",
        title: "20 WSFU Peak Demand: Flush Tank vs. Flushometer Valve",
        subtitle: "2024 OPC / 2021 IPC Appendix E Table E103.3(3)",
        params: {
          groups: 3,
          entryLabel: "20 WSFU Supply Main",
          loadLabel: "Compare Flush Tank vs. Flushometer",
          targetLabel: "20 WSFU Peak GPM (Tank / Flushometer): ?",
          solvedLabel: "Flush Tank = 19.6 GPM | Flushometer = 35.0 GPM"
        },
        solutionLabels: ["20 WSFU -> 19.6 GPM (Tank) vs. 35.0 GPM (Flushometer)"]
      }
    },
    {
      id: 217,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Thermal Expansion Control Trigger",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 607.3 thermal expansion control is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "water-heater", "expansion-tank", "section-607.3"],
      question: "The isometric shows a building water service containing a pressure-reducing valve (PRV) and a check valve feeding a 50-gallon storage water heater, with NO thermal expansion tank installed. Under IPC Section 607.3, is this installation compliant?",
      options: [
        "Yes — expansion tanks are only needed for water heaters over 120 gallons",
        "Yes — the T&P relief valve serves as thermal expansion control",
        "No — because the PRV/check valve creates a closed system, an approved thermal expansion control device is required",
        "Yes — if cold water pressure is below 60 PSI"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Section 607.3, when a storage water heater is supplied through a check valve, backflow preventer, or pressure-reducing valve that prevents thermal expansion back into the street main, an approved thermal expansion control device (such as a diaphragm expansion tank) must be installed.",
      reference: "IPC / OPC Section 607.3",
      diagram: {
        template: "water-supply",
        title: "Closed Water System Thermal Expansion Inspection",
        subtitle: "2024 OPC / 2021 IPC Section 607.3",
        params: {
          groups: 2,
          showExpansion: true,
          entryLabel: "Check Valve / PRV (Closed)",
          loadLabel: "50-Gal Storage Water Heater",
          targetLabel: "Closed-System Expansion Device: ?",
          solvedLabel: "Expansion Tank Required (Section 607.3)"
        },
        solutionLabels: ["Closed System (Check/PRV) Requires Expansion Device (607.3)"]
      }
    },

    // ============================================================
    // GROUP E: OHIO-SPECIFIC PLUMBING CODE ISOMETRIC TRAPS (IDs 218-225)
    // ============================================================
    {
      id: 218,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Exterior Foundation Wall Joint Prohibition",
      codeEdition: "2024 OPC (OAC 4101:3-3-01 & 4101:3-7-01)",
      ohioAmendment: true,
      ohioNote: "Ohio amends Section 305.3 (sleeve 2 pipe sizes larger) and Section 706.3 (no drainage fitting joints inside an exterior foundation wall assembly).",
      difficulty: "advanced",
      tags: ["isometric", "ohio-amendment", "foundation-wall", "section-305.3", "section-706.3"],
      question: "The isometric highlights a 4-inch sanitary building drain passing through an exterior concrete foundation wall inside a sleeve, with a drainage coupling/fitting joint located inside the foundation wall assembly. Under Ohio Plumbing Code Sections 305.3 and 706.3, what is violated?",
      options: [
        "Only cast-iron soil pipe may pass through concrete walls",
        "No drainage joints inside wall; sleeve >=2 pipe sizes larger",
        "A cleanout must be buried inside the foundation sleeve",
        "The building drain must reduce to 3 inches inside the wall"
      ],
      correct: 1,
      explanation: "Under Ohio Plumbing Code amendments OAC 4101:3-3-01 Section 305.3 and OAC 4101:3-7-01 Section 706.3, pipes passing through exterior foundation walls require a relieving arch or built-in sleeve at least two pipe sizes larger (sealed with flexible material), and drainage fitting joints are strictly prohibited within the exterior foundation wall assembly.",
      reference: "2024 OPC Sections 305.3 & 706.3 (OAC 4101:3-3-01 / 3-7-01)",
      diagram: {
        template: "building-drain",
        title: "Ohio Foundation Wall Penetration & Fitting Joint Check",
        subtitle: "2024 Ohio Plumbing Code Sections 305.3 & 706.3",
        params: {
          showSleeve: true,
          jointInsideWall: true,
          loadLabel: "4-in. Drain Through Concrete Wall",
          sleeveLabel: "Joint Located Inside Wall Sleeve?",
          sleeveSolved: "VIOLATION: No Joints in Wall + Sleeve >= 2 Sizes Larger"
        },
        solutionLabels: ["Ohio 706.3/305.3: No Joints Inside Wall; Sleeve 2 Sizes Larger"]
      }
    },
    {
      id: 219,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio §301.6 Sump Pump DFU Exclusion (Oct 2025)",
      codeEdition: "2024 OPC (OAC 4101:3-7-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-7-01 Section 709.3 (Oct 15, 2025 update) exempts §301.6 elevator/clear-water sump pump DFUs from building drain sizing.",
      difficulty: "advanced",
      tags: ["isometric", "ohio-amendment", "sump-pump", "dfu", "section-709.3"],
      question: "The isometric shows an Ohio commercial building drain carrying 150 DFU from gravity sanitary fixtures plus a 30 GPM §301.6 clear-water/elevator sump pump discharge (60 DFU at 2 DFU/GPM under base IPC 709.3). Under the Ohio Plumbing Code (OAC 4101:3-7-01 Section 709.3), what total DFU load sizes the gravity building drain?",
      options: [
        "150 DFU — Ohio §709.3 excludes sump pump DFUs from drain sizing",
        "180 DFU — only 1 DFU per GPM applies to sump pump discharges",
        "210 DFU — 150 DFU gravity plus 60 DFU sump load must be summed",
        "240 DFU — sump pumps automatically double the gravity fixture load"
      ],
      correct: 0,
      explanation: "Under Ohio Plumbing Code OAC 4101:3-7-01 Section 709.3 (including the Oct 15, 2025 BBS update), the GPM-to-DFU rule (2 DFU/GPM) does NOT apply to §301.6 / clear-water sump pump discharges for building drain sizing (unlike sanitary sewage ejectors serving plumbing fixtures under §712). Thus the building drain is sized on the 150 DFU gravity load (allowing a 4-in. pipe at 1/4 in/ft rather than 5 in.).",
      reference: "2024 OPC Section 709.3 (OAC 4101:3-7-01)",
      diagram: {
        template: "building-drain",
        title: "Ohio Building Drain Sizing with §301.6 Sump Pump",
        subtitle: "2024 Ohio Plumbing Code Section 709.3 (OAC 4101:3-7-01)",
        params: {
          showSump: true,
          loadLabel: "Gravity Fixtures = 150 DFU",
          sumpLabel: "30 GPM Clear-Water Sump (Base IPC = 60 DFU)",
          slope: "1/4 in/ft",
          targetLabel: "Ohio Building Drain Design Load: ?",
          solvedLabel: "150 DFU (Ohio 709.3 Excludes Sump DFU)"
        },
        solutionLabels: ["Ohio 709.3 Excludes Sump Pump DFU -> Design Load = 150 DFU"]
      }
    },
    {
      id: 220,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Fixture-to-Trap Distance Limits",
      codeEdition: "2024 OPC (OAC 4101:3-10-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-10-01 adds Sections 1002.1.1 (vertical <= 24 in.) and 1002.1.2 (horizontal <= 30 in.).",
      difficulty: "core",
      tags: ["isometric", "ohio-amendment", "traps", "section-1002.1.1", "section-1002.1.2"],
      question: "The isometric details a commercial sink tailpiece dropping 28 inches vertically from the sink outlet to the trap weir (after offsetting 20 inches horizontally). Under Ohio-added Sections 1002.1.1 and 1002.1.2 (OAC 4101:3-10-01), what are the maximum permitted vertical and horizontal distances from a fixture outlet to its trap?",
      options: [
        "30 inches vertical max; 36 inches horizontal max",
        "42 inches vertical max; 48 inches horizontal max",
        "12 inches vertical max; 18 inches horizontal max",
        "24 inches vertical max; 30 inches horizontal max"
      ],
      correct: 3,
      explanation: "Ohio Plumbing Code OAC 4101:3-10-01 adds Section 1002.1.1 (limiting the vertical distance from the fixture outlet to the trap weir to not more than 24 inches, except clothes washer standpipes per 802.4.3) and Section 1002.1.2 (limiting the horizontal centerline distance from fixture outlet to trap inlet to not more than 30 inches). Thus a 28-inch vertical drop violates Section 1002.1.1.",
      reference: "2024 OPC Sections 1002.1.1 & 1002.1.2 (OAC 4101:3-10-01)",
      diagram: {
        template: "trap-arm",
        title: "Ohio Fixture Outlet-to-Trap Distance Check",
        subtitle: "2024 Ohio Plumbing Code Sections 1002.1.1 & 1002.1.2",
        params: {
          fixtureType: "sink",
          violation: true,
          showFixtureOffsets: true,
          offsetLabel: "Shown: 28 in. Vertical Drop | 20 in. Horiz.",
          pipeLabel: "Trap Arm = 4 ft",
          targetLabel: "Ohio Max Vertical / Horiz. to Trap: ?",
          solvedLabel: "VIOLATION: Max 24 in. Vertical / 30 in. Horiz."
        },
        solutionLabels: ["Ohio 1002.1.1/1.2: Max 24 in. Vert & 30 in. Horiz to Trap"]
      }
    },
    {
      id: 221,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Residential Garage Floor Drain Trap Seal Exception",
      codeEdition: "2024 OPC (OAC 4101:3-10-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-10-01 Section 1002.4.1 adds an exception exempting garage floor drains in 1-, 2-, and 3-family dwellings from trap seal protection.",
      difficulty: "core",
      tags: ["isometric", "ohio-amendment", "floor-drain", "trap-primer", "section-1002.4.1"],
      question: "The isometric shows a floor drain inside an attached garage of a single-family Ohio residence with NO trap-seal primer or barrier device installed. Under Ohio Plumbing Code Section 1002.4.1, is this compliant?",
      options: [
        "Yes — Ohio exempts 1–3 family garage floor drains",
        "No — garage floor drains require an ASSE 1072 barrier",
        "Yes — only if the trap seal depth is 6 inches deep",
        "No — all floor drains everywhere require a trap primer"
      ],
      correct: 0,
      explanation: "While base 2021 IPC Section 1002.4.1 requires trap seal protection (primers or barrier devices) on floor drains subject to evaporation, Ohio OAC 4101:3-10-01 adds an explicit exception: 'Trap seal protection is not required in garage floor drains in one-, two-, and three-family dwellings.'",
      reference: "2024 OPC Section 1002.4.1 (OAC 4101:3-10-01)",
      diagram: {
        template: "trap-arm",
        title: "Ohio 1-Family Garage Floor Drain Trap Seal Check",
        subtitle: "2024 Ohio Plumbing Code Section 1002.4.1 Exception",
        params: {
          fixtureType: "fd",
          sealLabel: "Garage Floor Drain (No Primer)",
          pipeLabel: "2-in. Trap & Drain",
          targetLabel: "Ohio 1-3 Family Trap Primer Req.: ?",
          solvedLabel: "COMPLIANT: Exempt in 1-3 Family Garage Floor Drains"
        },
        solutionLabels: ["Ohio 1002.4.1 Exempts 1-3 Family Garage Floor Drains"]
      }
    },
    {
      id: 222,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Promenade/Occupiable Roof Vent Terminal",
      codeEdition: "2024 OPC (OAC 4101:3-9-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-9-01 amends Section 903.1.2 to require 7 ft extension for roofs used as promenade/assembly or within 10 ft of the occupiable area.",
      difficulty: "core",
      tags: ["isometric", "ohio-amendment", "vent-terminal", "section-903.1.2"],
      question: "The isometric shows an open vent terminal ending 5 feet above an occupied rooftop assembly deck and 8 feet horizontally from the occupiable seating area. Under Ohio Plumbing Code Section 903.1.2, what minimum vertical height above the roof is required?",
      options: [
        "12 inches",
        "3 feet",
        "6 feet",
        "7 feet"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and Ohio Plumbing Code OAC 4101:3-9-01 Section 903.1.2 (which adds 'within 10 feet of the occupiable area'), open vent pipes terminating through roofs used for assembly or as a promenade, observation deck, sunbathing deck, or similar purpose—or within 10 feet of the occupiable area—must extend not less than 7 feet above the roof.",
      reference: "2024 OPC Section 903.1.2 (OAC 4101:3-9-01)",
      diagram: {
        template: "vent-elevation",
        title: "Ohio Promenade / Occupiable Roof Vent Terminal",
        subtitle: "2024 Ohio Plumbing Code Section 903.1.2",
        params: {
          mode: "roof-ext",
          fixtureType: "lav",
          targetLabel: "Within 10 ft of Occupiable Deck -> Min Height: ?",
          solvedLabel: "7 ft Minimum Above Occupiable Roof (903.1.2)"
        },
        solutionLabels: ["Ohio 903.1.2: >= 7 ft Above Roof Within 10 ft of Occupiable Area"]
      }
    },
    {
      id: 223,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Frost Closure Vent Enlargement Inside Thermal Envelope",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 903.2 frost closure rules are adopted unmodified in 2024 OPC (applicable in cold Ohio climate zones <= 0°F design temp).",
      difficulty: "core",
      tags: ["isometric", "frost-closure", "vent-terminal", "section-903.2"],
      question: "In an Ohio county where the 97.5% winter outdoor design temperature is 0°F or less, the isometric shows a 1-1/2 inch vent stack penetrating the roof. Under IPC Section 903.2, to what minimum size must the vent be increased, and where must the enlargement occur?",
      options: [
        "2 inches minimum, increased at the roof flashing",
        "3 inches minimum, increased 6 inches above the roof surface",
        "4 inches minimum, increased at the basement stack base",
        "3 inches minimum, increased at least 1 foot inside the thermal envelope of the building"
      ],
      correct: 3,
      explanation: "Per IPC / OPC Section 903.2 (Frost closure), where the 97.5-percent outdoor design temperature is 0°F (-18°C) or less, vent extensions through a roof or wall shall be not less than 3 inches in diameter, and any size increase shall be made not less than 1 foot (305 mm) inside the thermal envelope of the building.",
      reference: "IPC / OPC Section 903.2",
      diagram: {
        template: "vent-elevation",
        title: "Cold-Climate Frost Closure Vent Enlargement",
        subtitle: "2024 OPC / 2021 IPC Section 903.2 (Design Temp <= 0°F)",
        params: {
          mode: "roof-ext",
          fixtureType: "lav",
          targetLabel: "Frost-Closure Min Size & Transition: ?",
          solvedLabel: ">= 3 in. Min, Increased >= 1 ft Inside Thermal Envelope"
        },
        solutionLabels: ["Frost Closure: >= 3 in. Terminal, Transition >= 1 ft Inside Envelope"]
      }
    },
    {
      id: 224,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Water Service & Building Sewer Trench Separation",
      codeEdition: "2024 OPC (OAC 4101:3-6-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-6-01 Section 603.2 establishes Ohio's 5-foot undisturbed/compacted earth separation rule (with Table 702.2 / elevation / sleeving exceptions).",
      difficulty: "advanced",
      tags: ["isometric", "ohio-amendment", "water-service", "building-sewer", "section-603.2"],
      question: "The isometric shows a potable water service pipe and a non-Table-702.2 sanitary building sewer laid side-by-side at equal elevation in the same trench, spaced 3 feet apart horizontally with no sleeve. Under Ohio Plumbing Code Section 603.2, what minimum horizontal separation of undisturbed or compacted earth is required?",
      options: [
        "12 inches",
        "2 feet",
        "5 feet",
        "10 feet"
      ],
      correct: 2,
      explanation: "Under Ohio Plumbing Code OAC 4101:3-6-01 Section 603.2, water service piping and building sewers must be separated by at least 5 feet of undisturbed or compacted earth, unless specific code exceptions are met (such as using approved Table 702.2 sewer materials, placing the water pipe on a solid shelf at least 12 inches above the top of the sewer, or sleeving per code).",
      reference: "2024 OPC Section 603.2 (OAC 4101:3-6-01)",
      diagram: {
        template: "trench-separation",
        title: "Ohio Water Service vs. Building Sewer Trench Separation",
        subtitle: "2024 Ohio Plumbing Code Section 603.2",
        params: {
          waterLabel: "Potable Water Service",
          sewerLabel: "Non-Table 702.2 Sanitary Sewer",
          spacingLabel: "Equal Elevation — 3 ft Spacing (No Sleeve)",
          loadLabel: "Equal Elevation Trench (3 ft Spacing, No Sleeve)",
          violation: true,
          targetLabel: "Min Undisturbed/Compacted Earth Separation: ?",
          solvedLabel: "VIOLATION: Needs >= 5 ft Separation (Ohio 603.2)"
        },
        solutionLabels: ["Ohio 603.2 Requires 5 ft Separation (Unless Exception Met)"]
      }
    },
    {
      id: 225,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Ohio Commercial vs. Residential Sewage Ejector Valves",
      codeEdition: "2024 OPC (OAC 4101:3-7-01)",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-7-01 Section 712.2 retains check valve + full-open valve for commercial OPC buildings while exempting RCO 1-, 2-, and 3-family dwellings to check-valve only.",
      difficulty: "core",
      tags: ["isometric", "ohio-amendment", "sewage-ejector", "valves", "section-712.2"],
      question: "The isometric shows the 2-inch discharge line from a commercial office building's sewage ejector basin equipped with a check valve ONLY (no shutoff valve). Under Ohio Plumbing Code Section 712.2, is this compliant?",
      options: [
        "Yes — Ohio exempts all buildings from ejector shutoff valves",
        "No — commercial ejectors require both check + full-open valve",
        "Yes — provided the sump basin is at least 18 inches wide",
        "No — check valves are prohibited on sewage ejector lines"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Section 712.2, sewage pump and ejector discharge piping must be equipped with BOTH a check valve and a full-open (gate or ball) valve located on the discharge side of the check valve. Ohio OAC 4101:3-7-01 adds an exception allowing check-valve-only installations ONLY where the Residential Code of Ohio (1-, 2-, and 3-family dwellings) applies.",
      reference: "2024 OPC Section 712.2 (OAC 4101:3-7-01)",
      diagram: {
        template: "building-drain",
        title: "Commercial Sewage Ejector Discharge Valve Check",
        subtitle: "2024 Ohio Plumbing Code Section 712.2 (OAC 4101:3-7-01)",
        params: {
          showSump: true,
          violation: true,
          loadLabel: "Commercial Sanitary Drain",
          sumpLabel: "Commercial Ejector (Check Valve Only Shown)",
          targetLabel: "Commercial Ejector Valve Rule: ?",
          solvedLabel: "VIOLATION: Needs Check Valve + Full-Open Valve"
        },
        solutionLabels: ["Commercial OPC 712.2 Requires Check + Full-Open Valve"]
      }
    }
  ];

  _root.QUESTION_BANKS.isometrics = isometrics;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = isometrics;
  }
})();
