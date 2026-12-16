// Ohio Contractor Plumbing Exam Simulator — Plumbing Math & OSHA Safety Bank (40 Questions)
// IDs 226–265 | Track: ocilb-trade | Category: "Plumbing Math & Safety"
// Sources: Mathematics for Plumbers & Pipefitters (Lee Smith, 8th Ed.),
//          OSHA 29 CFR Part 1926 (Subparts P, X, AA), Modern Plumbing (9th Ed.), 2024 OPC / 2021 IPC

window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS.mathSafety = [
  // ============================================================
  // PLUMBING & PIPEFITTING TRADE MATH (25 questions: id 226–250)
  // ============================================================
  {
    id: 226,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "45-Degree Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "offset", "45-degree", "pipefitting"],
    question: "A 2-inch copper water line must offset 18 inches horizontally using two 45-degree elbows. What is the center-to-center travel distance between the fittings?",
    options: [
      "25.46 inches",
      "21.60 inches",
      "36.00 inches",
      "18.00 inches"
    ],
    correct: 0,
    explanation: "For a 45-degree offset, Travel = Offset × 1.4142 (cosecant of 45°). Multiplying 18 inches × 1.4142 = 25.4556 inches, or 25.46 inches (approximately 25-7/16 inches).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (45° Offset Formula)"
  },
  {
    id: 227,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "45-Degree Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "offset", "45-degree", "travel"],
    question: "Two 45-degree drainage fittings have a center-to-center travel length of 35.35 inches. What is the horizontal offset (set) distance?",
    options: [
      "17.68 inches",
      "21.21 inches",
      "25.00 inches",
      "50.00 inches"
    ],
    correct: 2,
    explanation: "For a 45-degree offset, Offset = Travel ÷ 1.4142 (or Travel × 0.7071): 35.35 ÷ 1.4142 = 25.00 inches. Avoid the common exam traps of multiplying by 1.414 (giving 50.00 in.) or halving travel (17.68 in.).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (45° Offset Formula)"
  },
  {
    id: 228,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Rolling Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "rolling-offset", "45-degree", "pipefitting"],
    question: "A sanitary pipe run makes a 45-degree rolling offset with a 12-inch horizontal roll and a 16-inch vertical rise. What is the center-to-center travel length?",
    options: [
      "28.28 inches",
      "23.09 inches",
      "39.60 inches",
      "20.00 inches"
    ],
    correct: 0,
    explanation: "First find the true offset using the Pythagorean theorem: True Offset = √(12² + 16²) = √(144 + 256) = √400 = 20 inches. Next multiply by the 45° multiplier: Travel = 20 × 1.4142 = 28.28 inches.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Rolling Offsets)"
  },
  {
    id: 229,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Rolling Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "rolling-offset", "pythagorean"],
    question: "What is the true offset (diagonal setback, NOT the travel length) of a rolling offset that has a 9-inch vertical rise and a 12-inch horizontal roll?",
    options: [
      "15.00 inches",
      "10.50 inches",
      "21.00 inches",
      "21.21 inches"
    ],
    correct: 0,
    explanation: "The true offset of a rolling offset is the hypotenuse formed by the rise and roll: True Offset = √(9² + 12²) = √(81 + 144) = √225 = 15.00 inches. (21.21 inches would be the 45° travel length: 15 × 1.4142).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Rolling Offsets)"
  },
  {
    id: 230,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Equal-Spread Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "equal-spread", "parallel-offset", "pipefitting"],
    question: "Two parallel water mains spaced 10 inches center-to-center make a 45-degree equal-spread offset. Using the 45-degree equal-spread constant (0.4142), what is the advance (step-ahead) distance between the two fittings?",
    options: [
      "4.14 inches",
      "7.07 inches",
      "10.00 inches",
      "14.14 inches"
    ],
    correct: 0,
    explanation: "In a 45° equal-spread offset, the advance (step-ahead) equals Spread × tan(22.5°) = Spread × 0.4142. For a 10-inch center-to-center spread: 10 × 0.4142 = 4.14 inches (approximately 4-1/8 inches).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Equal-Spread Offsets)"
  },
  {
    id: 231,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "30-Degree Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "offset", "30-degree"],
    question: "A pipe must offset 14 inches using two 30-degree elbows (cosecant multiplier = 2.000). What is the center-to-center travel length?",
    options: [
      "16.17 inches",
      "19.80 inches",
      "24.25 inches",
      "28.00 inches"
    ],
    correct: 3,
    explanation: "For a 30-degree offset, the travel multiplier (csc 30°) is 2.000, so Travel = 14 × 2.000 = 28.00 inches. (Using 1.414 gives 19.80 in. for a 45° offset, and 1.155 gives 16.17 in. for a 60° offset.)",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (30° Offset Multipliers)"
  },
  {
    id: 232,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "60-Degree Offsets",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "offset", "60-degree"],
    question: "Using two 60-degree elbows (travel multiplier = 1.155), what is the center-to-center travel length required for a 20-inch offset?",
    options: [
      "23.10 inches",
      "40.00 inches",
      "17.32 inches",
      "28.28 inches"
    ],
    correct: 0,
    explanation: "For a 60-degree offset, Travel = Offset × 1.155 (csc 60°), so 20 × 1.155 = 23.10 inches. (Do not multiply by 0.866, which gives the shorter 17.32-in. run, or 1.414, which gives 28.28 in. for 45°.)",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (60° Offset Multipliers)"
  },
  {
    id: 233,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Grade & Fall",
    codeEdition: "2024 OPC / 2021 IPC Table 704.1; Math 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "grade", "fall", "slope"],
    question: "A 3-inch horizontal sanitary drain runs 64 feet at its minimum code slope of 1/8 inch per foot. What is the total vertical fall over the 64-foot run?",
    options: [
      "16 inches",
      "4 inches",
      "12 inches",
      "8 inches"
    ],
    correct: 3,
    explanation: "Total Fall = Length (ft) × Grade (in/ft) = 64 ft × (1/8 in/ft) = 8 inches. Per 2021 IPC / 2024 OPC Table 704.1, 3-inch through 6-inch horizontal drains require a minimum slope of 1/8 inch per foot.",
    reference: "2024 OPC / 2021 IPC Table 704.1; Mathematics for Plumbers & Pipefitters"
  },
  {
    id: 234,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Grade & Fall",
    codeEdition: "2024 OPC / 2021 IPC Table 704.1; Math 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "grade", "invert-elevation"],
    question: "A 2-inch horizontal drain runs 52 feet at a slope of 1/4 inch per foot. If the upstream invert elevation is 98.50 feet, what is the downstream invert elevation?",
    options: [
      "85.50 feet",
      "97.42 feet",
      "97.96 feet",
      "99.58 feet"
    ],
    correct: 1,
    explanation: "Total fall = 52 ft × 0.25 in/ft = 13 inches. Convert inches to feet: 13 ÷ 12 = 1.083 feet. Subtract from upstream invert: 98.50 − 1.083 = 97.42 feet.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Grade & Invert Elevation)"
  },
  {
    id: 235,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Grade & Fall",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "grade", "percent-slope"],
    question: "A building drain drops 15 inches uniformly over a 60-foot horizontal run. What is the slope expressed in inches per foot and as a percentage?",
    options: [
      "1/2 inch per foot (approx. 4.17%)",
      "1/8 inch per foot (approx. 1.04%)",
      "1/4 inch per foot (25.0%)",
      "1/4 inch per foot (approx. 2.08%)"
    ],
    correct: 3,
    explanation: "Slope in in/ft = 15 in ÷ 60 ft = 0.25 (1/4) inch per foot. Percent grade = (15 in ÷ (60 ft × 12 in/ft)) × 100 = (15 ÷ 720) × 100 = 2.083%, or approximately 2.08%.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Percent Grade)"
  },
  {
    id: 236,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Static Head & Pressure",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "pressure", "static-head", "0.433"],
    question: "A water supply main enters a building at 65 PSI static pressure at ground floor level. Neglecting friction losses, what is the static pressure at a fixture located 40 feet vertically above the gauge?",
    options: [
      "82.32 PSI",
      "25.00 PSI",
      "42.20 PSI",
      "47.68 PSI"
    ],
    correct: 3,
    explanation: "Water loses 0.433 PSI for every foot of vertical elevation rise. Pressure loss = 40 ft × 0.433 PSI/ft = 17.32 PSI. Static pressure at fixture = 65 − 17.32 = 47.68 PSI.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Static Head & Pressure)"
  },
  {
    id: 237,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Static Head & Pressure",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "static-head", "pressure", "2.31"],
    question: "What vertical height of water column (static head) is required to develop a gauge pressure of 50 PSI at the base of a riser?",
    options: [
      "21.65 feet",
      "50.00 feet",
      "100.00 feet",
      "115.50 feet"
    ],
    correct: 3,
    explanation: "Each 1 PSI of static pressure corresponds to 2.31 feet of water head (1 ÷ 0.433). Multiplying 50 PSI × 2.31 ft/PSI = 115.50 feet of head.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Static Head Constant 2.31)"
  },
  {
    id: 238,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Static Head & Pressure",
    codeEdition: "2024 OPC / 2021 IPC Section 312.2; Math 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "hydrostatic-test", "head-pressure"],
    question: "During a rough-in hydrostatic test, a 30-foot-tall DWV stack is filled completely with water. Using 0.433 PSI per foot of head, what static water pressure acts on the test plug at the base?",
    options: [
      "6.93 PSI",
      "12.99 PSI",
      "21.65 PSI",
      "69.30 PSI"
    ],
    correct: 1,
    explanation: "Static water pressure equals Head (ft) × 0.433 PSI/ft (since 1 cu ft of water weighs 62.4 lb ÷ 144 sq in/sq ft = 0.433 PSI/ft): 30 ft × 0.433 = 12.99 PSI (~13 PSI). (Multiplying by 2.31 ft/PSI yields the wrong 69.30 trap; per 2024 OPC §312.2.1, section tests require >=10 ft head.)",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed.; 2024 OPC Section 312.2.1"
  },
  {
    id: 239,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Water Weight",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "weight", "water-heater", "gallons"],
    question: "An 80-gallon commercial storage water heater is filled with water. Using 8.33 pounds per gallon, approximately how much does the water alone weigh?",
    options: [
      "333 pounds",
      "500 pounds",
      "666 pounds",
      "960 pounds"
    ],
    correct: 2,
    explanation: "One U.S. gallon of water weighs approximately 8.33 pounds (62.4 lb/ft³ ÷ 7.48 gal/ft³). Total water weight = 80 gal × 8.33 lb/gal = 666.4 pounds (approx. 666 lb).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Weight of Water)"
  },
  {
    id: 240,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Tank & Pipe Volume",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "volume", "cylindrical-tank", "gallons"],
    question: "A vertical cylindrical water storage tank has an inside diameter of 4 feet and an internal height of 6 feet. Approximately how many U.S. gallons does it hold when full? (Use 7.48 gal/cu ft).",
    options: [
      "75 gallons",
      "180 gallons",
      "564 gallons",
      "2,256 gallons"
    ],
    correct: 2,
    explanation: "Radius = 4 ft ÷ 2 = 2 ft. Cylinder volume = π × r² × h = 3.1416 × 2² × 6 = 75.40 cu ft. Capacity in gallons = 75.40 cu ft × 7.48 gal/cu ft ≈ 564 gallons.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Cylindrical Tank Volume)"
  },
  {
    id: 241,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Tank & Pipe Volume",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "pipe-volume", "0.0408", "gallons"],
    question: "Using the pipe gallonage formula Gallons = 0.0408 × d² × L (where d is inside diameter in inches and L is length in feet), approximately how many gallons of water fill 100 feet of 4-inch ID pipe?",
    options: [
      "16.3 gallons",
      "32.6 gallons",
      "65.3 gallons",
      "261.1 gallons"
    ],
    correct: 2,
    explanation: "Constant 0.0408 comes from (pi/4 × 12 in/ft) ÷ 231 cu in/gal. Substituting d = 4 in. and L = 100 ft: Gallons = 0.0408 × 4² × 100 = 0.0408 × 16 × 100 = 65.28 gal (~65.3 gal). Forgetting to square diameter yields 16.3 gal.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Pipe Capacity Constant 0.0408)"
  },
  {
    id: 242,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Tank & Pipe Volume",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["math", "rectangular-tank", "sump", "231"],
    question: "A rectangular sump basin measures 24 inches long by 24 inches wide by 36 inches deep. Using 231 cubic inches per U.S. gallon, what is its total gross capacity?",
    options: [
      "12.0 gallons",
      "62.4 gallons",
      "89.8 gallons",
      "120.0 gallons"
    ],
    correct: 2,
    explanation: "Volume in cubic inches = 24 × 24 × 36 = 20,736 cu in. Divide by 231 cu in/gal: 20,736 ÷ 231 = 89.77 gallons (approx. 89.8 gallons).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Rectangular Volume)"
  },
  {
    id: 243,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Pipe Capacity Ratios",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "pipe-area", "cross-section"],
    question: "Neglecting friction losses, how many 2-inch inside-diameter pipes are required to equal the cross-sectional area of one 6-inch inside-diameter pipe?",
    options: [
      "3 pipes",
      "6 pipes",
      "9 pipes",
      "12 pipes"
    ],
    correct: 2,
    explanation: "Because pipe area is A = 0.7854 × D², cross-sectional area scales with the SQUARE of the diameter ratio: (D₂ ÷ D₁)² = (6 ÷ 2)² = 3² = 9 two-inch pipes (not the linear ratio 6 ÷ 2 = 3).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Pipe Area Ratios)"
  },
  {
    id: 244,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Pipe Capacity Ratios",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["math", "pipe-area", "cross-section"],
    question: "Comparing nominal inside diameters without friction, how many times greater is the cross-sectional area of a 4-inch pipe compared to a 2-inch pipe?",
    options: [
      "8 times",
      "2 times",
      "3 times",
      "4 times"
    ],
    correct: 3,
    explanation: "Using A = 0.7854 × D², area scales by the diameter ratio squared: (4 ÷ 2)² = 2² = 4 times greater (12.566 sq in vs. 3.142 sq in). Avoid the common mistake of dividing 4 ÷ 2 = 2 times.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Pipe Area Ratios)"
  },
  {
    id: 245,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Thermal Expansion",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "thermal-expansion", "pvc"],
    question: "A 100-foot straight run of PVC pipe has a thermal expansion coefficient of 0.00003 in/in/°F. If the pipe temperature rises from 40°F to 90°F (ΔT = 50°F), how much does the pipe expand?",
    options: [
      "1.80 inches",
      "0.90 inches",
      "3.60 inches",
      "0.15 inches"
    ],
    correct: 0,
    explanation: "Convert length to inches: 100 ft × 12 in/ft = 1,200 inches. Linear expansion ΔL = L × α × ΔT = 1,200 × 0.00003 × 50 = 1.80 inches.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Thermal Expansion)"
  },
  {
    id: 246,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Storm Rainfall Flow",
    codeEdition: "2024 OPC / 2021 IPC Section 1106.2.1 & Appendix B",
    ohioAmendment: false,
    ohioNote: "Ohio 100-year, 1-hour rainfall rates in informative IPC Appendix B include Columbus 2.8 in/hr, Cleveland 2.6 in/hr, and Cincinnati 2.9 in/hr.",
    difficulty: "core",
    tags: ["math", "storm-drain", "rainfall", "gpm"],
    question: "Per 2021 IPC / 2024 OPC Section 1106.2.1 (Q = 0.0104 × A × R), what is the storm runoff flow rate in GPM for a 12,000 sq ft flat roof in Columbus, Ohio at a design rainfall rate of 2.8 inches per hour?",
    options: [
      "349 GPM",
      "125 GPM",
      "240 GPM",
      "416 GPM"
    ],
    correct: 0,
    explanation: "Using IPC §1106.2.1 Equation 11-1 (where 0.0104 converts 1 in/hr over 1 sq ft into GPM: 7.48 gal/cu ft ÷ 12 in/ft ÷ 60 min/hr): Q = 0.0104 × 12,000 × 2.8 = 349.44 GPM (~349 GPM). Informative Appendix B lists Columbus at 2.8 in/hr.",
    reference: "2024 OPC / 2021 IPC Section 1106.2.1, Equation 11-1"
  },
  {
    id: 247,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "DFU Continuous Flow",
    codeEdition: "2024 OPC / 2021 IPC Section 709.3",
    ohioAmendment: false,
    ohioNote: "Note per Oct 2025 OAC 4101:3-7-01 §709.3 update, sump pump DFUs do not contribute to overall building drain sizing.",
    difficulty: "core",
    tags: ["math", "dfu", "continuous-flow", "gpm"],
    question: "Per 2021 IPC / 2024 OPC Section 709.3, a continuous-flow fixture discharges 18 GPM into a sanitary drainage branch (not an excluded sump pump). How many drainage fixture units (DFU) does this flow represent?",
    options: [
      "9 DFU",
      "18 DFU",
      "36 DFU",
      "72 DFU"
    ],
    correct: 2,
    explanation: "Per Section 709.3, continuous and semicontinuous flow into a drainage system is computed at 1 GPM = 2 DFU. Therefore, 18 GPM × 2 = 36 DFU.",
    reference: "2024 OPC / 2021 IPC Section 709.3"
  },
  {
    id: 248,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Pipe Cutting Length",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "cut-length", "fitting-allowance", "45-degree"],
    question: "A pipefitter lays out a 45-degree offset with a 20-inch offset distance. If each 45-degree fitting has a fitting take-off (center-to-socket-bottom) allowance of 1.125 inches at each end, what is the approximate end-to-end cut length of the pipe?",
    options: [
      "20.0 inches",
      "27.2 inches",
      "30.5 inches",
      "26.0 inches"
    ],
    correct: 3,
    explanation: "Center-to-center travel = 20 × 1.4142 = 28.28 inches. Subtract the fitting take-off allowance at BOTH ends (2 × 1.125 = 2.25 in.): Cut Length = 28.28 − 2.25 = 26.03 inches (~26.0 in.). Subtracting only one fitting leaves 27.2 in.; adding gives 30.5 in.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Fitting Allowances)"
  },
  {
    id: 249,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Flow Rate & Velocity",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "velocity", "flow-rate", "gpm"],
    question: "Water flows at 6 feet per second through a pipe having an inside cross-sectional area of 0.0218 sq ft. Using Q = A × V and 7.48 gal/cu ft, what is the approximate flow rate in GPM?",
    options: [
      "8 GPM",
      "29 GPM",
      "59 GPM",
      "118 GPM"
    ],
    correct: 2,
    explanation: "Flow in cubic feet per second = 0.0218 sq ft × 6 ft/s = 0.1308 cu ft/s. Multiply by 60 seconds/min = 7.848 cu ft/min. Convert to gallons: 7.848 × 7.48 = 58.7 GPM (approx. 59 GPM).",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Velocity & Flow Rate)"
  },
  {
    id: 250,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Pump Horsepower",
    codeEdition: "Mathematics for Plumbers & Pipefitters 8th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "advanced",
    tags: ["math", "pump", "horsepower", "head"],
    question: "A domestic booster pump delivers 50 GPM against 92 feet of total dynamic head. Using WHP = (GPM × Head) ÷ 3,960, what is the theoretical water horsepower (WHP)?",
    options: [
      "1.16 WHP",
      "2.32 WHP",
      "4.60 WHP",
      "0.58 WHP"
    ],
    correct: 0,
    explanation: "Water Horsepower WHP = (GPM × Head) ÷ 3,960 (since 1 HP = 33,000 ft·lb/min ÷ 8.33 lb/gal ≈ 3,960): (50 × 92) ÷ 3,960 = 4,600 ÷ 3,960 = 1.1616 WHP (~1.16 WHP). Actual pump motor BHP then divides WHP by pump efficiency.",
    reference: "Mathematics for Plumbers & Pipefitters 8th Ed. (Water Horsepower)"
  },

  // ============================================================
  // OSHA CONSTRUCTION SAFETY & TRADE PRACTICE (15 questions: id 251–265)
  // ============================================================
  {
    id: 251,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Trenching & Excavation",
    codeEdition: "OSHA 29 CFR 1926 Subpart P",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "trenching", "cave-in", "1926.652"],
    question: "Per OSHA 29 CFR 1926.652, an adequate cave-in protective system (sloping, shoring, or trench box) is generally required in any trench excavation reaching what depth or greater (unless entirely in stable rock)?",
    options: [
      "3 feet",
      "4 feet",
      "5 feet",
      "6 feet"
    ],
    correct: 2,
    explanation: "Per 29 CFR 1926.652(a)(1), employees in excavations 5 feet deep or deeper must be protected from cave-ins by an adequate protective system unless excavated entirely in stable rock. Trenches under 5 feet still require protection if a competent person identifies cave-in potential.",
    reference: "OSHA 29 CFR 1926.652(a)(1)"
  },
  {
    id: 252,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Trenching & Excavation",
    codeEdition: "OSHA 29 CFR 1926 Subpart P",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "trenching", "egress", "ladder"],
    question: "Per OSHA 29 CFR 1926.651(c)(2), a stairway, ladder, or ramp for safe egress must be provided in trenches 4 feet or more deep so that lateral travel distance never exceeds:",
    options: [
      "15 feet",
      "25 feet",
      "35 feet",
      "50 feet"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1926.651(c)(2), trench excavations 4 feet or deeper must have a stairway, ladder, ramp, or other safe means of egress located so as to require no more than 25 feet of lateral travel for employees.",
    reference: "OSHA 29 CFR 1926.651(c)(2)"
  },
  {
    id: 253,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Trenching & Excavation",
    codeEdition: "OSHA 29 CFR 1926 Subpart P",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "trenching", "spoil-pile"],
    question: "Per OSHA 29 CFR 1926.651(j)(2), excavated soil (spoil piles), piping, and heavy equipment must be kept at least how far back from the edge of an excavation?",
    options: [
      "1 foot",
      "2 feet",
      "4 feet",
      "5 feet"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1926.651(j)(2), excavated materials, tools, and other loads that could pose a hazard by falling or rolling into an excavation must be kept at least 2 feet back from the edge (or restrained by retaining devices).",
    reference: "OSHA 29 CFR 1926.651(j)(2)"
  },
  {
    id: 254,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Trenching & Excavation",
    codeEdition: "OSHA 29 CFR 1926 Subpart P, Appendix B",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "soil-classification", "sloping", "type-c"],
    question: "Under OSHA 29 CFR 1926 Subpart P Table B-1, what is the maximum allowable slope (Horizontal:Vertical) for a simple-slope excavation up to 20 feet deep in Type C soil?",
    options: [
      "1/2:1 (63 degrees)",
      "3/4:1 (53 degrees)",
      "1:1 (45 degrees)",
      "1-1/2:1 (34 degrees)"
    ],
    correct: 3,
    explanation: "Per 29 CFR 1926 Subpart P Appendix B Table B-1, maximum allowable slopes for excavations 20 ft or less deep are: Type A = 3/4:1 (53°), Type B = 1:1 (45°), and Type C = 1-1/2:1 (34°). Type C is the least stable cohesive/granular soil.",
    reference: "OSHA 29 CFR 1926 Subpart P, Appendix B Table B-1"
  },
  {
    id: 255,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Trenching & Excavation",
    codeEdition: "OSHA 29 CFR 1926 Subpart P, Appendix B",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "soil-classification", "sloping", "type-a"],
    question: "Under OSHA 29 CFR 1926 Subpart P Table B-1, what is the maximum allowable simple slope for a trench 20 feet or less deep excavated in Type A soil (not short-term)?",
    options: [
      "3/4:1 (53 degrees)",
      "1:1 (45 degrees)",
      "1-1/4:1 (39 degrees)",
      "1-1/2:1 (34 degrees)"
    ],
    correct: 0,
    explanation: "Per 29 CFR 1926 Subpart P Appendix B Table B-1, Type A cohesive soil allows a maximum slope of 3/4 horizontal to 1 vertical (53°) for excavations up to 20 feet deep.",
    reference: "OSHA 29 CFR 1926 Subpart P, Appendix B Table B-1"
  },
  {
    id: 256,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Competent Person",
    codeEdition: "OSHA 29 CFR 1926 Subpart P",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "competent-person", "inspection", "trenching"],
    question: "Per OSHA 29 CFR 1926.651(k)(1), how frequently must a competent person perform daily excavation inspections?",
    options: [
      "Once weekly unless trench depth exceeds 10 feet",
      "Before shift, as needed, and after rain/hazard changes",
      "Only when soil classification visibly changes",
      "Only after workers report wall fissuring/cracking"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1926.651(k)(1), daily inspections of excavations, adjacent areas, and protective systems must be made by a competent person prior to the start of work, as needed throughout the shift, and after every rainstorm or other hazard-increasing occurrence.",
    reference: "OSHA 29 CFR 1926.651(k)(1)"
  },
  {
    id: 257,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Underground Utilities",
    codeEdition: "OSHA 29 CFR 1926.651(b)",
    ohioAmendment: false,
    ohioNote: "In Ohio, ORC 3781.25–.32 requires notifying OHIO811 at least 48 hours (excluding weekends/holidays) before excavating.",
    difficulty: "core",
    tags: ["osha", "utilities", "excavation", "811"],
    question: "Per OSHA 29 CFR 1926.651(b)(3), when excavation operations approach the estimated location of underground sewer, water, gas, or electric lines, how must the exact location be determined?",
    options: [
      "By excavating rapidly with a toothed backhoe bucket to expose the utility",
      "By safe and acceptable means such as hand digging or vacuum excavation",
      "By probing only if the utility is pressurized gas",
      "No verification is needed once utility paint marks are placed"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1926.651(b)(3), when excavation approaches the estimated location of underground installations, the exact location must be determined by safe and acceptable means (e.g., hand tools or non-destructive potholing) to prevent utility strikes.",
    reference: "OSHA 29 CFR 1926.651(b)(3)"
  },
  {
    id: 258,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Hazardous Atmospheres",
    codeEdition: "OSHA 29 CFR 1926.651(g)",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "atmosphere", "trenching", "oxygen"],
    question: "Per OSHA 29 CFR 1926.651(g)(1)(i), atmospheric testing must be conducted before employees enter any excavation deeper than what threshold where oxygen deficiency or hazardous atmosphere could reasonably exist?",
    options: [
      "2 feet",
      "4 feet",
      "6 feet",
      "10 feet"
    ],
    correct: 1,
    explanation: "Per 29 CFR 1926.651(g)(1)(i), where oxygen deficiency (less than 19.5% oxygen) or a hazardous atmosphere exists or could reasonably exist (such as near sanitary sewers, gas mains, or landfills), the atmosphere in excavations greater than 4 feet deep must be tested before entry.",
    reference: "OSHA 29 CFR 1926.651(g)(1)(i)"
  },
  {
    id: 259,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Ladders",
    codeEdition: "OSHA 29 CFR 1926 Subpart X",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "ladders", "1926.1053"],
    question: "Per OSHA 29 CFR 1926.1053(b)(1), when using a portable extension ladder to access a roof or upper landing surface, the side rails must extend at least how far above the upper landing?",
    options: [
      "3 feet",
      "4 feet",
      "1 foot",
      "2 feet"
    ],
    correct: 0,
    explanation: "Per 29 CFR 1926.1053(b)(1), portable ladder side rails must extend at least 3 feet above the upper landing surface to which the ladder provides access (or be secured at the top with a grasping device provided).",
    reference: "OSHA 29 CFR 1926.1053(b)(1)"
  },
  {
    id: 260,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Ladders",
    codeEdition: "OSHA 29 CFR 1926 Subpart X",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "ladders", "4-to-1-ratio"],
    question: "Per OSHA 29 CFR 1926.1053(b)(5)(i), a non-self-supporting extension ladder leaning against a wall with a 20-foot working length must have its base placed approximately how far horizontally from the wall?",
    options: [
      "2 feet (1/10 working length)",
      "4 feet (1/5 working length)",
      "5 feet (1/4 working length)",
      "10 feet (1/2 working length)"
    ],
    correct: 2,
    explanation: "Per 29 CFR 1926.1053(b)(5)(i), non-self-supporting ladders must be set at an angle where the horizontal distance from the top support to the foot is approximately one-quarter (1/4) of the working length: 20 ft ÷ 4 = 5 feet.",
    reference: "OSHA 29 CFR 1926.1053(b)(5)(i)"
  },
  {
    id: 261,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "OSHA Confined Spaces",
    codeEdition: "OSHA 29 CFR 1926 Subpart AA",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "confined-space", "atmospheric-testing"],
    question: "Per OSHA 29 CFR 1926.1204 (Confined Spaces in Construction), what is the mandatory sequential order for pre-entry atmospheric testing of a manhole, vault, or pit?",
    options: [
      "Flammable gases first, oxygen content second, carbon dioxide third",
      "Testing order does not matter if a multi-gas meter is used",
      "Toxic gases first, flammable vapors second, oxygen third",
      "Oxygen content first, flammable gases/vapors second, toxic air contaminants third"
    ],
    correct: 3,
    explanation: "Per 29 CFR 1926.1204(e)(3), atmospheres must be tested in strict sequence: (1) Oxygen (19.5%–23.5%), because catalytic LEL sensors require oxygen to function accurately; (2) Flammable/combustible gases and vapors (<10% LFL); and (3) Toxic gases and vapors (e.g., H₂S, CO).",
    reference: "OSHA 29 CFR 1926.1204(e)(3)"
  },
  {
    id: 262,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Lockout/Tagout & Energy Isolation",
    codeEdition: "OSHA 29 CFR 1926.417 / 1910.147",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "foundational",
    tags: ["osha", "lockout-tagout", "loto", "electrical-safety"],
    question: "Before replacing a commercial boiler circulator pump or electric water heater element, what is the required lockout/tagout procedure?",
    options: [
      "Have a helper stand next to the main electrical panel",
      "Turn off the wall switch and tape a warning note over it",
      "Wear insulated gloves while working on the live circuit",
      "De-energize the circuit, apply a personal lock and tag on the isolating device, and verify zero energy state"
    ],
    correct: 3,
    explanation: "Per OSHA 29 CFR 1926.417 and 1910.147, equipment must be de-energized, locked and tagged out at the energy-isolating disconnect by the employee performing the work, and tested to verify a zero-energy state before servicing.",
    reference: "OSHA 29 CFR 1926.417 / 1910.147"
  },
  {
    id: 263,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Hot Work & Soldering/Brazing",
    codeEdition: "OSHA 29 CFR 1926.352 / NFPA 51B; Modern Plumbing 9th Ed.",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["osha", "hot-work", "fire-watch", "brazing"],
    question: "When brazing or soldering with an open flame in a commercial building near combustible materials that cannot be relocated 35 feet away, what fire protection measure is required per OSHA 1926.352 and NFPA 51B?",
    options: [
      "Connect a garden hose anywhere on the building site",
      "Shield within 35 ft, extinguisher ready, 30-min fire watch",
      "No fire watch needed when using propane or MAPP",
      "Only wet adjacent wood studs with water first"
    ],
    correct: 1,
    explanation: "Per OSHA 29 CFR 1926.352 and NFPA 51B, combustibles within 35 feet must be relocated or protected with fire-resistant shields/blankets, extinguishing equipment must be immediately available, and a fire watch must be posted during hot work and for at least 30 minutes (or per site permit) after completion.",
    reference: "OSHA 29 CFR 1926.352; NFPA 51B; Modern Plumbing 9th Ed."
  },
  {
    id: 264,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Brazing & Medical Gas Practice",
    codeEdition: "Modern Plumbing 9th Ed.; NFPA 99 / 2024 OPC Ch. 12",
    ohioAmendment: false,
    ohioNote: "",
    difficulty: "core",
    tags: ["modern-plumbing", "brazing", "nitrogen-purge", "copper"],
    question: "Why must oil-free dry nitrogen be continuously purged through copper piping while brazing medical gas or refrigeration lines?",
    options: [
      "To displace oxygen inside the pipe and prevent internal copper oxide scale formation",
      "To cool the joint rapidly so flux sets properly",
      "To increase the flame temperature of the torch",
      "To pressure-test the joint simultaneously during brazing"
    ],
    correct: 0,
    explanation: "Purging with oil-free dry nitrogen displaces oxygen inside heated copper tubing during brazing, preventing dark copper oxide scale from flaking off inside the line and fouling valves or medical gas outlets.",
    reference: "Modern Plumbing 9th Ed.; NFPA 99; 2024 OPC Section 1202.1"
  },
  {
    id: 265,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Pipe Joining & Tool Practice",
    codeEdition: "2024 OPC (OAC 4101:3-7-01) / 2021 IPC 705.10.2",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01(J) modifies Section 705.10.2 by deleting 'purple' and 'not purple in color' primer color mandates and replacing 'third party certified' with 'listed by an approved agency'.",
    difficulty: "foundational",
    tags: ["modern-plumbing", "ohio-amendment", "pvc", "solvent-cement", "primer", "section-705.10.2"],
    question: "When making a solvent-cemented PVC DWV joint under Ohio Plumbing Code Section 705.10.2 (OAC 4101:3-7-01), which step is required before applying solvent cement (unless meeting the <=4-inch nonpressure DWV listed-cement exception)?",
    options: [
      "Heat the fitting socket slightly with a propane torch",
      "Square-cut, deburr, and apply ASTM F656 primer (need not be purple)",
      "Apply PTFE paste over the chamfered pipe end",
      "Roughen the fitting socket using 60-grit emery cloth"
    ],
    correct: 1,
    explanation: "Per Section 705.10.2 and Modern Plumbing, PVC solvent-cemented joints require square cutting, deburring/chamfering, and applying primer conforming to ASTM F656 before ASTM D2564 cement. Importantly, Ohio Amendment OAC 4101:3-7-01(J) DELETES the model IPC 'purple' primer color requirement (allowing clear or colored ASTM F656 primer) and replaces 'third party certified' with 'listed by an approved agency' for the <=4-inch nonpressure PVC DWV primerless exception.",
    reference: "2024 OPC (OAC 4101:3-7-01) Section 705.10.2; Modern Plumbing 9th Ed."
  },
  {
    id: 380,
    track: "ocilb-trade",
    category: "Plumbing Math & Safety",
    subtopic: "Ohio 811 Underground Utility Notice",
    codeEdition: "ORC 3781.25–.32 (OHIO811)",
    ohioAmendment: true,
    ohioNote: "Ohio-specific excavation statute: ORC §3781.28 (as updated by HB 227) requires notifying OHIO811 at least 2 working days (48 hours) excluding weekends/holidays, up to 16 calendar days before digging.",
    difficulty: "foundational",
    tags: ["ohio-law", "ohio811", "excavation", "orc-3781.28", "safety"],
    question: "Under Ohio's underground utility damage prevention law (ORC §3781.28 / OHIO811), how far in advance must a contractor notify OHIO811 before beginning trenching or excavation?",
    options: [
      "At least 24 hours (1 calendar day) prior to digging",
      "At least 2 working days (48 hrs), excluding weekends/holidays (max 16 days)",
      "At least 7 calendar days prior to digging",
      "Only when excavating deeper than 5 feet on public right-of-way"
    ],
    correct: 1,
    explanation: "Per ORC §3781.28 (OHIO811), excavators must notify the protection service at least 2 working days (48 hours), excluding weekends and legal holidays, and not more than 16 calendar days before commencing excavation, regardless of trench depth, so underground utility owners can mark facilities.",
    reference: "ORC §§3781.25–3781.32 (OHIO811)"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = window.QUESTION_BANKS.mathSafety;
}
