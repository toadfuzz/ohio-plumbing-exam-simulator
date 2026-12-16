// Ohio Contractor Plumbing Exam Simulator — Core Question Bank Part 2 (IDs 51-100)
// Aligned with 2024 Ohio Plumbing Code (OAC 4101:3, effective March 1, 2024 / Oct 15, 2025 updates) & 2021/2024 IPC
// Categories in Part 2: Drainage, Waste & Vents (18 of 24: id 51-68), Indirect Waste (3: id 69-71),
// Roof Drain Piping (4: id 72-75), Specialty Plumbing (5: id 76-80), Isometric Analysis (20: id 81-100)

(function () {
  const _root = typeof window !== "undefined" ? window : globalThis;
  _root.QUESTION_BANKS = _root.QUESTION_BANKS || {};

  const core2 = [
    // ============================================================
    // CATEGORY 5 (cont.): DRAINAGE, WASTE & VENTS (18 questions: id 51-68)
    // ============================================================
    {
      id: 51,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Trap Seal Depth",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1002.4 liquid seal depth (2 to 4 inches) is adopted unmodified in OAC 4101:3-10-01; Ohio adds 1002.1.1/1002.1.2 fixture-to-trap distance caps.",
      difficulty: "foundational",
      tags: ["traps", "trap-seal", "chapter-10", "section-1002.4"],
      question: "Under IPC Section 1002.4, standard fixture traps must maintain a liquid trap seal within what depth range (unless deeper for special accessible designs)?",
      options: [
        "2 inches to 4 inches",
        "1 inch to 3 inches",
        "3 inches to 6 inches",
        "4 inches to 8 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Section 1002.4, each fixture trap shall have a liquid seal of not less than 2 inches (51 mm) and not more than 4 inches (102 mm), or deeper for special designs relating to accessible fixtures.",
      reference: "IPC / OPC Section 1002.4"
    },
    {
      id: 52,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Trap Arm Maximum Length",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 909.1 (Fixture Vents) is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "foundational",
      tags: ["vents", "trap-arm", "table-909.1"],
      question: "According to IPC Table 909.1, what is the maximum developed distance from a 1-1/2 inch fixture trap (at 1/4-inch per foot slope) to its vent?",
      options: [
        "6 feet",
        "8 feet",
        "3 feet 6 inches",
        "5 feet"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 909.1 (formerly Table 906.1 in 2009 IPC), the maximum distance from a 1-1/2 inch fixture trap to its vent at 1/4-inch per foot slope is 6 feet. Section 909.2 specifies measuring along the centerline from the trap weir to the inner edge of the vent opening.",
      reference: "IPC / OPC Table 909.1 & Section 909.2"
    },
    {
      id: 53,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Trap Arm Maximum Length",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 909.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "foundational",
      tags: ["vents", "trap-arm", "table-909.1"],
      question: "According to IPC Table 909.1, what is the maximum developed distance from a 2-inch fixture trap (at 1/4-inch per foot slope) to its vent?",
      options: [
        "5 feet",
        "6 feet",
        "8 feet",
        "10 feet"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Table 909.1, the maximum developed length of a 2-inch trap arm at 1/4-inch per foot slope is 8 feet, measured from the trap weir to the inner edge of the vent connection per Section 909.2.",
      reference: "IPC / OPC Table 909.1 & Section 909.2"
    },
    {
      id: 54,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Wet Venting Scope",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["wet-vent", "bathroom-group", "section-912.1"],
      question: "Under IPC Section 912.1, a horizontal or vertical wet vent is permitted to vent which combination of fixtures?",
      options: [
        "Commercial kitchen sinks and grease interceptors only",
        "Floor drains and industrial process equipment only",
        "Any fixture in a commercial or residential building",
        "Any combination of fixtures within one or two bathroom groups located on the same floor level"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 912.1 (Wet Venting), any combination of fixtures within two bathroom groups located on the same floor level is permitted to be vented by a horizontal or vertical wet vent. Fixtures outside the bathroom group(s) must discharge downstream of the horizontal wet-vented branch.",
      reference: "IPC / OPC Section 912.1"
    },
    {
      id: 55,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Wet Vent Minimum Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.3 and Table 912.3 are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["wet-vent", "water-closet", "table-912.3"],
      question: "What is the minimum nominal pipe size for a wet vent that serves a water closet?",
      options: [
        "2 inches",
        "1-1/2 inches",
        "3 inches",
        "4 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 912.3, a 1-1/2 inch wet vent is limited to 1 DFU, whereas a 2-inch wet vent serves up to 4 DFU. A 2-inch wet vent segment upstream of a water closet can carry a lavatory (1 DFU) and bathtub or shower (2 DFU) totaling 3 DFU while venting the downstream water closet (connected to a minimum 3-inch drain).",
      reference: "IPC / OPC Section 912.3 & Table 912.3"
    },
    {
      id: 56,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Circuit Venting",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Sections 914.1 and 914.2 are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["circuit-vent", "battery", "section-914.1", "section-914.2"],
      question: "A circuit vent is permitted to serve how many fixtures connected in a battery on a horizontal branch drain?",
      options: [
        "1 to 4 fixtures",
        "Up to 16 fixtures",
        "An unlimited number of fixtures",
        "2 to 8 fixtures maximum on a horizontal branch"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 202 and Section 914.1, a circuit vent serves a battery of two to not more than eight trapped fixtures connected to a uniformly sized horizontal branch drain. Per Section 914.2, the circuit vent must connect between the two most upstream fixture drains.",
      reference: "IPC / OPC Sections 914.1 & 914.2"
    },
    {
      id: 57,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Fittings at Stack Base",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-7-01 Section 706.3 retains IPC Table 706.3 and adds that drainage fitting joints shall not occur within an exterior foundation wall assembly.",
      difficulty: "core",
      tags: ["fittings", "stack-base", "table-706.3", "ohio-amendment"],
      question: "Where a vertical 4-inch soil stack transitions to a horizontal building drain at the base of the stack, which fitting is compliant?",
      options: [
        "A standard sanitary tee on its back",
        "A long-sweep 1/4 bend or combination wye and 1/8 bend",
        "A standard 90-degree quarter bend",
        "A double sanitary tee"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Table 706.3, vertical-to-horizontal transitions on piping larger than 2 inches require a long-sweep 1/4 bend, combination wye and 1/8 bend, wye, or short sweep (3 inches and larger per Footnote b). Sanitary tees and standard quarter bends (>2 inches) are prohibited at this transition. (Ohio 4101:3-7-01 §706.3 also prohibits drainage fitting joints inside exterior foundation wall assemblies.)",
      reference: "IPC / OPC Section 706.3 & Table 706.3"
    },
    {
      id: 58,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Building Sewer Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "While Table 710.1(1) establishes DFU capacities, OAC 4101:3-7-01 Section 701.2 / ORC 3781.03 also coordinates building sewer authority with the local sewer purveyor.",
      difficulty: "core",
      tags: ["building-sewer", "dfu", "table-710.1(1)"],
      question: "According to IPC Table 710.1(1), what is the minimum size building sewer for a building with 200 total DFU at a 1/8-inch per foot slope?",
      options: [
        "3 inches",
        "4 inches",
        "5 inches",
        "6 inches"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(1) (Building Drains and Sewers), at a 1/8-inch per foot slope a 4-inch pipe serves up to 180 DFU and a 5-inch pipe serves up to 390 DFU. Since 200 DFU exceeds 180 DFU, a 5-inch building sewer is required.",
      reference: "IPC / OPC Table 710.1(1)"
    },
    {
      id: 59,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Grease Interceptor Upstream Slope",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 704.1 and Table 704.1 are adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "advanced",
      tags: ["slope", "grease-interceptor", "section-704.1"],
      question: "Under IPC Section 704.1, horizontal drainage piping located upstream of a grease interceptor must maintain what minimum slope regardless of pipe diameter?",
      options: [
        "1/16 inch per foot",
        "1/8 inch per foot",
        "1/4 inch per foot",
        "1/2 inch per foot"
      ],
      correct: 2,
      explanation: "Although IPC Table 704.1 normally permits 1/8 inch per foot for 3-inch to 6-inch pipes and 1/16 inch per foot for 8-inch and larger pipes (with 1/4 inch per foot required for 2-1/2 inches and smaller), Section 704.1 specifically mandates a minimum slope of 1/4 inch per foot for all horizontal drainage piping upstream of a grease interceptor to prevent grease solidification in the line.",
      reference: "IPC / OPC Section 704.1 & Table 704.1"
    },
    {
      id: 60,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Combination Waste and Vent",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 915.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["combination-waste-vent", "fixtures", "section-915.1"],
      question: "Under IPC Section 915.1, a combination waste and vent system is permitted to serve which of the following fixture groups?",
      options: [
        "Water closets and residential bidets",
        "Urinals, bidets, and hospital clinical sinks",
        "All fixtures in a residential bathroom group",
        "Floor drains, sinks, lavatories, and drinking fountains"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 915.1 (formerly Section 912.1), a combination waste and vent system shall not serve fixtures other than floor drains, sinks, lavatories, and drinking fountains, and shall not receive the discharge from a clinical sink.",
      reference: "IPC / OPC Section 915.1"
    },
    {
      id: 61,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Sewage Sump Pit Dimensions",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "Section 712.3.2 dimensions are unmodified; OAC 4101:3-7-01 Section 712.2 adds an exception requiring only a check valve on ejector discharge where the Residential Code of Ohio applies.",
      difficulty: "core",
      tags: ["sump", "ejector", "section-712.3.2"],
      question: "Per IPC Section 712.3.2, unless otherwise approved, a sewage sump pit must have what minimum diameter and depth?",
      options: [
        "12 inches in diameter and 18 inches in depth",
        "18 inches in diameter and 24 inches in depth",
        "24 inches in diameter and 30 inches in depth",
        "30 inches in diameter and 36 inches in depth"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 712.3.2, the sump pit shall be not less than 18 inches (457 mm) in diameter and not less than 24 inches (610 mm) in depth, unless otherwise approved, and must be fitted with a gas-tight removable cover and vented per Chapter 9.",
      reference: "IPC / OPC Section 712.3.2"
    },
    {
      id: 62,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Multi-Interval Drainage Stack Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "advanced",
      tags: ["stacks", "branch-intervals", "dfu", "table-710.1(2)"],
      question: "According to IPC Table 710.1(2), a 3-inch vertical drainage stack with greater than 3 branch intervals can serve a maximum total of how many DFU?",
      options: [
        "48 DFU",
        "240 DFU",
        "20 DFU",
        "72 DFU"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(2), a 3-inch vertical stack with 3 branch intervals or less is limited to 48 DFU total, whereas a 3-inch stack having greater than 3 branch intervals may serve up to 72 DFU total (still capped at 20 DFU discharging into any single branch interval).",
      reference: "IPC / OPC Table 710.1(2)"
    },
    {
      id: 63,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Vent Fittings Above Flood Level Rim",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Sections 905.4 and 905.5 are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["vents", "fittings", "flood-level-rim", "section-905.4"],
      question: "At least 6 inches above the flood level rim of the highest fixture served, what type of fittings may be used to change direction on a dry vent pipe?",
      options: [
        "Only long-sweep drainage fittings",
        "Any approved drainage fitting or vent fitting",
        "Only sanitary tees with the side inlet pointing downward",
        "Only 45-degree wye fittings"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Sections 905.4 and 905.5, dry vents must rise vertically to at least 6 inches above the flood level rim of the highest fixture served before offsetting horizontally or connecting to a vent stack/stack vent. Above that 6-inch elevation, approved vent fittings or drainage fittings may be used because the pipe conveys air only.",
      reference: "IPC / OPC Sections 905.4 & 905.5"
    },
    {
      id: 64,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Shower Minimum Trap Size",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 shower trap sizing (1-1/2 in. for <= 5.7 gpm) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["shower", "trap-size", "table-709.1"],
      question: "According to IPC Table 709.1, what is the minimum trap size for a standard shower having a total flow rate of 5.7 GPM or less?",
      options: [
        "1-1/2 inches",
        "2 inches",
        "3 inches",
        "1-1/4 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 709.1, a shower with a total flow rate of 5.7 gpm or less is rated at 2 DFU and requires a minimum trap size of 1-1/2 inches. Higher-flow showers require larger minimum traps: > 5.7 to 12.3 gpm = 2 inches (3 DFU), > 12.3 to 25.8 gpm = 3 inches (5 DFU), and > 25.8 to 55.6 gpm = 4 inches (6 DFU).",
      reference: "IPC / OPC Table 709.1"
    },
    {
      id: 65,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "High-Rise Stack Relief Vents",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 908.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["relief-vent", "high-rise", "section-908.1"],
      question: "Under IPC Section 908.1, when are relief vents required along a soil or waste stack in a multi-story building?",
      options: [
        "Whenever any fixture sits >20 feet from a vent",
        "At every second floor on all multi-story stacks",
        "Every 10th branch interval from the top on stacks >10 intervals",
        "On every commercial building exceeding 3 stories"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Section 908.1 (formerly Section 914.1 in 2009 IPC), soil and waste stacks in buildings having more than 10 branch intervals shall be provided with a relief vent at each 10th interval installed, starting with the top floor, connecting the drainage stack and vent stack.",
      reference: "IPC / OPC Section 908.1"
    },
    {
      id: 66,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Vent Developed Length Measurement",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 906.3 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["vents", "developed-length", "section-906.3"],
      question: "Per IPC Section 906.3, how is the developed length of an individual, branch, circuit, or relief vent measured?",
      options: [
        "From the fixture outlet tailpiece to the building drain",
        "From the farthest drain tie-in to the vent stack, stack vent, or terminal",
        "From the building drain cleanout to the roof flashing",
        "From the trap weir to the fixture supply stop valve"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 906.3 (formerly Section 916.3), the developed length of individual, branch, circuit, and relief vents is measured from the farthest point of vent connection to the drainage system to the point of connection to the vent stack, stack vent, or termination outside of the building. (The distance from the trap weir to the vent connection is the trap arm under Table 909.1.)",
      reference: "IPC / OPC Section 906.3"
    },
    {
      id: 67,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Stack Vent Sizing Table",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 906.1 and Table 906.1 are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "advanced",
      tags: ["vents", "stack-vent", "table-906.1"],
      question: "Using IPC Table 906.1, a 3-inch soil stack carries 53 DFU and its vent stack has a developed length of 50 feet. What is the minimum required vent stack diameter?",
      options: [
        "1-1/2 inches",
        "2-1/2 inches",
        "1-1/4 inches",
        "2 inches"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 906.1 (Size and Developed Length of Stack Vents and Vent Stacks), on the row for a 3-inch stack carrying 53 DFU, a 1-1/2 inch vent is permitted up to 27 feet, whereas a 2-inch vent is permitted up to 94 feet. Because 50 feet exceeds 27 feet (and falls within 94 feet), a 2-inch vent is required (also meeting the 1/2-drain-diameter rule).",
      reference: "IPC / OPC Section 906.1 & Table 906.1"
    },
    {
      id: 68,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Island Fixture Venting",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 916.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "foundational",
      tags: ["island-vent", "loop-vent", "section-916.1"],
      question: "Under IPC Section 916.1, island fixture venting (using a below-floor foot vent loop) is expressly permitted for which fixtures?",
      options: [
        "Water closets and urinals in open-floor restrooms",
        "Sinks and lavatories installed on islands or away from partition walls",
        "Residential bathtubs and floor drains",
        "Any fixture on the top floor of a building"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 916.1 (formerly Section 909.1), island fixture venting is restricted to sinks and lavatories where conventional vertical wall venting above the flood level rim is unavailable. The vent loops as high as possible beneath the counter/drainboard before dropping under the floor with an accessible cleanout and a foot vent rising to the nearest wall.",
      reference: "IPC / OPC Section 916.1"
    },

    // ============================================================
    // CATEGORY 6: INDIRECT WASTE (3 questions: id 69-71)
    // ============================================================
    {
      id: 69,
      track: "ocilb-trade",
      category: "Indirect Waste",
      subtopic: "Indirect Waste Air Gap",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 802.3.1 is adopted unmodified in 2024 OPC (OAC 4101:3-8-01).",
      difficulty: "foundational",
      tags: ["indirect-waste", "air-gap", "section-802.3.1"],
      question: "Under IPC Section 802.3.1, the air gap between an indirect waste pipe and the flood level rim of the waste receptor must be at least how many times the effective opening of the indirect waste pipe?",
      options: [
        "Four times the effective opening",
        "One time the effective opening",
        "Three times the effective opening",
        "Two times the effective opening"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 802.3.1, the air gap between an indirect waste pipe and the flood level rim of the waste receptor shall be not less than twice the effective opening of the indirect waste pipe. (Potable water supply air gaps with minimum 1-inch clearances are governed separately by Table 608.16.1.)",
      reference: "IPC / OPC Section 802.3.1"
    },
    {
      id: 70,
      track: "ocilb-trade",
      category: "Indirect Waste",
      subtopic: "Food-Handling Equipment Discharge",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-8-01 retains 802.1.1 food-handling air gap rules while adding an 802.1 exception for direct-connected healthcare equipment per manufacturer instructions and Ohio-specific 802.1.8 air-break rules.",
      difficulty: "foundational",
      tags: ["indirect-waste", "food-handling", "air-gap", "section-802.1.1"],
      question: "Under IPC Section 802.1.1, equipment and fixtures used for the storage, preparation, and handling of food must discharge into the building drainage system through what type of connection?",
      options: [
        "A direct connection to the sanitary sewer",
        "An indirect waste pipe by means of an air gap to an approved waste receptor",
        "A direct connection to a grease interceptor without an air gap",
        "A sealed holding tank only"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 802.1.1, food-handling equipment and fixtures (such as commercial ice machines, steam tables, and prep sinks) must discharge through an indirect waste pipe by means of an air gap to an approved waste receptor (and each well of a multiple-compartment sink must discharge independently).",
      reference: "IPC / OPC Section 802.1.1"
    },
    {
      id: 71,
      track: "ocilb-trade",
      category: "Indirect Waste",
      subtopic: "Clothes Washer Standpipe Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-8-01 modifies Section 802.4 (standpipe access) while retaining IPC 406.2 (2-in. trap/drain) and 802.4.3 (18-42 in. height).",
      difficulty: "core",
      tags: ["standpipe", "clothes-washer", "section-406.2", "section-802.4.3"],
      question: "What is the minimum nominal diameter required for the trap and fixture drain serving an automatic clothes washer standpipe receptor?",
      options: [
        "2 inches",
        "1-1/2 inches",
        "3 inches",
        "4 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Section 406.2 and Table 709.1 Footnote g, the trap and fixture drain for an automatic clothes washer standpipe shall be not less than 2 inches in diameter and must connect to a 3-inch or larger fixture branch or stack. Per Section 802.4.3, the standpipe must extend 18 to 42 inches above the trap weir.",
      reference: "IPC / OPC Section 406.2 & Section 802.4.3"
    },

    // ============================================================
    // CATEGORY 7: ROOF DRAIN PIPING (4 questions: id 72-75)
    // ============================================================
    {
      id: 72,
      track: "ocilb-trade",
      category: "Roof Drain Piping",
      subtopic: "Horizontal Storm Drain Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "Table 1106.2 is adopted in 2024 OPC; OAC 4101:3-11-01 deletes Table 1102.4 (building storm sewer pipe) and adds 1113.1.5 water-powered sump limits.",
      difficulty: "core",
      tags: ["storm-drain", "gpm", "table-1106.2"],
      question: "According to IPC Table 1106.2, what is the maximum stormwater flow capacity (in GPM) of a 4-inch horizontal building storm drain sloped at 1/4 inch per foot?",
      options: [
        "115 GPM",
        "163 GPM",
        "180 GPM",
        "231 GPM"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Table 1106.2 (Storm Drain Pipe Sizing), a 4-inch horizontal storm drain handles 81 GPM at 1/16 in/ft, 115 GPM at 1/8 in/ft, 163 GPM at 1/4 in/ft, and 231 GPM at 1/2 in/ft (while a 4-inch vertical storm drain handles 180 GPM).",
      reference: "IPC / OPC Table 1106.2"
    },
    {
      id: 73,
      track: "ocilb-trade",
      category: "Roof Drain Piping",
      subtopic: "Ohio Design Rainfall Rate",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "Ohio does not adopt informative Appendix B as mandatory law; designers use Figures 1106.1(1)-(5) or approved local weather data (major Ohio cities fall near 2.6 to 2.9 in/hr).",
      difficulty: "foundational",
      tags: ["storm-drain", "rainfall-rate", "ohio", "section-1106.1"],
      question: "When sizing roof drains in Ohio using the 100-year, 1-hour rainfall map (IPC Figures 1106.1(1)–(5)), the design rainfall rate across Ohio is closest to which whole-number value?",
      options: [
        "4 inches per hour",
        "1 inch per hour",
        "2 inches per hour",
        "3 inches per hour"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 1106.1 and Figures 1106.1(1)–(5), storm drainage is sized using the 100-year, 1-hour rainfall rate (or approved local weather data). Informative Appendix B lists major Ohio cities between 2.6 and 2.9 inches per hour (Cleveland 2.6, Columbus 2.8, Toledo 2.8, Cincinnati 2.9), making 3 inches per hour the closest standard whole-inch design figure.",
      reference: "IPC / OPC Section 1106.1 & Figures 1106.1(1)-(5)"
    },
    {
      id: 74,
      track: "ocilb-trade",
      category: "Roof Drain Piping",
      subtopic: "Secondary Emergency Roof Drainage",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Sections 1108.1–1108.3 are adopted unmodified in 2024 OPC (OAC 4101:3-11-01).",
      difficulty: "core",
      tags: ["secondary-roof-drain", "overflow", "section-1108.1", "section-1108.3"],
      question: "Secondary (emergency) roof drainage is required where roof perimeter construction can entrap water if primary drains block. How must the secondary system be sized?",
      options: [
        "For 25% of the primary drainage system capacity",
        "For 50% of the primary drainage system capacity",
        "At the full primary rainfall rate, ignoring primary drain flow",
        "For double the primary drainage system capacity"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Sections 1108.1 and 1108.3 (formerly Section 1107), secondary (emergency) roof drain systems must be sized in accordance with Section 1106 based on the same rainfall rate for which the primary system is sized, without crediting water flow through the primary system.",
      reference: "IPC / OPC Sections 1108.1 & 1108.3"
    },
    {
      id: 75,
      track: "ocilb-trade",
      category: "Roof Drain Piping",
      subtopic: "Vertical Leader Roof Area Calculation",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1106.1 equation and Table 1106.3 (GPM) are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["roof-drain", "leader", "gpm", "table-1106.3"],
      question: "Using IPC Table 1106.3 (4-inch circular vertical leader = 192 GPM) and Section 1106.2.1 (GPM = 0.0104 × R × A), approximately how many square feet of horizontally projected roof area can a 4-inch vertical leader drain at a 3-inch per hour rainfall rate?",
      options: [
        "2,950 square feet",
        "4,600 square feet",
        "6,154 square feet",
        "8,650 square feet"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Table 1106.3, a 4-inch circular vertical leader has a maximum capacity of 192 GPM. Solving Section 1106.2.1 Equation 11-1 (A = GPM / [0.0104 × R]) at R = 3 in/hr gives 192 / (0.0104 × 3) = 192 / 0.0312 ≈ 6,154 square feet.",
      reference: "IPC / OPC Section 1106.2.1 & Table 1106.3"
    },

    // ============================================================
    // CATEGORY 8: SPECIALTY PLUMBING (5 questions: id 76-80)
    // ============================================================
    {
      id: 76,
      track: "ocilb-trade",
      category: "Specialty Plumbing",
      subtopic: "Grease Interceptor Applicability",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-10-01 amends Section 1003.1 to trigger interceptors 'Where required by the local sewer purveyor or as otherwise required in this section' and adds 1003.1.1 (Ohio EPA / ORC 6111.44–6111.45).",
      difficulty: "foundational",
      tags: ["grease-interceptor", "ohio-amendment", "section-1003.3.1"],
      question: "Under IPC Section 1003.3.1 and Ohio Plumbing Code Section 1003.1, grease interceptors are required for which of the following facilities?",
      options: [
        "Commercial restaurants and food prep facilities (per purveyor)",
        "Typical commercial office building restrooms",
        "Single-family residential dwelling kitchens",
        "Standard medical exam rooms with lavatories only"
      ],
      correct: 0,
      explanation: "Per 2021 IPC Section 1003.3.1, grease interceptors are required at commercial food preparation establishments to collect grease-laden waste (Section 1003.3.4 exempts individual dwelling units). In Ohio, OAC 4101:3-10-01 modifies Section 1003.1 to specify 'Where required by the local sewer purveyor or as otherwise required in this section' and adds Section 1003.1.1 for Ohio EPA rules.",
      reference: "IPC / OPC Sections 1003.1, 1003.3.1 & 1003.3.4"
    },
    {
      id: 77,
      track: "ocilb-trade",
      category: "Specialty Plumbing",
      subtopic: "Gravity Grease Interceptor Retention",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1003.3.7 is adopted unmodified in 2024 OPC (OAC 4101:3-10-01).",
      difficulty: "core",
      tags: ["grease-interceptor", "retention-time", "section-1003.3.7"],
      question: "Per IPC Section 1003.3.7, what retention time multiplier is used to size a gravity grease interceptor?",
      options: [
        "15 minutes",
        "60 minutes",
        "120 minutes",
        "30 minutes"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Section 1003.3.7, the required liquid capacity of a gravity grease interceptor is determined by multiplying the peak drain flow into the interceptor (in GPM) by a retention time of 30 minutes.",
      reference: "IPC / OPC Section 1003.3.7"
    },
    {
      id: 78,
      track: "ocilb-trade",
      category: "Specialty Plumbing",
      subtopic: "Medical Gas Systems",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-12-01 incorporates Chapter 12 (Section 1202.1) requiring NFPA 99 compliance for nonflammable medical gases (while OAC 4101:3-13-01 deletes Chapter 13 nonpotable scope).",
      difficulty: "core",
      tags: ["medical-gas", "nfpa-99", "section-1202.1"],
      question: "Under IPC Section 1202.1 and NFPA 99, nonflammable medical gas piping systems must be installed and verified by personnel holding which specialized credentials?",
      options: [
        "NFPA 99 medical gas credentials (ASSE 6010 / ASSE 6030)",
        "A standard plumbing apprentice registration card",
        "An EPA Section 608 HVAC refrigeration certification",
        "A commercial master electrician contractor license"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Section 1202.1 (Chapter 12, not Chapter 13 which covers nonpotable water in modern IPC editions) and OAC 4101:3-12-01, nonflammable medical gas and vacuum systems must be installed, tested, and verified in accordance with NFPA 99, requiring certified installers (ASSE 6010) and independent verifiers (ASSE 6030).",
      reference: "IPC / OPC Section 1202.1 & NFPA 99"
    },
    {
      id: 79,
      track: "ocilb-trade",
      category: "Specialty Plumbing",
      subtopic: "Swimming Pool Wastewater Discharge",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "IPC Section 802.1.4 governs pool wastewater indirect discharge; public swimming pool construction & suction entrapment also fall under OBC Chapter 31 / ODH OAC 3701-31.",
      difficulty: "core",
      tags: ["swimming-pool", "indirect-waste", "air-gap", "section-802.1.4"],
      question: "Under IPC Section 802.1.4, where wastewater from swimming pools, filter backwash, and pool deck drains discharges to the building drainage system, how must it connect?",
      options: [
        "Directly to the building sanitary drain through a check valve",
        "Through an indirect waste pipe by means of an air gap",
        "Directly into the building storm sewer through a 2-inch P-trap",
        "Through a grease interceptor directly connected to the sewer"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 802.1.4 (Chapter 8, Indirect/Special Waste), wastewater from swimming pools, filter backwash, and pool deck drains discharging to the building drainage system must discharge through an indirect waste pipe by means of an air gap to prevent sanitary backup contamination. (Note: Section 608.17.5 addresses lawn irrigation backflow, not pool drainage.)",
      reference: "IPC / OPC Section 802.1.4"
    },
    {
      id: 80,
      track: "ocilb-trade",
      category: "Specialty Plumbing",
      subtopic: "Chemical & Acid Waste Systems",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-9-01 Section 918.8 updates chemical waste AAV cross-references to Section 702.6 (ASTM F1412); 2024 IPC adds Table 702.6.",
      difficulty: "core",
      tags: ["chemical-waste", "acid-waste", "section-702.6", "section-803.1"],
      question: "Laboratory chemical and acid waste drainage systems must be separate from standard sanitary DWV piping and use what type of piping material?",
      options: [
        "Heavy-wall copper Type L seamless tubing",
        "Standard hub-and-spigot gray cast-iron pipe",
        "Corrosion-resistant pipe (borosilicate glass, PVDF, polyolefin)",
        "Standard Schedule 40 PVC DWV plastic pipe"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Sections 702.6, 803.1, and 803.2, chemical waste drainage and vent systems must be completely independent from the sanitary system, constructed of materials resistant to the corrosion and degradation of the conveyed chemicals (such as borosilicate glass, PVDF, polypropylene/polyolefin, or high-silicon cast iron), and neutralized/diluted per Section 803.1 before sanitary discharge.",
      reference: "IPC / OPC Sections 702.6, 803.1 & 803.2"
    },

    // ============================================================
    // CATEGORY 9: ISOMETRIC ANALYSIS (20 questions: id 81-100)
    // ============================================================
    {
      id: 81,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Branch DFU Summation",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 private fixture DFU values are adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "dfu", "table-709.1"],
      question: "In the isometric drawing, a residential horizontal drainage branch serves 2 private water closets (1.6 GPF), 2 lavatories, and 1 bathtub. What is the total DFU load on this branch?",
      options: [
        "8 DFU",
        "10 DFU",
        "11 DFU",
        "12 DFU"
      ],
      correct: 1,
      explanation: "Per IPC / OPC Table 709.1: Private water closets (1.6 GPF) = 3 DFU each × 2 = 6 DFU; Lavatories = 1 DFU each × 2 = 2 DFU; Bathtub = 2 DFU × 1 = 2 DFU. Total = 6 + 2 + 2 = 10 DFU.",
      reference: "IPC / OPC Table 709.1",
      diagram: {
        template: "horizontal-branch",
        title: "Residential Horizontal Branch DFU Calculation",
        subtitle: "2024 OPC / 2021 IPC Table 709.1",
        params: {
          slope: "1/4 in/ft",
          targetLabel: "Total Branch Load: ? DFU",
          solvedLabel: "Total = 6 + 2 + 2 = 10 DFU",
          fixtures: [
            { type: "wc", label: "Private WC", count: 2, note: "1.6 GPF", dfu: 6 },
            { type: "lav", label: "Lavatory", count: 2, dfu: 2 },
            { type: "tub", label: "Bathtub", count: 1, dfu: 2 }
          ]
        },
        solutionLabels: ["2×3 + 2×1 + 1×2 = 10 DFU"]
      }
    },
    {
      id: 82,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal Fixture Branch Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) horizontal fixture branch capacities are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "horizontal-branch", "table-710.1(2)"],
      question: "The isometric shows a horizontal fixture branch carrying 10 DFU (without water closets). Per IPC Table 710.1(2), what is the minimum pipe size required for this horizontal fixture branch?",
      options: [
        "2-1/2 inches",
        "3 inches",
        "1-1/2 inches",
        "2 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(2) (Horizontal Fixture Branches and Stacks), maximum DFUs for horizontal fixture branches are: 1-1/2 inch = 3 DFU, 2 inch = 6 DFU, and 2-1/2 inch = 12 DFU. Because 10 DFU exceeds the 6 DFU limit for a 2-inch horizontal fixture branch (do not confuse with Table 710.1(1) building drains), a 2-1/2 inch pipe is required.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "horizontal-branch",
        title: "Horizontal Fixture Branch Sizing (10 DFU)",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          slope: "1/4 in/ft",
          targetLabel: "Min Horizontal Branch Size: ?",
          solvedLabel: "2-1/2 in. Min (Max 12 DFU; 2 in. = 6 DFU max)",
          fixtures: [
            { type: "sink", label: "Sink Group A", count: 2, dfu: 4 },
            { type: "shower", label: "Shower", count: 2, note: "<=5.7 GPM", dfu: 4 },
            { type: "lav", label: "Lavatory", count: 2, dfu: 2 }
          ]
        },
        solutionLabels: ["10 DFU > 6 DFU (2 in. max) -> 2-1/2 in. Min"]
      }
    },
    {
      id: 83,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Building Drain Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(1) is adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "foundational",
      tags: ["isometric", "building-drain", "table-710.1(1)"],
      question: "The isometric shows a building drain receiving a total load of 150 DFU at a 1/4-inch per foot slope. What is the minimum size building drain required?",
      options: [
        "3 inches",
        "4 inches",
        "5 inches",
        "6 inches"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(1) (Building Drains and Sewers), at 1/4-inch per foot slope a 3-inch building drain handles up to 42 DFU and a 4-inch building drain handles up to 216 DFU. Since 150 DFU is within 216 DFU, a 4-inch building drain is adequate.",
      reference: "IPC / OPC Table 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "Building Drain Sizing at 1/4 in/ft Slope",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "Connected Load: 150 DFU",
          slope: "1/4 in/ft",
          targetLabel: "Min Building Drain Size: ?",
          solvedLabel: "4 in. Min (Capacity: 216 DFU)"
        },
        solutionLabels: ["150 DFU <= 216 DFU (4 in. @ 1/4 in/ft)"]
      }
    },
    {
      id: 84,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Vent Stack Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 906.1 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["isometric", "vent-stack", "table-906.1"],
      question: "In the isometric, a vent stack serves a 3-inch drainage stack carrying 50 DFU, and the vent developed length is 40 feet. What is the minimum vent stack size?",
      options: [
        "2 inches",
        "1-1/2 inches",
        "2-1/2 inches",
        "3 inches"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 906.1 (formerly Table 916.1), for a 3-inch drainage stack with 50 DFU (using the 53 DFU row), a 1-1/2 inch vent stack is limited to 27 feet, whereas a 2-inch vent stack permits up to 94 feet of developed length. Therefore, a 2-inch vent stack is required.",
      reference: "IPC / OPC Table 906.1",
      diagram: {
        template: "stack-intervals",
        title: "Vent Stack Sizing for 3-Inch Drainage Stack",
        subtitle: "2024 OPC / 2021 IPC Table 906.1",
        params: {
          intervals: 3,
          stackLabel: "3-in. Soil Stack (50 DFU Total)",
          devLength: "40 ft",
          targetLabel: "Min Vent Stack Size: ?",
          solvedLabel: "2 in. Min (1-1/2 in. max = 27 ft; 2 in. max = 94 ft)",
          floorLabels: ["Level 1", "Level 2", "Level 3"]
        },
        solutionLabels: ["3 in. Stack, 50 DFU, 40 ft -> 2 in. Vent Stack"]
      }
    },
    {
      id: 85,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Horizontal Change of Direction Fitting",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 706.3 horizontal-to-horizontal fitting rules are adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "fittings", "table-706.3"],
      question: "The isometric highlights a horizontal-to-horizontal 90-degree turn on a 4-inch building drain. Which fitting is required at this transition?",
      options: [
        "A long-sweep 1/4 bend or combination wye and 1/8 bend",
        "A short-sweep 1/4 bend",
        "A standard 90-degree quarter bend",
        "A sanitary tee laid flat on its side"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 706.3, horizontal-to-horizontal changes of direction on piping larger than 2 inches must use long-turn fittings such as long-sweep 1/4 bends or combination wyes and 1/8 bends. Quarter bends and short sweeps are restricted to 2-inch or smaller fixture drains horizontally (Footnote a), and sanitary tees are never allowed horizontal-to-horizontal.",
      reference: "IPC / OPC Table 706.3",
      diagram: {
        template: "fitting-transition",
        title: "4-Inch Building Drain Horizontal 90° Turn",
        subtitle: "2024 OPC / 2021 IPC Table 706.3",
        params: {
          direction: "horizontal-to-horizontal",
          fitting: "mystery",
          pipeSize: "4-inch Building Drain",
          fittingLabel: "Select Compliant Horizontal Fitting: ?",
          targetLabel: "Compliant Fitting: ?",
          solvedLabel: "Long-Sweep 1/4 Bend or Combo Wye & 1/8 Bend"
        },
        solutionLabels: ["4 in. H-to-H -> Long Sweep or Combo Wye + 1/8 Bend"]
      }
    },
    {
      id: 86,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Commercial Restroom DFU Load",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 public vs. private water closet DFU values are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "commercial", "dfu", "table-709.1"],
      question: "In the isometric, a commercial (public) restroom branch serves 4 water closets (1.6 GPF), 4 lavatories, and 2 urinals (1.0 GPF). What is the total DFU for this restroom?",
      options: [
        "18 DFU",
        "20 DFU",
        "22 DFU",
        "24 DFU"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 709.1, a PUBLIC water closet (1.6 GPF) is rated at 4 DFU (not 3 DFU, which applies only to private water closets). Thus: 4 public WCs × 4 DFU = 16 DFU; 4 lavatories × 1 DFU = 4 DFU; 2 urinals (<=1.0 GPF) × 2 DFU = 4 DFU. Total = 16 + 4 + 4 = 24 DFU.",
      reference: "IPC / OPC Table 709.1",
      diagram: {
        template: "horizontal-branch",
        title: "Commercial Restroom Branch DFU Audit",
        subtitle: "2024 OPC / 2021 IPC Table 709.1 (Public Occupancy)",
        params: {
          slope: "1/8 in/ft (3 in.+)",
          targetLabel: "Total Commercial DFU: ?",
          solvedLabel: "4×4 + 4×1 + 2×2 = 24 DFU",
          fixtures: [
            { type: "wc", label: "Public WC", count: 4, note: "1.6 GPF", dfu: 16 },
            { type: "urinal", label: "Urinal", count: 2, note: "1.0 GPF", dfu: 4 },
            { type: "lav", label: "Lavatory", count: 4, dfu: 4 }
          ]
        },
        solutionLabels: ["Public 1.6 GPF WC = 4 DFU ea -> Total = 24 DFU"]
      }
    },
    {
      id: 87,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "3-Inch Stack DFU Cap (<=3 Intervals)",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "foundational",
      tags: ["isometric", "stack", "branch-intervals", "table-710.1(2)"],
      question: "The isometric shows a 3-inch soil stack receiving waste from 3 branch intervals. Per IPC Table 710.1(2), what is the maximum total DFU permitted on this stack?",
      options: [
        "20 DFU",
        "30 DFU",
        "42 DFU",
        "48 DFU"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(2), a 3-inch soil or waste stack having 3 branch intervals or less may carry a maximum total of 48 DFU, with not more than 20 DFU discharging into any single branch interval.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "stack-intervals",
        title: "3-Inch Soil Stack with 3 Branch Intervals",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          intervals: 3,
          stackLabel: "3-in. Soil Stack (3 Branch Intervals)",
          targetLabel: "Max Stack Total: ? DFU",
          solvedLabel: "48 DFU Total Max (20 DFU / Interval Max)",
          floorLabels: ["Interval 1", "Interval 2", "Interval 3"]
        },
        solutionLabels: ["3-in. Stack <=3 Intervals -> 48 DFU Max"]
      }
    },
    {
      id: 88,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Circuit Vent Takeoff Location",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 914.2 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["isometric", "circuit-vent", "section-914.2"],
      question: "The isometric displays 8 fixtures on a circuit-vented horizontal branch. Where must the circuit vent connect to the horizontal branch?",
      options: [
        "Between the first and second fixture drains (the two most upstream fixtures)",
        "Between the seventh and eighth fixture drains (the two most downstream fixtures)",
        "At the midpoint between fixtures 4 and 5",
        "On the vertical soil stack below the branch connection"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Section 914.2 (formerly Section 911.2), the circuit vent connection shall be located between the two most upstream fixture drains on the horizontal branch. This allows the most upstream fixture's discharge to wash the horizontal drain while keeping the air path open downstream.",
      reference: "IPC / OPC Section 914.2",
      diagram: {
        template: "circuit-vent",
        title: "8-Fixture Battery Circuit Vent Connection",
        subtitle: "2024 OPC / 2021 IPC Section 914.2",
        params: {
          count: 8,
          fixtureType: "wc",
          ventPosition: "query"
        },
        solutionLabels: ["Connect Between Two Most Upstream (#1 & #2)"]
      }
    },
    {
      id: 89,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Vent Tie-In Height Above Flood Rim",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Sections 905.4 and 905.5 are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["isometric", "vent-height", "flood-level-rim", "section-905.5"],
      question: "The isometric shows a conventional fixture's dry vent offsetting horizontally and tying into a vent stack below the fixture's flood level rim. Is this installation code-compliant?",
      options: [
        "Yes, if the horizontal vent pipe is upsized one pipe size",
        "Yes, if a sanitary tee fitting is used at the vent stack",
        "No — dry vents must rise >=6 in. above the highest flood rim first",
        "Yes, if the tie-in is within 6 inches below the flood rim"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Sections 905.4 and 905.5, every dry vent must rise vertically to at least 6 inches above the flood level rim of the highest trapped fixture served before offsetting horizontally or connecting to a vent stack or stack vent (special exceptions exist for island fixture venting under Section 916 and wet venting under Section 912).",
      reference: "IPC / OPC Sections 905.4 & 905.5",
      diagram: {
        template: "vent-elevation",
        title: "Dry Vent Horizontal Offset & Stack Tie-In Check",
        subtitle: "2024 OPC / 2021 IPC Sections 905.4 & 905.5",
        params: {
          mode: "flood-rim",
          connection: "below-rim",
          fixtureType: "lav",
          targetLabel: "Tie-In Below Flood Rim: Compliant?",
          solvedLabel: "VIOLATION: Must Rise >=6 in. Above Flood Rim"
        },
        solutionLabels: ["Must Rise >=6 in. Above Highest Flood Rim (905.4/905.5)"]
      }
    },
    {
      id: 90,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "4-Inch Building Drain Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(1) is adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "foundational",
      tags: ["isometric", "building-drain", "slope", "table-710.1(1)"],
      question: "In the isometric drawing, a 4-inch building drain is installed at a 1/4-inch per foot slope. What is the maximum DFU load it can carry?",
      options: [
        "250 DFU",
        "160 DFU",
        "180 DFU",
        "216 DFU"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(1), a 4-inch building drain carries up to 180 DFU at 1/8 in/ft, 216 DFU at 1/4 in/ft, and 250 DFU at 1/2 in/ft (whereas 160 DFU is the limit for a 4-inch horizontal fixture branch under Table 710.1(2)).",
      reference: "IPC / OPC Table 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "4-Inch Building Drain Capacity at 1/4 in/ft",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "4-in. Building Drain",
          slope: "1/4 in/ft",
          targetLabel: "Max Capacity: ? DFU",
          solvedLabel: "216 DFU Max (vs. 180 @ 1/8 in/ft)"
        },
        solutionLabels: ["4 in. Building Drain @ 1/4 in/ft = 216 DFU Max"]
      }
    },
    {
      id: 91,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Water Distribution Sizing Basis",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 604.1 requires accepted engineering practice; Appendix E provides standard WSFU/developed-length sizing procedures.",
      difficulty: "foundational",
      tags: ["isometric", "water-supply", "wsfu", "appendix-e"],
      question: "The isometric shows a domestic water distribution main supplying 3 bathroom groups. Under IPC Section 604.1 and Appendix E sizing procedures, what primary factors determine pipe size?",
      options: [
        "Total fixture count alone without developed pipe length",
        "Total WSFU load, developed length, and net design pressure",
        "Pipe wall schedule and material thickness alone",
        "Building roof elevation above grade alone"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Section 604.1 and Appendix E (Sections E103.3 and E104.1), domestic water piping sizing accounts for total Water Supply Fixture Units (WSFU) converted to peak GPM demand, maximum developed length (plus fitting friction allowances), and available static pressure after elevation/meter losses, ensuring outlets meet Table 604.3 minimum pressures.",
      reference: "IPC / OPC Section 604.1, Table 604.3 & Appendix E",
      diagram: {
        template: "water-supply",
        title: "Domestic Water Main Serving 3 Bathroom Groups",
        subtitle: "2024 OPC / 2021 IPC Section 604.1 & Appendix E",
        params: {
          groups: 3,
          entryLabel: "Meter + Static PSI",
          loadLabel: "3 Bathroom Groups",
          targetLabel: "Sizing Parameters: ?",
          solvedLabel: "WSFU Load + Developed Length + Net Pressure"
        },
        solutionLabels: ["Size by Total WSFU, Developed Length & Net Pressure"]
      }
    },
    {
      id: 92,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Vertical-to-Horizontal Fitting Rule",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 706.3 Footnote a (2-in. or smaller quarter bend limit) is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "fittings", "quarter-bend", "table-706.3"],
      question: "In the isometric, a 3-inch vertical water closet drain uses a standard 90-degree quarter bend to turn into a horizontal branch. Under IPC Table 706.3, what does this represent?",
      options: [
        "Violation — quarter bends V-to-H are limited to <=2-in. drains",
        "Compliant if a cleanout is installed downstream",
        "Compliant installation for any drain diameter",
        "Compliant only when using cast-iron soil pipe"
      ],
      correct: 0,
      explanation: "Per 2021 IPC and 2024 OPC Table 706.3 Footnote a, standard quarter bends in vertical-to-horizontal (and horizontal-to-horizontal) transitions are permitted ONLY for a 2-inch or smaller fixture drain. A 3-inch vertical-to-horizontal turn requires a long sweep, combination wye and 1/8 bend, wye, or short sweep (3 in. or larger per Footnote b).",
      reference: "IPC / OPC Table 706.3 (Footnote a)",
      diagram: {
        template: "fitting-transition",
        title: "3-Inch WC Drain Vertical-to-Horizontal Transition",
        subtitle: "2024 OPC / 2021 IPC Table 706.3",
        params: {
          direction: "vertical-to-horizontal",
          fitting: "quarter-bend",
          violation: true,
          pipeSize: "3-inch Water Closet Drain",
          fittingLabel: "Standard 90° Quarter Bend (3 in.)",
          targetLabel: "Code Compliance: ?",
          solvedLabel: "VIOLATION: Quarter Bend Limited to <=2 in. Drain"
        },
        solutionLabels: ["Violation: Quarter Bend V-to-H Only Allowed <=2 in."]
      }
    },
    {
      id: 93,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Kitchen Sink Horizontal Branch Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC (note commercial food-prep sinks also trigger 802.1.1 indirect waste and 1003.3.1 grease interceptor rules).",
      difficulty: "core",
      tags: ["isometric", "horizontal-branch", "table-710.1(2)"],
      question: "The isometric shows 6 sinks connected to a horizontal fixture branch, each rated at 2 DFU (12 DFU total). Per IPC Table 710.1(2), what minimum pipe size is required for this horizontal fixture branch?",
      options: [
        "1-1/2 inches",
        "2 inches",
        "2-1/2 inches",
        "3 inches"
      ],
      correct: 2,
      explanation: "Total load = 6 sinks × 2 DFU = 12 DFU. Per 2021 IPC and 2024 OPC Table 710.1(2), a 2-inch horizontal fixture branch is capped at 6 DFU, while a 2-1/2 inch horizontal fixture branch accommodates up to 12 DFU (and a 3-inch branch accommodates up to 20 DFU). Therefore, 2-1/2 inches is the minimum compliant size.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "horizontal-branch",
        title: "6-Sink Horizontal Fixture Branch (12 DFU)",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          slope: "1/4 in/ft",
          targetLabel: "Min Horizontal Branch Size: ?",
          solvedLabel: "2-1/2 in. Min (Max 12 DFU; 2 in. = 6 DFU max)",
          fixtures: [
            { type: "sink", label: "Sink #1-2", count: 2, dfu: 4 },
            { type: "sink", label: "Sink #3-4", count: 2, dfu: 4 },
            { type: "sink", label: "Sink #5-6", count: 2, dfu: 4 }
          ]
        },
        solutionLabels: ["6 × 2 = 12 DFU -> 2-1/2 in. Branch Min"]
      }
    },
    {
      id: 94,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Copper Piping Material Applications",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Tables 702.1, 702.2, and 605.4 are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["isometric", "copper", "table-702.1", "table-605.4"],
      question: "The isometric specifies copper Type M for above-ground DWV vent piping and copper Type DWV for the pressurized domestic cold-water riser. Which statement is accurate?",
      options: [
        "Both copper grades are approved as shown",
        "Type M is banned for DWV; Type DWV is valid for water",
        "Type M is valid for DWV; Type DWV is banned on water supply",
        "Only Type K copper is permitted in either system"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Table 702.1 (and Table 702.2), copper or copper-alloy tubing Types K, L, M, and DWV (ASTM B75, B88, B251, B306) are all approved for drainage and vent piping. However, under Table 605.4, only Types K, L, and M (ASTM B88) are approved for pressurized water distribution; thin-wall Type DWV (ASTM B306) is prohibited on potable water supply piping.",
      reference: "IPC / OPC Tables 702.1 & 605.4",
      diagram: {
        template: "water-supply",
        title: "Isometric Copper Grade Inspection (DWV vs. Potable)",
        subtitle: "2024 OPC / 2021 IPC Tables 702.1 & 605.4",
        params: {
          groups: 2,
          entryLabel: "Cold Main",
          materialNote: "Callout: Type M (DWV) | Type DWV (Cold Riser)",
          loadLabel: "Verify Material Grades",
          targetLabel: "Material Compliance: ?",
          solvedLabel: "Type M OK for DWV; Type DWV BANNED for Water Supply"
        },
        solutionLabels: ["DWV Allows K/L/M/DWV; Water Supply Excludes Type DWV"]
      }
    },
    {
      id: 95,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Cumulative Stack DFU Loading",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 fixture DFU values are adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["isometric", "dfu", "stack", "table-709.1"],
      question: "From the isometric, a floor branch adds 3 private water closets (1.6 GPF), 3 lavatories, and 1 standard shower (<= 5.7 GPM) to a stack already carrying 40 DFU from floors above. What is the new total stack loading?",
      options: [
        "52 DFU",
        "53 DFU",
        "54 DFU",
        "55 DFU"
      ],
      correct: 2,
      explanation: "Per IPC / OPC Table 709.1: 3 private WCs (1.6 GPF) × 3 DFU = 9 DFU; 3 lavatories × 1 DFU = 3 DFU; 1 shower (<= 5.7 GPM) = 2 DFU. Floor addition = 9 + 3 + 2 = 14 DFU. Combined with 40 DFU from above = 54 DFU total.",
      reference: "IPC / OPC Table 709.1",
      diagram: {
        template: "stack-intervals",
        title: "Cumulative Soil Stack DFU Addition",
        subtitle: "2024 OPC / 2021 IPC Table 709.1",
        params: {
          intervals: 3,
          stackLabel: "Multi-Floor Soil Stack",
          existingLoad: "40 DFU Above",
          targetLabel: "New Stack Total: ? DFU",
          solvedLabel: "40 + (3×3 + 3×1 + 2) = 54 DFU",
          floorLabels: ["+ 3 WC, 3 Lav, 1 Shwr", "Upper Load (20)", "Top Load (20)"]
        },
        solutionLabels: ["40 + 14 = 54 DFU Total"]
      }
    },
    {
      id: 96,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Two-Bathroom-Group Wet Vent Sizing",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 912.1 and Table 912.3 are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["isometric", "wet-vent", "table-912.3", "bathroom-group"],
      question: "In the isometric, two same-floor bathroom groups share a horizontal wet vent. Two lavatories (1 DFU each) and two showers (2 DFU each, <= 5.7 GPM) discharge into the wet-vented branch upstream of the water closets (6 DFU total in the wet vent). What is the minimum wet vent size?",
      options: [
        "1-1/2 inches",
        "2 inches",
        "2-1/2 inches",
        "3 inches"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Section 912.1, up to two bathroom groups on the same floor level may be horizontally wet-vented. The cumulative load flowing through the wet-vented section is 2 lavatories (2 DFU) + 2 showers (4 DFU) = 6 DFU. Per Table 912.3, a 2-inch wet vent is capped at 4 DFU, whereas a 2-1/2 inch wet vent accommodates up to 6 DFU.",
      reference: "IPC / OPC Section 912.1 & Table 912.3",
      diagram: {
        template: "wet-vent",
        title: "Two-Bathroom-Group Horizontal Wet Vent Sizing",
        subtitle: "2024 OPC / 2021 IPC Table 912.3",
        params: {
          groups: 2,
          bathType: "shower",
          dryVentLabel: "Dry Vent (Min = Largest Wet Vent Size)",
          lavLabel: "Group 1 Lav (1 DFU)",
          bathLabel: "Group 1 Shower (2 DFU)",
          wcLabel: "Downstream WCs",
          targetLabel: "Min Wet Vent Size (6 DFU): ?",
          solvedLabel: "2-1/2 in. Min (Max 6 DFU; 2 in. = 4 DFU max)"
        },
        solutionLabels: ["2+4 = 6 DFU in Wet Vent -> 2-1/2 in. Min (Table 912.3)"]
      }
    },
    {
      id: 97,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "4-Inch Stack Capacity (>3 Intervals)",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 710.1(2) is adopted unmodified in 2024 OPC (OAC 4101:3-7-01).",
      difficulty: "core",
      tags: ["isometric", "stack", "branch-intervals", "table-710.1(2)"],
      question: "The isometric shows a 4-inch soil stack serving 5 floor levels (5 branch intervals). Per IPC Table 710.1(2), what is the maximum total DFU this stack can carry?",
      options: [
        "90 DFU",
        "216 DFU",
        "240 DFU",
        "500 DFU"
      ],
      correct: 3,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(2), a 4-inch soil stack with 3 branch intervals or less is limited to 240 DFU, whereas a 4-inch stack having GREATER than 3 branch intervals (here, 5 intervals) may serve up to 500 DFU total, with a maximum of 90 DFU discharging into any single branch interval.",
      reference: "IPC / OPC Table 710.1(2)",
      diagram: {
        template: "stack-intervals",
        title: "4-Inch Soil Stack with 5 Branch Intervals",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(2)",
        params: {
          intervals: 5,
          stackLabel: "4-in. Soil Stack (5 Branch Intervals)",
          targetLabel: "Max Stack Total: ? DFU",
          solvedLabel: "500 DFU Max (>3 Intervals; 90 DFU / Interval)",
          floorLabels: ["Fl 1", "Fl 2", "Fl 3", "Fl 4", "Fl 5"]
        },
        solutionLabels: ["4-in. Stack >3 Intervals -> 500 DFU Max (90/Interval)"]
      }
    },
    {
      id: 98,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Building Drain/Sewer Junction Cleanout",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "OAC 4101:3-7-01 retains Section 708.1.3 (junction cleanout) while deleting Section 708.1.2 (exterior building sewers).",
      difficulty: "foundational",
      tags: ["isometric", "cleanout", "building-drain", "section-708.1.3"],
      question: "In the isometric, the building drain exits the foundation wall to become the building sewer. Where must the transition cleanout be installed per IPC Section 708.1.3?",
      options: [
        "Only at the top of the highest roof vent stack",
        "At or near the junction of the building drain and the building sewer",
        "Strictly 50 feet downstream outside the foundation",
        "Only at the municipal street main tap"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Section 708.1.3 (formerly Section 708.3.4), a cleanout must be provided at or near the junction of the building drain and the building sewer, inside or outside the building wall (accessible at grade or floor level).",
      reference: "IPC / OPC Section 708.1.3",
      diagram: {
        template: "building-drain",
        title: "Building Drain to Building Sewer Transition Cleanout",
        subtitle: "2024 OPC / 2021 IPC Section 708.1.3",
        params: {
          loadLabel: "Sanitary Building Drain",
          cleanoutTarget: true,
          solvedLabel: "Cleanout at Drain/Sewer Junction (708.1.3)"
        },
        solutionLabels: ["Install Cleanout Near Building Drain/Sewer Junction"]
      }
    },
    {
      id: 99,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Dry Vent Takeoff Elevation",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 905.3 is adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["isometric", "vent-connection", "centerline", "section-905.3"],
      question: "The isometric shows a dry vent connecting horizontally at the exact centerline elevation of a horizontal fixture drain. Is this installation code-compliant?",
      options: [
        "No — the vent must rise at least 6 inches horizontally before joining the drain",
        "Yes — dry vents may connect at or below the drain centerline",
        "No — every dry vent connecting to a horizontal drain must connect above the centerline of the horizontal drain pipe",
        "Yes — provided the vent pipe is at least 2 inches in diameter"
      ],
      correct: 2,
      explanation: "Per 2021 IPC and 2024 OPC Section 905.3, every dry vent connecting to a horizontal drain shall connect ABOVE the centerline of the horizontal drain pipe (not at or below the centerline) to prevent wastewater and solids from entering and obstructing the dry vent.",
      reference: "IPC / OPC Section 905.3",
      diagram: {
        template: "vent-elevation",
        title: "Dry Vent Takeoff Elevation on Horizontal Drain",
        subtitle: "2024 OPC / 2021 IPC Section 905.3",
        params: {
          mode: "centerline",
          connection: "at-centerline",
          fixtureType: "sink",
          targetLabel: "Takeoff AT Centerline: Compliant?",
          solvedLabel: "VIOLATION: Must Connect ABOVE Centerline"
        },
        solutionLabels: ["Dry Vent Must Connect ABOVE Drain Centerline (905.3)"]
      }
    },
    {
      id: 100,
      track: "ocilb-trade",
      category: "Isometric Analysis",
      subtopic: "Building Sewer Sizing (400 DFU)",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: true,
      ohioNote: "Table 710.1(1) establishes DFU limits; OAC 4101:3-7-01 Section 701.2 coordinates public sewer connection authority.",
      difficulty: "core",
      tags: ["isometric", "building-sewer", "dfu", "table-710.1(1)"],
      question: "The isometric shows a commercial building discharging 400 total DFU into a building sewer at a 1/4-inch per foot slope. What minimum size building sewer is required?",
      options: [
        "4 inches",
        "5 inches",
        "6 inches",
        "8 inches"
      ],
      correct: 1,
      explanation: "Per 2021 IPC and 2024 OPC Table 710.1(1) (Building Drains and Sewers), at 1/4-inch per foot slope a 4-inch pipe serves up to 216 DFU and a 5-inch pipe serves up to 480 DFU. Since 400 DFU exceeds 216 DFU but falls within 480 DFU, a 5-inch building sewer is required.",
      reference: "IPC / OPC Table 710.1(1)",
      diagram: {
        template: "building-drain",
        title: "400-DFU Building Sewer Sizing at 1/4 in/ft",
        subtitle: "2024 OPC / 2021 IPC Table 710.1(1)",
        params: {
          loadLabel: "Total Building Load: 400 DFU",
          slope: "1/4 in/ft",
          targetLabel: "Min Building Sewer Size: ?",
          solvedLabel: "5 in. Min (4 in. = 216 DFU max; 5 in. = 480 DFU max)"
        },
        solutionLabels: ["400 DFU <= 480 DFU -> 5 in. Min @ 1/4 in/ft"]
      }
    },

    // ============================================================
    // HIGH-YIELD OCILB CODE ADDITIONS (IDs 366-377)
    // ============================================================
    {
      id: 366,
      track: "ocilb-trade",
      category: "Plumbing Fixtures",
      subtopic: "Fixture Sidewall & Front Clearances",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 405.3.1 fixture clearance dimensions are adopted unmodified in 2024 OPC (OAC 4101:3-4-01).",
      difficulty: "foundational",
      tags: ["clearances", "water-closet", "lavatory", "section-405.3.1"],
      question: "Per IPC Section 405.3.1, what are the minimum center-to-sidewall and front clearances required for a water closet, urinal, lavatory, or bidet?",
      options: [
        "12 inches to sidewall; 18 inches in front",
        "15 inches to sidewall; 21 inches in front",
        "18 inches to sidewall; 24 inches in front",
        "15 inches to sidewall; 30 inches in front"
      ],
      correct: 1,
      explanation: "Per 2021 IPC / 2024 OPC Section 405.3.1, a water closet, urinal, lavatory, or bidet must have at least 15 inches from its centerline to any sidewall, partition, vanity, or obstruction (30 inches center-to-center between adjacent fixtures) and at least 21 inches of clear floor space in front of the fixture. (Accessible stalls under ICC A117.1 require greater clearances.)",
      reference: "IPC / OPC Section 405.3.1"
    },
    {
      id: 367,
      track: "ocilb-trade",
      category: "Plumbing Fixtures",
      subtopic: "Minimum Shower Compartment Dimensions",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 421.4.1 shower compartment minimums are adopted unmodified in 2024 OPC (OAC 4101:3-4-01).",
      difficulty: "foundational",
      tags: ["showers", "dimensions", "section-421.4.1"],
      question: "Under IPC Section 421.4.1, a standard shower compartment (other than folding-door exceptions) must have what minimum finished interior cross-sectional area and least dimension?",
      options: [
        "720 square inches and 24 inches minimum dimension",
        "900 square inches and 30 inches minimum dimension",
        "1,024 square inches and 32 inches minimum dimension",
        "1,296 square inches and 36 inches minimum dimension"
      ],
      correct: 1,
      explanation: "Per 2021 IPC / 2024 OPC Section 421.4.1, shower compartments must have at least 900 square inches of interior cross-sectional area and be not less than 30 inches in minimum dimension measured from finished interior surfaces (capable of encompassing a 30-inch circle). Waterproof wall finishes must extend at least 6 feet above the room floor and 70 inches above the drain.",
      reference: "IPC / OPC Sections 421.4.1 & 421.4.2"
    },
    {
      id: 368,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Bathroom Group Aggregate DFU Rating",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Table 709.1 bathroom group DFU ratings are adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["dfu", "bathroom-group", "table-709.1"],
      question: "Under IPC Table 709.1, when sizing a drain serving a complete private bathroom group (water closet, lavatory, and bathtub or shower), what aggregate DFU values apply for 1.6 GPF versus >1.6 GPF water closets?",
      options: [
        "3 DFU for 1.6 GPF; 4 DFU for >1.6 GPF",
        "4 DFU for 1.6 GPF; 5 DFU for >1.6 GPF",
        "5 DFU for 1.6 GPF; 6 DFU for >1.6 GPF",
        "6 DFU for 1.6 GPF; 8 DFU for >1.6 GPF"
      ],
      correct: 2,
      explanation: "Per 2021 IPC / 2024 OPC Table 709.1, a complete bathroom group (with a 1.6 GPF or less water closet, lavatory, and tub/shower) is rated at an aggregate 5 DFU (slightly less than summing 3 + 1 + 2 = 6 DFU individually, accounting for diversity), whereas a bathroom group with a >1.6 GPF water closet is rated at 6 DFU.",
      reference: "IPC / OPC Table 709.1"
    },
    {
      id: 369,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Sump Pump Tie-In Distance from Stack Base",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 712.3.5 sump discharge connection rule is adopted unmodified in 2024 OPC.",
      difficulty: "core",
      tags: ["sump", "ejector", "stack-base", "section-712.3.5"],
      question: "Per IPC Section 712.3.5, when a sewage ejector or sump pump discharges into horizontal gravity drainage piping, how must it connect and at what minimum distance from the base of any stack or fixture drain?",
      options: [
        "Into the side via a sanitary tee within 2 feet of the stack base",
        "Into the top via a wye fitting at least 10 pipe diameters from any stack base or drain",
        "Into the bottom via a 1/4 bend at least 5 feet from any stack base",
        "Directly into the vertical soil stack above the lowest branch"
      ],
      correct: 1,
      explanation: "Per 2021 IPC / 2024 OPC Section 712.3.5, pumped sump/ejector discharge lines must connect to horizontal drainage piping through a wye fitting into the TOP of the drainage pipe, located not less than 10 pipe diameters from the base of any soil stack, waste stack, or fixture drain to prevent hydraulic jump and backpressure interference.",
      reference: "IPC / OPC Section 712.3.5"
    },
    {
      id: 370,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Sewage Pump Solids & Minimum Flow Capacity",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 712.4.2 and Table 712.4.2 are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["sewage-pump", "ejector", "table-712.4.2", "solids"],
      question: "Under IPC Section 712.4.2 and Table 712.4.2, a sewage pump receiving water closet discharge must pass what minimum spherical solid size and deliver at least what flow rate for a 2-inch discharge pipe?",
      options: [
        "2-inch spherical solids; minimum 21 GPM",
        "2-inch spherical solids; minimum 30 GPM",
        "3-inch spherical solids; minimum 46 GPM",
        "1-1/2 inch solids; minimum 15 GPM"
      ],
      correct: 0,
      explanation: "Per 2021 IPC / 2024 OPC Section 712.4.2, non-macerating sewage pumps receiving water closets must pass 2-inch spherical solids and meet Table 712.4.2 minimum capacities: 21 GPM for a 2-inch discharge pipe, 30 GPM for 2-1/2 inch, and 46 GPM for 3-inch (maintaining scouring velocity).",
      reference: "IPC / OPC Section 712.4.2 & Table 712.4.2"
    },
    {
      id: 371,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Stack Offsets in 5+ Story Buildings",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 711.2 horizontal stack offset rules are adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["stack-offset", "high-rise", "section-711.2", "section-907"],
      question: "Under IPC Section 711.2, when a drainage stack in a building 5 stories or taller makes a horizontal offset more than 4 branch intervals below the top of the stack, how must the offset be sized and vented?",
      options: [
        "Sized as a building drain per Table 710.1(1) and vented per Section 907",
        "Reduced by one pipe size to maintain scouring velocity",
        "Sized as a vertical stack with no additional vents required",
        "Sized as a horizontal fixture branch using a standard 90° quarter bend"
      ],
      correct: 0,
      explanation: "Per 2021 IPC / 2024 OPC Section 711.2, a horizontal offset located more than 4 branch intervals below the top of a stack must be sized as a building drain per Table 710.1(1), and the stack/offset must be relieved by upper and lower offset vents per Section 907 (unless oversized one pipe size larger than building-drain capacity under §907.3).",
      reference: "IPC / OPC Section 711.2 & Section 907"
    },
    {
      id: 372,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Building (House) Trap Prohibition",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1002.6 prohibiting building traps is adopted unmodified in 2024 OPC (OAC 4101:3-10-01).",
      difficulty: "foundational",
      tags: ["building-trap", "house-trap", "section-1002.6", "prohibited"],
      question: "What is the rule regarding building (house) traps on a building drain or building sewer under IPC / OPC Section 1002.6?",
      options: [
        "Building (house) traps are prohibited",
        "Mandatory on every commercial building sewer",
        "Mandatory on all 1- and 2-family residential building drains",
        "Required whenever a backwater valve is omitted"
      ],
      correct: 0,
      explanation: "Per 2021 IPC / 2024 OPC Section 1002.6, building (house) traps are prohibited because they impede sewer airflow, promote grease/solids stoppages, and are unnecessary when individual fixtures are trapped and vented through the roof.",
      reference: "IPC / OPC Section 1002.6"
    },
    {
      id: 373,
      track: "ocilb-trade",
      category: "Water Supply Systems",
      subtopic: "Boiler Make-Up Water Backflow Protection",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 608.17.2 is adopted unmodified in 2024 OPC (OAC 4101:3-6-01).",
      difficulty: "core",
      tags: ["backflow", "boilers", "rpz", "asse-1012", "section-608.17.2"],
      question: "Under IPC Section 608.17.2, what backflow protection is required on the potable make-up water supply to a heating boiler without chemicals versus a boiler treated with chemical additives?",
      options: [
        "Single check valve for plain water; dual check valve if chemicals are added",
        "Hose bibb vacuum breaker (ASSE 1011) for both conditions",
        "No backflow protection for plain water; AVB if chemicals are added",
        "ASSE 1012/1081 backflow preventer with intermediate vent for plain water; RPZ or air gap if chemicals are added"
      ],
      correct: 3,
      explanation: "Per 2021 IPC / 2024 OPC Section 608.17.2, potable water supplies to boilers require a backflow preventer with an intermediate atmospheric vent (ASSE 1012, ASSE 1081, or CSA B64.3). Where conditioning chemicals are introduced, high-hazard protection via an RPZ assembly (ASSE 1013) or air gap is mandatory.",
      reference: "IPC / OPC Section 608.17.2 & Table 608.1"
    },
    {
      id: 374,
      track: "ocilb-trade",
      category: "Water Supply Systems",
      subtopic: "Hose Bibb & Wall Hydrant Backflow Protection",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 608.16.4.2 hose connection protection is adopted unmodified in 2024 OPC.",
      difficulty: "foundational",
      tags: ["backflow", "hose-bibb", "asse-1011", "asse-1019", "section-608.16.4.2"],
      question: "Per IPC Section 608.16.4.2, sillcocks, hose bibbs, and exterior wall hydrants must be protected against backsiphonage by a hose-connection vacuum breaker conforming to which standards?",
      options: [
        "ASSE 1016 or ASSE 1070 (thermostatic mixing valves)",
        "ASSE 1022 or ASSE 1024 (beverage and dual-check valves)",
        "ASSE 1003 or ASSE 1010 (pressure reducing or arrestors)",
        "ASSE 1011 or ASSE 1019 (freeze-resistant wall hydrants)"
      ],
      correct: 3,
      explanation: "Per 2021 IPC / 2024 OPC Section 608.16.4.2 (formerly §608.15.4.2) and Table 608.1, hose-threaded outlets require a hose-connection backflow preventer/vacuum breaker (ASSE 1011, ASSE 1052, or integral freeze-resistant ASSE 1019 wall hydrant)—never an ASSE 1003 PRV or ASSE 1010 water hammer arrestor.",
      reference: "IPC / OPC Section 608.16.4.2 & Table 608.1"
    },
    {
      id: 375,
      track: "ocilb-trade",
      category: "Roof Drain Piping",
      subtopic: "Vertical Wall Contribution to Roof Runoff",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 1106.4 vertical wall storm calculation is adopted unmodified in 2024 OPC.",
      difficulty: "advanced",
      tags: ["storm-drain", "vertical-wall", "roof-area", "section-1106.4"],
      question: "Under IPC Section 1106.4, when designing storm drainage for a 4,000 sq ft flat roof bordered on one side by a tall adjacent building vertical wall (1,200 sq ft wall area) that drains onto the roof, what effective roof area must be used?",
      options: [
        "4,000 square feet (vertical walls are ignored)",
        "5,200 square feet (add 100% of the vertical wall area)",
        "4,300 square feet (add 25% of the vertical wall area)",
        "4,600 square feet (add 50% of the single largest vertical wall area)"
      ],
      correct: 3,
      explanation: "Per 2021 IPC / 2024 OPC Section 1106.4 (Vertical walls), where vertical walls divert wind-driven rain onto a roof, add 50% (one-half) of the area of the single largest adjacent vertical wall to the horizontal roof projection: 4,000 + (0.50 × 1,200) = 4,600 sq ft.",
      reference: "IPC / OPC Section 1106.4"
    },
    {
      id: 376,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Common Vent Connections & Restrictions",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Section 911 common venting rules are adopted unmodified in 2024 OPC (OAC 4101:3-9-01).",
      difficulty: "core",
      tags: ["common-vent", "table-911.3", "section-911"],
      question: "Under IPC Sections 911.1–911.3, when two fixture drains connect to a vertical stack at DIFFERENT elevations using a common vent, which restriction applies?",
      options: [
        "Both fixtures may be tank-type water closets if connected through a sanitary tee",
        "Vertical offset section vents lower trap per Table 911.3; upper fixture cannot be a WC",
        "The vertical common vent pipe must be at least 3 inches regardless of fixture DFU load",
        "Both connected fixtures must be located on separate building stories or intervals"
      ],
      correct: 1,
      explanation: "Per 2021 IPC / 2024 OPC Section 911.1–911.3, a common vent may serve up to two fixture traps on the same floor level. Where they connect at different elevations (§911.3), the vertical section between connections vents the lower fixture and is sized per Table 911.3, and the upper fixture may not be a water closet (or urinal/food-waste/clothes washer exceeding Table 911.3 limits).",
      reference: "IPC / OPC Sections 911.1–911.3 & Table 911.3"
    },
    {
      id: 377,
      track: "ocilb-trade",
      category: "Drainage, Waste & Vents",
      subtopic: "Branch Interval Definition",
      codeEdition: "2024 OPC / 2021 IPC",
      ohioAmendment: false,
      ohioNote: "Chapter 2 Branch Interval definition is adopted unmodified in OAC 4101:3-2-01.",
      difficulty: "foundational",
      tags: ["branch-interval", "definition", "section-202", "stacks"],
      question: "By IPC Chapter 2 (Section 202) definition, what minimum vertical height of a soil or waste stack constitutes one 'branch interval' (corresponding to a story height)?",
      options: [
        "At least 4 feet",
        "At least 6 feet",
        "At least 8 feet",
        "At least 12 feet"
      ],
      correct: 2,
      explanation: "Per 2021 IPC / 2024 OPC Section 202, a 'Branch Interval' is a vertical measurement of distance, 8 feet (2,438 mm) or more in developed length, between the connections of horizontal branches to a soil or waste stack (generally corresponding to one building story).",
      reference: "IPC / OPC Chapter 2 (Section 202)"
    }
  ];

  _root.QUESTION_BANKS.core2 = core2;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = core2;
  }
})();
