// Ohio Contractor Plumbing Exam Simulator — Ohio Amendments & Fuel Gas Bank (IDs 101-170)
// IDs 101-145 (45 Qs): Ohio Plumbing Code Amendments Spotlight (OAC 4101:3-1 to 4101:3-15, Mar 1, 2024 & Oct 15, 2025 updates;
//   plus OEPA OAC 3745-95/3745-42, ODH OAC 3701-28, Ohio Boiler 4101:4, OBC Ch 1/11/30, RCO 2501.1)
// IDs 146-170 (25 Qs): Fuel Gas (2021 IFGC)

window.QUESTION_BANKS = window.QUESTION_BANKS || {};

window.QUESTION_BANKS.ohioAmendments = [
  // ============================================================
  // PART A: OHIO PLUMBING CODE AMENDMENTS SPOTLIGHT (45 Qs: 101-145)
  // ============================================================
  {
    id: 101,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Ohio Code Scope & RCO Interface",
    codeEdition: "2024 OPC (OAC 4101:3) / RCO 2501.1",
    ohioAmendment: true,
    ohioNote: "Ohio does NOT use the IRC Chapter 25-33 plumbing chapters; RCO Section 2501.1 (OAC 4101:8-25-01) points 1-, 2-, and 3-family dwellings directly to the Ohio Plumbing Code (OAC 4101:3).",
    difficulty: "foundational",
    tags: ["ohio-amendment", "rco-2501.1", "oac-4101-3", "code-edition"],
    question: "Under Ohio building regulations (RCO Section 2501.1 / OAC 4101:8-25-01), which plumbing code governs plumbing systems in one-, two-, and three-family dwellings as well as commercial buildings?",
    options: [
      "The Uniform Plumbing Code (UPC)",
      "The unamended 2021 International Residential Code (IRC) Part VII",
      "The 2024 Ohio Plumbing Code (OAC Chapter 4101:3, based on 2021 IPC with Ohio amendments)",
      "Local county health ordinances only without state plumbing rules"
    ],
    correct: 2,
    explanation: "Unlike states that adopt IRC Chapters 25–33 for houses, Ohio incorporates the 2021 IPC (Chapters 2–15) with state amendments as the 2024 Ohio Plumbing Code (OAC Chapter 4101:3, effective March 1, 2024) and directs 1-, 2-, and 3-family dwellings under the Residential Code of Ohio (RCO §2501.1) to comply with the Ohio Plumbing Code (with targeted 1–3 family exceptions embedded inside OAC 4101:3).",
    reference: "OAC 4101:3-1-01 & OAC 4101:8-25-01 (RCO Section 2501.1)"
  },
  {
    id: 102,
    track: "ocilb-trade",
    category: "General Knowledge",
    subtopic: "Ohio Rules of Construction",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-1-01 §101.1.1 & §101.3 delete IPC Ch. 1 administration (§§103–115), defer to OBC Chapter 1 (OAC 4101:1-1-01), and substitute 'approvals' for 'permits'.",
    difficulty: "core",
    tags: ["ohio-amendment", "oac-4101-3-1", "obc-chapter-1", "approvals"],
    question: "In OAC 4101:3-1-01 (Ohio Plumbing Code Administration), how are IPC Chapter 1 administrative sections (permits, inspections, board of appeals) handled in Ohio?",
    options: [
      "Adopted verbatim from 2021 IPC Chapter 1 without edits",
      "Deleted and deferred to OBC Chapter 1 (OAC 4101:1-1-01)",
      "Deferred exclusively to federal OSHA inspectors",
      "Controlled solely by the 2021 Existing Building Code"
    ],
    correct: 1,
    explanation: "OAC 4101:3-1-01 Section 101.3 deletes the model IPC Chapter 1 enforcement mechanics and directs users to Chapter 1 of the Ohio Building Code (OBC, OAC 4101:1-1-01) or the RCO. Under OBC rules of construction, model-code references to 'permits' correspond to 'approvals' issued by certified building departments (or DIC/health districts under ORC 3703).",
    reference: "OAC 4101:3-1-01 Sections 101.1.1 & 101.3"
  },
  {
    id: 103,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Ohio Building Official & Jurisdiction",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-2-01 modifies 'Code Official' / 'Building Official' to mean the DIC Superintendent or local certified building official per ORC §3781.10, while ORC §3781.03 & §3703 define health district and city engineer sewer boundaries.",
    difficulty: "core",
    tags: ["ohio-amendment", "definitions", "building-official", "orc-3781"],
    question: "Under OAC 4101:3-2-01 and ORC Chapter 3781, who serves as the 'Building Official' enforcing the Ohio Plumbing Code when a municipality or county does not have a certified building department?",
    options: [
      "The municipal city engineer automatically",
      "Any licensed OCILB master plumber on the job",
      "The Ohio EPA Environmental Director",
      "The DIC Superintendent or certified county health district"
    ],
    correct: 3,
    explanation: "Per OAC 4101:3-2-01 and ORC §3781.10, 'Building Official' refers to the Superintendent of the Division of Industrial Compliance (Department of Commerce) or the certified local building official (with certified health districts holding plumbing inspection authority where designated under ORC Chapter 3703).",
    reference: "OAC 4101:3-2-01 & ORC §§3781.10, 3703.01"
  },
  {
    id: 104,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Recycled Water Discharge Exceptions",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §301.3 adds Ohio exceptions allowing bathtubs, showers, lavatories, clothes washers, and laundry trays to discharge to OEPA (OAC 3745-42) or ODH (OAC 3701-28) recycled water systems.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-301.3", "recycled-water", "oepa", "odh"],
    question: "Under OAC 4101:3-3-01 Section 301.3, fixtures such as bathtubs, showers, lavatories, and clothes washers may be exempted from discharging directly to the sanitary drainage system when discharging to an approved recycled water system regulated by which Ohio agencies?",
    options: [
      "Ohio EPA (OAC 3745-42) or Ohio Department of Health (OAC 3701-28)",
      "Ohio Department of Transportation or ODNR",
      "OCILB or Ohio Bureau of Workers' Compensation",
      "Local fire marshal offices only"
    ],
    correct: 0,
    explanation: "Ohio Amendment OAC 4101:3-3-01 modifies IPC Section 301.3 to permit bathtubs, showers, lavatories, clothes washers, and laundry trays to discharge into approved recycled water systems regulated under Ohio EPA rules (OAC Chapter 3745-42) or Ohio Department of Health private water rules (OAC Chapter 3701-28).",
    reference: "OAC 4101:3-3-01 Section 301.3"
  },
  {
    id: 105,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Listed Plumbing Products",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §303.3 replaces 'third party certification' with 'listed' to align with Ohio Board of Building Standards product listing terminology.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-303.3", "listed", "plastic-pipe"],
    question: "In OAC 4101:3-3-01 Section 303.3 (Plastic pipe, fittings and components), how does Ohio modify the model 2021 IPC phrase 'third party certification'?",
    options: [
      "Deletes all certification requirements for plastic pipe",
      "Replaces 'third party certification' with the term 'listed'",
      "Requires Ohio EPA laboratory testing on every jobsite",
      "Limits plastic fittings exclusively to ASTM D2665"
    ],
    correct: 1,
    explanation: "Ohio Amendment OAC 4101:3-3-01 modifies IPC Section 303.3 by replacing 'third party certification' with 'listed' (indicating the product is included in a list published by an approved agency conforming to applicable standards such as NSF 14).",
    reference: "OAC 4101:3-3-01 Section 303.3"
  },
  {
    id: 106,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Building Sewer Burial Depth Deletion",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 DELETES IPC Section 305.4.1 (Sewer depth) in its entirety because exterior building sewers outside the structure fall under local sewer purveyor / city engineer / health district authority.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-305.4.1", "sewer-depth", "deleted-section"],
    question: "How does the 2024 Ohio Plumbing Code (OAC 4101:3-3-01) address IPC Section 305.4.1 (Building sewer minimum burial depth)?",
    options: [
      "Requires sewers at least 6 inches above the frost line",
      "Reduces minimum sewer cover to 4 inches statewide",
      "Mandates a fixed 48-inch statewide sewer cover depth",
      "Deletes §305.4.1, leaving sewer depth to local authorities"
    ],
    correct: 3,
    explanation: "OAC 4101:3-3-01 retains IPC Section 305.4 for exterior water supply depth (>=6 in below frost line and >=12 in below grade) but DELETES Section 305.4.1 (Sewer depth) because outside building sewer connections are regulated locally by municipal engineers, sewer purveyors, or health districts under ORC §3781.03.",
    reference: "OAC 4101:3-3-01 Section 305.4.1 (Deleted)"
  },
  {
    id: 107,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Flood Hazard Plumbing Components",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §309.2 deletes items 2, 3, and 6 from the model IPC flood hazard list (retaining water service pipes, sanitary drainage piping, storm drainage piping, and other plumbing fixtures/equipment) to align with OBC §1612.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-309.2", "flood-hazard", "obc-1612"],
    question: "Under OAC 4101:3-3-01 Section 309.2 (Flood hazard), plumbing systems in structures located in flood hazard areas must be located and installed in accordance with which Ohio Building Code section?",
    options: [
      "OBC Section 903",
      "OBC Section 1612",
      "OBC Section 2902",
      "OBC Section 3109"
    ],
    correct: 1,
    explanation: "Per OAC 4101:3-3-01 Section 309.2, plumbing systems, piping, and equipment (including water service, sanitary drainage, storm drainage, and fixtures) in flood hazard areas must comply with OBC Section 1612 (Flood Loads), with Ohio deleting several redundant model-code line items.",
    reference: "OAC 4101:3-3-01 Section 309.2 (OBC Section 1612)"
  },
  {
    id: 108,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "DWV Air Test Relief Valve Mandate",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §312.2.2 replaces deleted §312.3 and requires dual pressure relief valves rated at 7.5 psig during the 5 PSI DWV rough-in air test.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-312.2.2", "air-test", "relief-valves"],
    question: "When conducting a 5 PSI DWV rough-in air test under Ohio Plumbing Code Section 312.2.2 (with manufacturer permission), what overpressure protection is required on the test setup?",
    options: [
      "A 30 psig water-heater T&P valve",
      "No relief device is required if an oil-free compressor is used",
      "A single 15 psig ball valve",
      "Dual pressure relief valves rated at 7.5 psig"
    ],
    correct: 3,
    explanation: "OAC 4101:3-3-01 replaces base IPC Section 312.3 with Section 312.2.2, permitting a 5 PSI (10-inch Hg) DWV air test for at least 15 minutes when allowed by the pipe, fitting, and solvent cement manufacturers and protected by dual pressure relief valves rated at 7.5 psig.",
    reference: "OAC 4101:3-3-01 Section 312.2.2"
  },
  {
    id: 109,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Deleted Sewer Tests & Alt DWV Tests",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 DELETES IPC §§312.3 (DWV air), 312.6 (gravity sewer), and 312.7 (forced sewer), while adding §312.2.3 (alternative compressed gas or vacuum DWV rough-in test per manufacturer instructions).",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-312.2.3", "section-312.6", "deleted-section"],
    question: "Which pair of model IPC Section 312 testing provisions are DELETED in the 2024 Ohio Plumbing Code (OAC 4101:3-3-01) because exterior site sewers are regulated locally?",
    options: [
      "Section 312.6 (Gravity sewer test) and Section 312.7 (Forced sewer test)",
      "Section 312.1 (Required tests) and Section 312.10 (Backflow testing)",
      "Section 312.2 (DWV water test) and Section 312.5 (water supply test)",
      "Section 312.8 (Storm drainage test) and Section 312.9 (Shower liner test)"
    ],
    correct: 0,
    explanation: "OAC 4101:3-3-01 deletes IPC Sections 312.3 (moved into §312.2.2), 312.6 (Gravity sewer test), and 312.7 (Forced sewer test), while adding §312.2.3 to allow manufacturer-published alternative compressed gas or vacuum DWV rough-in tests.",
    reference: "OAC 4101:3-3-01 Sections 312.2.3, 312.6 & 312.7"
  },
  {
    id: 110,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Shower Liner Test Dwelling Exception",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §312.9 exempts 1-, 2-, and 3-family dwellings from the 2-inch / 15-minute shower liner flood test unless required by the liner manufacturer's installation instructions.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-312.9", "shower-liner", "residential-exception"],
    question: "Under Ohio Plumbing Code Section 312.9, when is the 2-inch water flood test for a shower pan/liner NOT required?",
    options: [
      "In all commercial hotel and motel guest rooms",
      "In hospital patient bathrooms and care units",
      "Whenever PVC pipe serves the shower drain",
      "In 1-, 2-, and 3-family dwellings (unless mfr requires it)"
    ],
    correct: 3,
    explanation: "While base 2021 IPC Section 312.9 requires plugging and filling every site-built shower liner with 2 inches of water for 15 minutes, OAC 4101:3-3-01 adds an exception exempting one-, two-, and three-family dwellings unless the liner manufacturer's installation instructions require the test.",
    reference: "OAC 4101:3-3-01 Section 312.9"
  },
  {
    id: 111,
    track: "ocilb-trade",
    category: "General Regulations",
    subtopic: "Isolation vs OEPA Containment Backflow",
    codeEdition: "2024 OPC (OAC 4101:3) & OEPA 3745-95",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-3-01 §312.10 separates premise isolation backflow devices (tested annually at least every 12 months under OPC) from service-entrance containment devices governed by Ohio EPA OAC 3745-95-06.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-312.10", "backflow-testing", "oepa-3745-95"],
    question: "Under OAC 4101:3-3-01 Section 312.10.2, how often must testable premise-isolation backflow prevention assemblies (RPZ, DCVA, PVB) be tested after initial installation or repair?",
    options: [
      "Once every 5 years",
      "Once every 3 years",
      "At least annually (every 12 months)",
      "Only upon change of building ownership"
    ],
    correct: 2,
    explanation: "Per OAC 4101:3-3-01 Sections 312.10.1 and 312.10.2, testable isolation backflow prevention assemblies (RPZ, double check, pressure vacuum breaker, etc.) must be tested upon installation, relocation, or repair, and at least annually (every 12 months). Containment backflow devices at the public water service are separately regulated by Ohio EPA under OAC Chapter 3745-95.",
    reference: "OAC 4101:3-3-01 Section 312.10 & OAC 3745-95-06"
  },
  {
    id: 112,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Small Building Fixture Exemption",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 §403.1 exempts buildings less than 100 sq ft in floor area when plumbing facilities are available within 500 feet.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-403.1", "small-buildings", "500-feet"],
    question: "Under Ohio Plumbing Code Section 403.1, plumbing facilities are NOT required inside a building that is less than what square footage if accessible facilities are available within 500 feet?",
    options: [
      "50 square feet",
      "100 square feet",
      "250 square feet",
      "500 square feet"
    ],
    correct: 1,
    explanation: "Ohio Amendment OAC 4101:3-4-01 Section 403.1 adds an exception stating that plumbing facilities are not required in buildings less than 100 square feet in area provided toilet facilities are available within 500 feet of the building (e.g., detached guard booths, kiosks, or ticket stands).",
    reference: "OAC 4101:3-4-01 Section 403.1"
  },
  {
    id: 113,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Alternate Occupant Load on CofO",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 §403.1 allows the building official to adjust minimum plumbing fixture counts when actual occupant load differs from OBC §1004 calculations, provided the alternate load is documented on the Certificate of Occupancy.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-403.1", "occupant-load", "certificate-of-occupancy"],
    question: "Under OAC 4101:3-4-01 Section 403.1, when a building owner demonstrates that the actual occupant load is significantly lower than calculated under OBC Section 1004, how may minimum plumbing fixture counts be adjusted?",
    options: [
      "Only Group R residential buildings may adjust occupant loads",
      "The plumber may reduce fixture counts arbitrarily without building department review",
      "No adjustments are ever permitted below Table 403.1 egress-based counts",
      "The building official may approve an adjusted fixture count provided the actual occupant load is documented on the Certificate of Occupancy"
    ],
    correct: 3,
    explanation: "OAC 4101:3-4-01 modifies IPC Section 403.1 to allow the building official to base minimum plumbing fixture calculations on the actual occupant load rather than OBC Section 1004 egress factors, provided that adjusted occupant load is recorded on the Certificate of Occupancy.",
    reference: "OAC 4101:3-4-01 Section 403.1"
  },
  {
    id: 114,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Single-User Restrooms in Schools & Higher Ed",
    codeEdition: "2024 OPC (OAC 4101:3, Oct 2025)",
    ohioAmendment: true,
    ohioNote: "Oct 15, 2025 OAC 4101:3-4-01 §403.2 Exception 6 excludes Group E occupancies and institutions of higher education from the single-user mixed-gender exemption.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-403.2", "oct-2025", "higher-education", "group-e"],
    question: "Under OAC 4101:3-4-01 Section 403.2 Exception 6 (updated October 15, 2025), which occupancies are specifically EXCLUDED from using mixed-sex single-user toilet rooms in lieu of separate sex-designated facilities?",
    options: [
      "Group B business offices and Group M retail stores",
      "Group E educational occupancies and institutions of higher education",
      "Group A-2 restaurants and Group S warehouses",
      "Group F factories and Group R hotels"
    ],
    correct: 1,
    explanation: "Per OAC 4101:3-4-01 Section 403.2 Exception 6 (effective October 15, 2025), 'In other than Group E occupancies and institutions of higher education,' separate facilities are not required where single-user toilet rooms with a water closet and lavatory are designed for use by both sexes (consistent with ORC §3345.90 / school facility legislation).",
    reference: "OAC 4101:3-4-01 Section 403.2 Exception 6 (Oct 2025)"
  },
  {
    id: 115,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Controlled-Access Public Restrooms",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 §403.3.1 permits building owners to control access to required public/employee toilet facilities (key, code, etc.) if a sign instructs occupants how to obtain access, and excludes non-public spaces from public routes.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-403.3.1", "controlled-access", "signage"],
    question: "Under Ohio Plumbing Code Section 403.3.1, may a building owner lock or control access to required public toilet facilities (such as with a key or keypad code)?",
    options: [
      "No — public restrooms must stay unlocked always",
      "Yes, if signage tells users how to obtain entry",
      "Yes, only inside Group I detention facilities",
      "Yes, without posting any access instructions"
    ],
    correct: 1,
    explanation: "OAC 4101:3-4-01 Section 403.3.1 explicitly allows building owners to control access to required toilet facilities (e.g., via key or access code) provided signage is posted instructing users how to gain entry, while also prohibiting public restroom paths through kitchens, storage rooms, closets, or similar non-public areas.",
    reference: "OAC 4101:3-4-01 Section 403.3.1"
  },
  {
    id: 116,
    track: "ocilb-trade",
    category: "Plumbing Fixtures",
    subtopic: "Swimming Pool Fixture Counts",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-4-01 Table 403.1 Footnote f directs public swimming pool minimum plumbing fixtures to Ohio Building Code Section 3109.3.3.",
    difficulty: "core",
    tags: ["ohio-amendment", "table-403.1", "swimming-pools", "obc-3109"],
    question: "Per OAC 4101:3-4-01 Table 403.1 Footnote f, where are the minimum required number, type, and location of plumbing fixtures for public swimming pools specified in Ohio?",
    options: [
      "Ohio Building Code Section 3109.3.3",
      "OSHA 29 CFR 1926 Subpart P",
      "Ohio Plumbing Code Chapter 13",
      "International Fuel Gas Code Chapter 4"
    ],
    correct: 0,
    explanation: "Ohio Amendment OAC 4101:3-4-01 revises Table 403.1 Footnote f to refer public swimming pool fixture requirements (toilets, lavatories, showers) directly to Section 3109.3.3 of the Ohio Building Code (OBC).",
    reference: "OAC 4101:3-4-01 Table 403.1 Footnote f / OBC §3109.3.3"
  },
  {
    id: 117,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Ohio Boiler & Pressure Vessel Thresholds",
    codeEdition: "2024 OPC (OAC 4101:3-5 / 4101:4)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-5-01 requires water heaters exceeding 200,000 BTU/hr input, 210°F water temperature, OR 120 gallons capacity to comply with Ohio Boiler and Pressure Vessels rules (OAC 4101:4-1 to 4101:4-10).",
    difficulty: "core",
    tags: ["ohio-amendment", "water-heaters", "boiler-rules", "oac-4101-4"],
    question: "Under OAC 4101:3-5-01, a commercial water heater must comply with the Ohio Boiler and Pressure Vessels Rules (OAC Chapters 4101:4-1 to 4101:4-10) whenever it exceeds ANY of which three thresholds?",
    options: [
      "400,000 BTU/hr, 212°F, or 200 gallons capacity",
      "100,000 BTU/hr, 180°F, or 80 gallons capacity",
      "300,000 BTU/hr, 200°F, or 150 gallons capacity",
      "200,000 BTU/hr, 210°F, or 120 gallons capacity"
    ],
    correct: 3,
    explanation: "Per Ohio Amendment OAC 4101:3-5-01 (Chapter 5 Water Heaters), any water heater exceeding a heat input of 200,000 BTU/hr, a water temperature of 210°F, or a nominal water-containing capacity of 120 gallons is regulated under the Ohio Boiler and Pressure Vessels Rules (OAC 4101:4-1 through 4101:4-10).",
    reference: "OAC 4101:3-5-01 (OAC Chapters 4101:4-1 to 4101:4-10)"
  },
  {
    id: 118,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Plastic Water Heater Pan Fire Rating",
    codeEdition: "2024 OPC (OAC 4101:3, Oct 2025)",
    ohioAmendment: true,
    ohioNote: "Oct 15, 2025 OAC 4101:3-5-01 §504.7 updated Ohio's rule with 2024 IPC language allowing plastic drain pans under gas-fired water heaters if they meet prescribed flame-spread and smoke-developed indices (ASTM E84 / UL 723).",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-504.7", "oct-2025", "plastic-pan", "water-heater"],
    question: "Under the October 15, 2025 Ohio Plumbing Code update to OAC 4101:3-5-01 Section 504.7, when may a plastic drain pan be installed beneath a gas-fired water heater?",
    options: [
      "When the plastic pan meets prescribed flame-spread and smoke-developed index criteria (ASTM E84 / UL 723)",
      "Never — plastic pans remain strictly prohibited under all gas water heaters in Ohio",
      "Only when the water heater is installed outdoors",
      "Any standard PVC pan of any thickness is allowed without flame-spread testing"
    ],
    correct: 0,
    explanation: "Whereas base 2021 IPC §504.7 prohibited plastic pans under gas-fired water heaters, the October 15, 2025 Ohio amendment to OAC 4101:3-5-01 §504.7 incorporated updated 2024 IPC language allowing plastic pans under gas-fired water heaters provided they meet prescribed flame-spread and smoke-developed indices (ASTM E84 or UL 723).",
    reference: "OAC 4101:3-5-01 Section 504.7 (Oct 15, 2025 update)"
  },
  {
    id: 119,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Private Water Systems Jurisdiction",
    codeEdition: "2024 OPC (OAC 4101:3-6 / OAC 3701-28)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-6-01 deletes IPC §602.3 prescriptive well rules and modifies §608.17 so private water systems (wells, cisterns, springs) are governed by Ohio Department of Health (ODH) rules in OAC Chapter 3701-28.",
    difficulty: "core",
    tags: ["ohio-amendment", "private-water", "odh-3701-28", "section-608.17"],
    question: "In Ohio, the design, location, and construction of private water systems (such as water wells, cisterns, and hauled water storage serving a building) are deferred from OPC prescriptive rules to which state agency and rule?",
    options: [
      "Ohio Department of Health (ODH) under OAC Chapter 3701-28",
      "Ohio Building Code Chapter 15",
      "Ohio Department of Commerce under OAC 4101:4",
      "Ohio Department of Agriculture under OAC 901"
    ],
    correct: 0,
    explanation: "Per OAC 4101:3-6-01 (amending IPC §§602.3 and 608.17), individual/private water supplies are regulated as Private Water Systems under Ohio Department of Health rules in OAC Chapter 3701-28 rather than the model IPC well provisions.",
    reference: "OAC 4101:3-6-01 Sections 602.3 & 608.17 (OAC 3701-28)"
  },
  {
    id: 120,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Water Service & Sewer Separation",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-6-01 §603.2 details Ohio's 5-ft undisturbed/compacted earth separation rule plus Table 702.2 material exception, >=12-in vertical elevation exception, and >=5-ft-each-side crossing sleeve exception.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-603.2", "water-service", "trench-separation"],
    question: "Under OAC 4101:3-6-01 Section 603.2, when a building sewer is NOT constructed of Table 702.2 materials and runs in the same trench as a water service pipe, what minimum horizontal separation is required (unless the water service is at least 12 inches above the sewer top with compliant materials)?",
    options: [
      "2 feet of loose backfill",
      "3 feet of gravel",
      "5 feet of undisturbed or compacted earth",
      "10 feet regardless of vertical elevation"
    ],
    correct: 2,
    explanation: "Per OAC 4101:3-6-01 Section 603.2, where a building sewer not made of Table 702.2 pipe shares a trench with a water service pipe, they must be separated horizontally by at least 5 feet of undisturbed or compacted earth. Exceptions apply if both meet Table 605.3/702.2 and the water pipe bottom is >=12 inches above the sewer top, or at crossings sleeved >=5 feet horizontally on both sides of the sewer centerline.",
    reference: "OAC 4101:3-6-01 Section 603.2"
  },
  {
    id: 121,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Ohio Lead Content Exemptions",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-6-01 §605.2.1 explicitly exempts dedicated nonpotable piping/backflow preventers, water closets, bidets, urinals, fill valves, flushometer valves, tub fillers, shower valves, and service saddles from the 0.25% lead limit.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-605.2.1", "lead-free", "exemptions"],
    question: "Which of the following components is explicitly EXEMPT from the 0.25% weighted-average lead content limit under the Ohio amendment to Section 605.2.1?",
    options: [
      "Commercial and residential kitchen sink faucets",
      "Public drinking fountain bubbler assemblies",
      "Toilets, urinals, shower valves, and irrigation piping",
      "Potable water service copper tubing and solder"
    ],
    correct: 2,
    explanation: "Ohio Amendment OAC 4101:3-6-01 adds explicit exemptions to IPC Section 605.2.1 (matching the federal Reduction of Lead in Drinking Water Act) for pipes/fittings/backflow preventers used exclusively for nonpotable services (process, irrigation, outdoor watering) and for toilets, bidets, urinals, fill valves, flushometer valves, tub fillers, shower valves, and service saddles.",
    reference: "OAC 4101:3-6-01 Section 605.2.1"
  },
  {
    id: 122,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Residential Shutoff Valve Exceptions",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-6-01 §606.1 adds full-open valves on manifolds/main branches serving 1-, 2-, and 3-family dwellings, while §606.2 exempts bathtubs and showers in 1-, 2-, and 3-family dwellings from individual fixture shutoff valves.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-606.2", "shutoff-valves", "residential"],
    question: "Under OAC 4101:3-6-01 Section 606.2, individual fixture supply shutoff valves are required on fixtures in 1-, 2-, and 3-family residential occupancies EXCEPT for which fixtures?",
    options: [
      "Water closets and lavatories",
      "Kitchen sinks and dishwashers",
      "Bathtubs and showers",
      "Exterior sillcocks and water heaters"
    ],
    correct: 2,
    explanation: "OAC 4101:3-6-01 modifies IPC Sections 606.1 and 606.2 for Ohio: §606.2 requires shutoff valves on the supply to each fixture OTHER than bathtubs and showers in 1-, 2-, and 3-family dwellings (and individual hotel/motel sleeping units with unit shutoffs), while §606.1 adds full-open valves at each water distribution manifold or main supply branch in 1–3 family dwellings.",
    reference: "OAC 4101:3-6-01 Sections 606.1 & 606.2"
  },
  {
    id: 123,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Beverage Dispenser Backflow (Oct 2025)",
    codeEdition: "2024 OPC (OAC 4101:3, Oct 2025)",
    ohioAmendment: true,
    ohioNote: "Oct 15, 2025 OAC 4101:3-6-01 §§608.17.1.1 & 608.17.1.2 added a carbonated beverage machine exception and added ASSE 1032 as an approved backflow preventer standard for coffee/noncarbonated dispensers.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "oct-2025", "section-608.17.1", "asse-1032", "backflow"],
    question: "Under the October 15, 2025 Ohio update to OAC 4101:3-6-01 Section 608.17.1.2, which newly added ASSE standard (alongside ASSE 1022, ASSE 1024, or an air gap) is approved to protect coffee machines and noncarbonated drink dispensers?",
    options: [
      "ASSE 1010",
      "ASSE 1016",
      "ASSE 1032",
      "ASSE 1072"
    ],
    correct: 2,
    explanation: "Effective October 15, 2025, OAC 4101:3-6-01 updated §608.17.1.1 (adding a carbonated beverage exception) and §608.17.1.2 to permit ASSE 1032 (Dual Check Valve Type Backflow Preventers for Carbonated Beverage Dispensers/Post Mix Types), in addition to ASSE 1022, ASSE 1024, or an air gap.",
    reference: "OAC 4101:3-6-01 Sections 608.17.1.1 & 608.17.1.2 (Oct 2025)"
  },
  {
    id: 124,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Ohio EPA Containment Backflow Rules",
    codeEdition: "OAC Chapter 3745-95 (OEPA) & 2024 OPC",
    ohioAmendment: true,
    ohioNote: "Ohio splits backflow enforcement: OPC (OAC 4101:3) regulates premise 'isolation' inside buildings, whereas Ohio EPA (OAC 3745-95) requires public water suppliers to enforce 'containment' at the water service entrance.",
    difficulty: "core",
    tags: ["oepa", "oac-3745-95", "containment", "backflow"],
    question: "In Ohio, how does Ohio EPA rule OAC Chapter 3745-95 differ from Ohio Plumbing Code (OAC 4101:3) backflow requirements?",
    options: [
      "OAC 3745-95 covers service containment; OPC covers isolation",
      "OAC 3745-95 eliminates all RPZ testing in Ohio",
      "OAC 3745-95 applies only to private water wells",
      "OAC 3745-95 regulates sanitary grease traps only"
    ],
    correct: 0,
    explanation: "Ohio divides cross-connection control between two authorities: the Ohio Plumbing Code (OAC 4101:3-6 & §312.10) covers internal fixture/equipment isolation inside the building, while Ohio EPA (OAC Chapter 3745-95) requires public water suppliers to enforce containment backflow prevention at the service connection to protect the municipal water system.",
    reference: "OAC 3745-95 & OAC 4101:3-3-01 Section 312.10"
  },
  {
    id: 125,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Public Sewer Connection Authority (Oct 2025)",
    codeEdition: "2024 OPC (OAC 4101:3, Oct 2025)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 §701.2 mandates public sewer connection except where permitted by OEPA or ODH; Oct 15, 2025 deleted the remaining model-code exception.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-701.2", "public-sewer", "oct-2025"],
    question: "Under OAC 4101:3-7-01 Section 701.2 (with the model exception deleted on October 15, 2025), sanitary drainage piping from plumbing fixtures must connect to a public sewer EXCEPT where an alternative disposal system is permitted by which authorities?",
    options: [
      "The local building inspector without state permits",
      "Ohio EPA (OEPA) or Ohio Department of Health (ODH)",
      "The State Fire Marshal's inspection bureau",
      "Any licensed private utility excavation contractor"
    ],
    correct: 1,
    explanation: "OAC 4101:3-7-01 replaces IPC Section 701.2 (and removed the residual model exception in October 2025) so that sanitary drainage piping must connect to a public sewer except where an on-site sewage/disposal system is permitted by the Ohio EPA or the Ohio Department of Health.",
    reference: "OAC 4101:3-7-01 Section 701.2 (Oct 2025)"
  },
  {
    id: 126,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Sump Pump DFU Exclusion (Oct 2025)",
    codeEdition: "2024 OPC (OAC 4101:3, Oct 2025)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 §709.3 exempts §301.6 discharges and clarifies (Oct 15, 2025) that DFUs for sump pumps (subsoil/clear-water) do not contribute toward sanitary building drain sizing.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-709.3", "sump-pump", "dfu", "oct-2025"],
    question: "Under OAC 4101:3-7-01 Section 709.3 (clarified October 15, 2025), how are clear-water sump pump GPM discharges treated when calculating sanitary building drain DFU sizing?",
    options: [
      "Multiplied by 2 DFU/GPM and added to the building drain",
      "Multiplied by 4 DFU/GPM and added to the building drain",
      "Exempted under §301.6/§709.3 — not added to building drain",
      "Doubles the required building drain pipe diameter"
    ],
    correct: 2,
    explanation: "OAC 4101:3-7-01 modifies IPC Section 709.3 by adding an exception for Section 301.6 discharges, and the October 15, 2025 update explicitly clarifies that drainage fixture units for such sump pumps do not contribute toward calculating the size of the sanitary building drain.",
    reference: "OAC 4101:3-7-01 Section 709.3 (Oct 2025)"
  },
  {
    id: 127,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Residential Ejector Discharge Valves",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 §712.2 adds an exception for Residential Code of Ohio (1–3 family) buildings: only a check valve is required on sewage pump/ejector discharge piping (no full-open gate/ball valve required).",
    difficulty: "core",
    tags: ["ohio-amendment", "section-712.2", "sewage-ejector", "check-valve", "residential"],
    question: "Under OAC 4101:3-7-01 Section 712.2, what valve(s) are required on the discharge piping of a sewage pump or ejector in a building governed by the Residential Code of Ohio (1-, 2-, or 3-family dwelling)?",
    options: [
      "Both a check valve and a full-open gate or ball valve",
      "Only a check valve is required",
      "A gate valve only without a check valve",
      "An RPZ backflow preventer and union"
    ],
    correct: 1,
    explanation: "While commercial buildings require both a check valve and a full-open valve on sewage pump/ejector discharge piping per IPC Section 712.2, Ohio Amendment OAC 4101:3-7-01 adds an exception stating that in buildings where the Residential Code of Ohio applies (1–3 family dwellings), ONLY a check valve is required on the discharge piping.",
    reference: "OAC 4101:3-7-01 Section 712.2"
  },
  {
    id: 128,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Backwater Valve Trigger in Ohio",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-7-01 §714.1 replaces base IPC automatic elevation trigger ('Where the flood level rims...') with 'If required by the Ohio Environmental Protection Agency or local sewer purveyor...'.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-714.1", "backwater-valve", "oepa"],
    question: "How does OAC 4101:3-7-01 Section 714.1 modify when a backwater valve is required for plumbing fixtures whose flood level rims sit below the next upstream manhole cover?",
    options: [
      "Makes backwater valves mandatory on all fixtures in every basement statewide",
      "Prohibits backwater valves on sanitary drains in Ohio",
      "Requires backwater valves only on upper floors",
      "Requires a backwater valve ONLY if required by the Ohio EPA or the local sewer purveyor"
    ],
    correct: 3,
    explanation: "Base 2021 IPC Section 714.1 automatically mandates a backwater valve wherever a fixture's flood level rim is below the next upstream manhole cover. Ohio Amendment OAC 4101:3-7-01 modifies §714.1 to begin: 'If required by the Ohio Environmental Protection Agency or local sewer purveyor, a backwater valve is to be installed...'",
    reference: "OAC 4101:3-7-01 Section 714.1"
  },
  {
    id: 129,
    track: "ocilb-trade",
    category: "Indirect Waste",
    subtopic: "Healthcare Equipment Direct Connection",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-8-01 §802.1 adds an Ohio exception permitting direct connection of approved healthcare-related fixtures, devices, and equipment when required by manufacturer installation instructions.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-802.1", "healthcare", "indirect-waste"],
    question: "Under OAC 4101:3-8-01 Section 802.1, when is a healthcare-related fixture, device, or piece of equipment permitted to connect directly to the sanitary drainage system instead of using indirect waste?",
    options: [
      "Only when discharging into a storm drain",
      "Whenever the pipe size is 3 inches or larger",
      "Never — all healthcare equipment must always drain indirectly through an air gap",
      "When direct connection is required by the equipment manufacturer's installation instructions"
    ],
    correct: 3,
    explanation: "Ohio Amendment OAC 4101:3-8-01 modifies IPC Section 802.1 by adding an explicit exception permitting approved healthcare-related fixtures, devices, and equipment to be directly connected to the sanitary drainage system where required by the manufacturer's installation instructions.",
    reference: "OAC 4101:3-8-01 Section 802.1"
  },
  {
    id: 130,
    track: "ocilb-trade",
    category: "Indirect Waste",
    subtopic: "Ohio Air Break Indirect Waste Rule",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "Ohio-added Section 802.1.8 (OAC 4101:3-8-01) allows dental/cuspidor fountains, drinking fountains, soda fountains, bar sinks, floor drains, or shower drains to be indirectly connected individually via an air break.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-802.1.8", "air-break", "bar-sinks"],
    question: "Under Ohio-added Section 802.1.8 (OAC 4101:3-8-01), fixtures such as bar sinks, soda fountains, drinking fountains, dental cuspidors, floor drains, or shower drains may connect indirectly via an air break provided that:",
    options: [
      "Each discharges individually to a floor drain or standpipe",
      "An air gap of at least 6 inches is maintained",
      "All are ganged into one untrapped 1-1/4 inch header",
      "All discharge directly into the building storm sewer"
    ],
    correct: 0,
    explanation: "Ohio-added Section 802.1.8 permits dental/cuspidor fountains, drinking fountains, soda fountains, bar sinks, floor drains, and shower drains to be indirectly connected by means of an air break, provided each indirectly connected item discharges individually to a directly connected floor drain, waste receptor, or standpipe.",
    reference: "OAC 4101:3-8-01 Section 802.1.8"
  },
  {
    id: 131,
    track: "ocilb-trade",
    category: "Indirect Waste",
    subtopic: "Standpipe Access Exception",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-8-01 §802.4 adds 'Exception: Standpipes only require access' (relaxing the IPC 'readily accessible' requirement, e.g., for washer standpipes inside recessed boxes/cabinets).",
    difficulty: "core",
    tags: ["ohio-amendment", "section-802.4", "standpipes", "access"],
    question: "How does OAC 4101:3-8-01 Section 802.4 modify the accessibility requirement for waste receptor standpipes?",
    options: [
      "Eliminates trap requirements for all standpipes",
      "Requires every standpipe to be at least 4 inches in diameter",
      "Requires standpipes to be completely sealed inside permanent masonry walls",
      "Adds an exception stating that standpipes only require 'access' (rather than 'ready access')"
    ],
    correct: 3,
    explanation: "While base 2021 IPC Section 802.4 requires waste receptors to be 'readily accessible,' OAC 4101:3-8-01 modifies Section 802.4 by adding: 'Exception: Standpipes only require access,' accommodating concealed/recessed residential and commercial laundry boxes.",
    reference: "OAC 4101:3-8-01 Section 802.4"
  },
  {
    id: 132,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Occupiable Roof Vent Terminal Clearance",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-9-01 §903.1.2 modifies the 7-ft roof vent extension rule by appending 'within 10 feet (3048 mm) of the occupiable area'.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-903.1.2", "vent-terminal", "occupiable-roof"],
    question: "Under OAC 4101:3-9-01 Section 903.1.2, when a roof is used for assembly or as a promenade/sun deck, open vent terminals must extend at least 7 feet above the roof if located within what distance of the occupiable area?",
    options: [
      "Within 3 feet",
      "Within 5 feet",
      "Within 10 feet",
      "Within 25 feet"
    ],
    correct: 2,
    explanation: "OAC 4101:3-9-01 modifies IPC Section 903.1.2 so that open vent pipes extending through a roof used for a purpose other than weather protection (such as a promenade or assembly deck) must terminate at least 7 feet above the roof when located 'within 10 feet (3,048 mm) of the occupiable area.'",
    reference: "OAC 4101:3-9-01 Section 903.1.2"
  },
  {
    id: 133,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Ohio AAV Prohibitions & Sump Venting",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-9-01 §918.8 replaces '702.5' with '702.6' and adds 'or where limited by the manufacturer's installation instructions' after 'plenums'; §906.5.1 clarifies 'the building sewer' level.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-918.8", "aav", "plenums", "prohibited"],
    question: "In addition to supply/return air plenums and special waste systems (§702.6), what restriction does OAC 4101:3-9-01 Section 918.8 add for Air Admittance Valves (AAVs) in Ohio?",
    options: [
      "AAVs require an annual OEPA permit for every bathroom lavatory",
      "AAVs may only be installed on 4-inch building drains",
      "AAVs are prohibited in all one- and two-family residential kitchens",
      "AAVs shall not be installed where limited by the manufacturer's installation instructions"
    ],
    correct: 3,
    explanation: "OAC 4101:3-9-01 modifies IPC Section 918.8 by updating the special waste piping reference to §702.6 and adding 'or where limited by the manufacturer's installation instructions' after 'plenums'—so manufacturer prohibitions (e.g., sub-slab or unvented outdoor limits) carry direct code force in Ohio.",
    reference: "OAC 4101:3-9-01 Section 918.8"
  },
  {
    id: 134,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Chemical Waste AAV Compliance",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-9-01 §§901.3 & 918.8 regulate chemical waste AAVs, requiring chemical resistance per ASTM F1412 and cross-referencing §702.6.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-918.8", "aav", "chemical-waste", "astm-f1412"],
    question: "Under OAC 4101:3-9-01 Sections 901.3 and 918.8, an air admittance valve (AAV) used on a special/chemical waste system (per Section 702.6) must satisfy ASSE 1049 and which chemical-resistance pipe standard?",
    options: [
      "ASTM D2665",
      "ASTM B88",
      "ASTM A53",
      "ASTM F1412"
    ],
    correct: 3,
    explanation: "Ohio Amendment OAC 4101:3-9-01 modifies Sections 901.3 and 918.8 to prohibit standard AAVs on non-neutralized chemical waste systems unless listed to ASSE 1049 and constructed of materials complying with ASTM F1412 (cross-referencing Section 702.6).",
    reference: "OAC 4101:3-9-01 Sections 901.3 & 918.8"
  },
  {
    id: 135,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Waste Stack Vent Prohibitions",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-9-01 §913.2 prohibits waste stack vents from receiving the discharge of water closets, urinals, or clinical/flushing-rim sinks.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-913.2", "waste-stack-vent", "prohibited-fixtures"],
    question: "Under OAC 4101:3-9-01 Section 913.2 (Waste stack venting), which fixtures are explicitly PROHIBITED from discharging into a waste stack that serves as a stack vent?",
    options: [
      "Lavatories and residential kitchen sinks",
      "Bathtubs and showers",
      "Water closets, urinals, and clinical/flushing-rim sinks",
      "Drinking fountains and bar sinks"
    ],
    correct: 2,
    explanation: "Per Section 913.2 and Ohio Amendment OAC 4101:3-9-01, a waste stack vent is restricted to uniform-diameter vertical stacks receiving fixtures other than water closets, urinals, or clinical/flushing-rim sinks.",
    reference: "OAC 4101:3-9-01 Section 913.2"
  },
  {
    id: 136,
    track: "ocilb-trade",
    category: "Drainage, Waste & Vents",
    subtopic: "Engineered Vent System Approvals",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-9-01 §919.1 ties engineered/computerized vent systems to OBC Section 106.5 (design, submittal, approval, inspection, and testing).",
    difficulty: "core",
    tags: ["ohio-amendment", "section-919.1", "engineered-vents", "obc-106.5"],
    question: "Under OAC 4101:3-9-01 Section 919.1, engineered or computer-designed vent systems must comply with Section 919 AND which Ohio Building Code administrative section governing design submittal and approval?",
    options: [
      "OBC Section 106.5",
      "OBC Section 1612",
      "OBC Section 102.10",
      "OBC Section 903.2"
    ],
    correct: 0,
    explanation: "OAC 4101:3-9-01 modifies IPC Section 919.1 to mandate that engineered vent systems comply not only with Section 919's engineering criteria, but also with the design, submittal, approval, inspection, and testing requirements of OBC Section 106.5.",
    reference: "OAC 4101:3-9-01 Section 919.1"
  },
  {
    id: 137,
    track: "ocilb-trade",
    category: "Specialty Plumbing",
    subtopic: "Residential Garage Trap Seal Exemption",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-10-01 §1002.4.1 adds an explicit exception stating trap seal protection (trap primers or ASSE 1072 barrier devices) is NOT required for garage floor drains in 1-, 2-, and 3-family dwellings.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-1002.4.1", "garage-floor-drain", "trap-primer"],
    question: "Under OAC 4101:3-10-01 Section 1002.4.1, which floor drains are explicitly EXEMPT from requiring trap seal protection (such as a trap primer valve or ASSE 1072 barrier device)?",
    options: [
      "Garage floor drains in one-, two-, and three-family dwellings",
      "Public restroom emergency floor drains",
      "Hospital mechanical room floor drains",
      "Commercial restaurant kitchen floor drains"
    ],
    correct: 0,
    explanation: "While IPC Section 1002.4.1 requires trap seal protection on emergency floor drains and traps subject to evaporation, Ohio Amendment OAC 4101:3-10-01 adds an explicit exception: 'Trap seal protection is not required in garage floor drains in one-, two-, and three-family dwellings.'",
    reference: "OAC 4101:3-10-01 Section 1002.4.1"
  },
  {
    id: 138,
    track: "ocilb-trade",
    category: "Specialty Plumbing",
    subtopic: "Grease Interceptor Local Purveyor Trigger",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-10-01 §1003.1 prepends 'Where required by the local sewer purveyor...' and coordinates pretreatment approvals with Ohio EPA under ORC §§6111.44–6111.45.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-1003.1", "grease-interceptor", "sewer-purveyor"],
    question: "How does OAC 4101:3-10-01 Section 1003.1 modify the requirement for installing grease interceptors and special waste separators in Ohio?",
    options: [
      "Eliminates all grease interceptors in commercial restaurants",
      "Requires interceptors 'Where required by the local sewer purveyor'",
      "Transfers grease interceptor inspection to the Fire Marshal",
      "Mandates grease interceptors on all residential kitchen sinks"
    ],
    correct: 1,
    explanation: "Ohio Amendment OAC 4101:3-10-01 modifies Section 1003.1 to read 'Where required by the local sewer purveyor, wastes detrimental to the public sewer system... shall be directed to an interceptor or separator' and adds §1003.1.1 coordinating pretreatment plans with Ohio EPA under ORC §§6111.44–6111.45.",
    reference: "OAC 4101:3-10-01 Sections 1003.1 & 1003.1.1"
  },
  {
    id: 139,
    track: "ocilb-trade",
    category: "Specialty Plumbing",
    subtopic: "Elevator Pit Oil Separators Deleted",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-10-01 §1003.4 deletes 'and hydraulic elevator pits' (and its exception) from OPC oil separator mandates because hydraulic elevator pits are regulated by OBC Chapter 30 and Ohio Elevator Code (OAC 4101:5).",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-1003.4", "elevator-pits", "oil-separator"],
    question: "Why does OAC 4101:3-10-01 Section 1003.4 delete 'and hydraulic elevator pits' from the Ohio Plumbing Code's oil separator section?",
    options: [
      "Elevator pits drain directly to sanitary without sensing",
      "Oil separators are banned in all Ohio buildings",
      "Regulated by OBC Ch. 30 and Ohio Elevator Code (OAC 4101:5)",
      "Hydraulic elevators are prohibited statewide in Ohio"
    ],
    correct: 2,
    explanation: "OAC 4101:3-10-01 modifies IPC Section 1003.4 by deleting 'and hydraulic elevator pits' and deleting the associated exception, leaving elevator pit drainage and oil-interlock requirements under Ohio Building Code Chapter 30 and the Ohio Elevator Code (OAC Chapter 4101:5).",
    reference: "OAC 4101:3-10-01 Section 1003.4"
  },
  {
    id: 140,
    track: "ocilb-trade",
    category: "Roof Drain Piping",
    subtopic: "Building Storm Sewer Pipe Deletion",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-11-01 DELETES IPC Section 1102.4 and Table 1102.4 (Building Storm Sewer Pipe) while retaining §§1102.2 and 1102.3 for interior storm conductors and building storm drains.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-1102.4", "storm-sewer", "deleted-section"],
    question: "Which storm drainage piping section and material table are DELETED in OAC 4101:3-11-01 (Ohio Plumbing Code Chapter 11)?",
    options: [
      "Section 1108.1 (Secondary roof drains)",
      "Section 1102.2 (Inside storm drainage conductors)",
      "Section 1106.1 (Storm sizing rainfall rates)",
      "Section 1102.4 and Table 1102.4 (Building storm sewer pipe)"
    ],
    correct: 3,
    explanation: "OAC 4101:3-11-01 retains Sections 1102.2 and 1102.3 for interior storm conductors and building storm drains, but DELETES Section 1102.4 and Table 1102.4 (Building Storm Sewer Pipe) because exterior site storm sewers fall under local civil/municipal authority.",
    reference: "OAC 4101:3-11-01 Section 1102.4 & Table 1102.4 (Deleted)"
  },
  {
    id: 141,
    track: "ocilb-trade",
    category: "Roof Drain Piping",
    subtopic: "Controlled-Flow Roof Drains",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-11-01 §1110.1 specifies controlled-flow roof drain systems must be engineered per OBC §§106.5, 107, and 108 and tested per OPC §312.",
    difficulty: "advanced",
    tags: ["ohio-amendment", "section-1110.1", "controlled-flow", "roof-drains"],
    question: "Under OAC 4101:3-11-01 Section 1110.1, controlled-flow roof drain systems must be engineered in accordance with Section 1110 AND which OBC/OPC requirements?",
    options: [
      "Residential Code of Ohio Chapter 25 plumbing rules",
      "OBC §§106.5, 107, 108 (design/approval) & OPC §312 tests",
      "Ohio EPA OAC 3745-95 service backflow rules only",
      "International Fuel Gas Code Chapter 5 vent rules"
    ],
    correct: 1,
    explanation: "OAC 4101:3-11-01 modifies IPC Section 1110.1 so that controlled-flow roof drain systems (which deliberately detain stormwater on flat roofs) must be engineered systems meeting OBC Sections 106.5, 107, and 108 (construction documents, plan approval, and inspections) and OPC Section 312 testing.",
    reference: "OAC 4101:3-11-01 Section 1110.1"
  },
  {
    id: 142,
    track: "ocilb-trade",
    category: "Roof Drain Piping",
    subtopic: "Water-Powered Backup Sump Pumps",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-11-01 §1113.1.5 restricts water-powered sump pumps strictly to secondary backup duty on subsoil drainage systems and mandates Section 608 backflow protection.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-1113.1.5", "sump-pump", "backflow"],
    question: "Under OAC 4101:3-11-01 Section 1113.1.5, how are water-powered sump pumps restricted in Ohio?",
    options: [
      "Prohibited in all one- and two-family dwellings",
      "Allowed without backflow on 3/4-inch supply lines",
      "Permitted as primary sanitary sewage ejector pumps",
      "Backup subsoil service only, with §608 backflow protection"
    ],
    correct: 3,
    explanation: "Per OAC 4101:3-11-01 Section 1113.1.5, water-powered sump pumps are permitted ONLY as secondary backup pumps for subsoil drainage systems (never primary pumps or sanitary sumps) and must be protected against backflow in accordance with Section 608.",
    reference: "OAC 4101:3-11-01 Section 1113.1.5"
  },
  {
    id: 143,
    track: "ocilb-trade",
    category: "Specialty Plumbing",
    subtopic: "Ohio Medical Gas Design & Installation",
    codeEdition: "2024 OPC (OAC 4101:3)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-12-01 §1202.1 modifies medical gas scope to require systems be 'designed,' as well as installed in accordance with NFPA 99.",
    difficulty: "core",
    tags: ["ohio-amendment", "section-1202.1", "medical-gas", "nfpa-99"],
    question: "Under OAC 4101:3-12-01 Section 1202.1 (Nonflammable medical gases), medical gas, inhalation anesthetic, and vacuum piping systems must comply with which primary national standard for both design and installation?",
    options: [
      "NFPA 99",
      "ASHRAE 15",
      "ASSE 1013",
      "NFPA 54"
    ],
    correct: 0,
    explanation: "OAC 4101:3-12-01 modifies IPC Section 1202.1 (by inserting 'designed,') so that nonflammable medical gas, inhalation anesthetic, and vacuum piping systems must be designed and installed in accordance with NFPA 99 (Health Care Facilities Code).",
    reference: "OAC 4101:3-12-01 Section 1202.1 (NFPA 99)"
  },
  {
    id: 144,
    track: "ocilb-trade",
    category: "Water Supply Systems",
    subtopic: "Nonpotable Reuse Deferred to ODH",
    codeEdition: "2024 OPC (OAC 4101:3-13 / OAC 3701-28)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-13-01 deletes IPC Chapter 13 prescriptive nonpotable systems and classifies rainwater/reclaimed/on-site reuse systems as Private Water Systems under ORC §3701.344 & ODH OAC Chapter 3701-28.",
    difficulty: "core",
    tags: ["ohio-amendment", "chapter-13", "nonpotable", "rainwater", "odh-3701-28"],
    question: "How does OAC 4101:3-13-01 treat IPC Chapter 13 (Nonpotable Water Systems such as rainwater harvesting and on-site water reuse)?",
    options: [
      "Adopts IPC Chapter 13 prescriptive rules unmodified",
      "Mandates rainwater harvesting in all commercial buildings",
      "Defers all rainwater systems to OSHA 29 CFR 1926",
      "Deleted; deferred to ODH OAC 3701-28 (Private Water Systems)"
    ],
    correct: 3,
    explanation: "OAC 4101:3-13-01 removes model IPC Chapter 13 technical rules and establishes that on-site nonpotable water reuse, rainwater collection/distribution, and reclaimed water systems fall under Ohio Revised Code §3701.344 and Ohio Department of Health (ODH) Private Water Systems rules in OAC Chapter 3701-28.",
    reference: "OAC 4101:3-13-01 & ORC §3701.344 (OAC 3701-28)"
  },
  {
    id: 145,
    track: "ocilb-trade",
    category: "Specialty Plumbing",
    subtopic: "Subsurface Graywater Chapter Deletion",
    codeEdition: "2024 OPC (OAC 4101:3-14)",
    ohioAmendment: true,
    ohioNote: "OAC 4101:3-14-01 §1401.1 deletes IPC Chapter 14 entirely because subsurface graywater soil absorption systems are considered process piping exempt under OBC §102.10 (regulated by health departments under OAC 3701-29).",
    difficulty: "advanced",
    tags: ["ohio-amendment", "chapter-14", "graywater", "process-piping", "obc-102.10"],
    question: "Why does OAC 4101:3-14-01 delete IPC Chapter 14 (Subsurface Graywater Soil Absorption Systems) from the Ohio Plumbing Code?",
    options: [
      "Deleted as process piping exempt under OBC §102.10",
      "Regulated under International Fuel Gas Code Chapter 5",
      "Regulated exclusively by the Ohio Boiler Rules Board",
      "Graywater irrigation is banned in all 88 Ohio counties"
    ],
    correct: 0,
    explanation: "OAC 4101:3-14-01 Section 1401.1 deletes all model Chapter 14 content and states that subsurface graywater soil absorption systems connected to nonpotable water from on-site water reuse systems are considered process piping systems (not building services piping) and are therefore exempt from building department approval under OBC §102.10.",
    reference: "OAC 4101:3-14-01 Section 1401.1 (OBC §102.10)"
  },

  // ============================================================
  // PART B: FUEL GAS — 2021 IFGC (25 Qs: id 146-170)
  // ============================================================
  {
    id: 146,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Schedule 40 Steel Gas Pipe Sizing",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC is adopted by reference for commercial fuel gas under Ohio's 2024 code cycle (effective Mar 1, 2024).",
    difficulty: "core",
    tags: ["ifgc", "gas-sizing", "table-402.4(2)", "natural-gas"],
    question: "Using IFGC Table 402.4(2) (Schedule 40 metallic pipe, natural gas, <2 psi inlet, 0.5-in w.c. pressure drop, 0.60 specific gravity), what is the minimum nominal pipe size for a 100-foot run supplying 180 CFH (180,000 BTU/hr)?",
    options: [
      "1/2 inch",
      "3/4 inch",
      "1 inch",
      "1-1/4 inches"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Table 402.4(2) at a 100-foot developed length: 1/2-in pipe = 50 CFH max, 3/4-in = 104 CFH max, 1-in = 195 CFH max, and 1-1/4 in = 400 CFH max. Since 180 CFH exceeds 104 CFH and fits within 195 CFH, a 1-inch pipe is required.",
    reference: "2021 IFGC Table 402.4(2)"
  },
  {
    id: 147,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Short-Run Gas Pipe Sizing",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Table 402.4(2) adopted under Ohio 2024 commercial code cycle.",
    difficulty: "core",
    tags: ["ifgc", "gas-sizing", "table-402.4(2)"],
    question: "Per IFGC Table 402.4(2) (Schedule 40 steel, natural gas, <2 psi inlet, 0.5-in w.c. drop), what minimum pipe size is needed for a 30-foot branch serving an appliance rated at 180,000 BTU/hr (180 CFH)?",
    options: [
      "1-1/4 inches",
      "1/2 inch",
      "1 inch",
      "3/4 inch"
    ],
    correct: 3,
    explanation: "Per 2021 IFGC Table 402.4(2) at a 30-foot length: 1/2-inch Schedule 40 steel carries 95 CFH max, 3/4-inch carries 199 CFH max, and 1-inch carries 374 CFH max. Thus 3/4-inch pipe is the minimum size for 180 CFH at 30 feet.",
    reference: "2021 IFGC Table 402.4(2)"
  },
  {
    id: 148,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "LP Gas (Propane) Characteristics & Tables",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Table 402.4(28) governs low-pressure undiluted propane sizing.",
    difficulty: "core",
    tags: ["ifgc", "lp-gas", "propane", "specific-gravity", "table-402.4(28)"],
    question: "What specific gravity is used in IFGC Table 402.4(28) for undiluted propane (LP gas) at 11 in. w.c., and why does propane pose a special hazard in pits or basements?",
    options: [
      "0.60 specific gravity; it is lighter than air and rises rapidly",
      "1.50 specific gravity; it is heavier than air and settles in low areas",
      "1.00 specific gravity; it mixes neutrally with room air",
      "0.35 specific gravity; it dissipates immediately through ceiling vents"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Table 402.4(28), undiluted propane has a specific gravity of 1.50 (heavier than air = 1.0, unlike natural gas at ~0.60). Because propane is denser than air, leaks pool in basements, crawl spaces, pits, and low excavations.",
    reference: "2021 IFGC Table 402.4(28)"
  },
  {
    id: 149,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Fuel Gas Pressure Test & Duration",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC §§406.4.1–406.4.2 apply in Ohio commercial and residential gas inspections.",
    difficulty: "foundational",
    tags: ["ifgc", "pressure-test", "section-406.4"],
    question: "Under 2021 IFGC Sections 406.4.1 and 406.4.2, what are the minimum test pressure and minimum test duration for standard fuel gas piping in a single-family dwelling (or system volume under 10 cu ft)?",
    options: [
      "1.5× working pressure (>=3 psig) for >=10 minutes",
      "5 psig air test for 5 minutes minimum",
      "50 psig pressure test for 15 minutes",
      "100 psig hydrostatic test for 2 hours"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 406.4.1, gas piping test pressure must be not less than 1-1/2 times the proposed maximum working pressure, but not less than 3 psig (20 kPa), irrespective of design pressure. Per §406.4.2, test duration must be not less than 10 minutes for systems under 10 cubic feet or in single-family dwellings (and >=1/2 hour per 500 cu ft for larger systems).",
    reference: "2021 IFGC Sections 406.4.1 & 406.4.2"
  },
  {
    id: 150,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "High-Pressure Gas Testing & Gauge Range",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC §406.4.1 & §406.4 gauge scaling rules.",
    difficulty: "advanced",
    tags: ["ifgc", "pressure-gauge", "hoop-stress", "section-406.4"],
    question: "Under IFGC Section 406.4, when using a mechanical dial pressure gauge to test gas piping, the highest end of the gauge scale must NOT exceed how many times the test pressure?",
    options: [
      "2 times the test pressure",
      "3 times the test pressure",
      "5 times the test pressure",
      "10 times the test pressure"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 406.4 (and §406.4.1), test pressures measured by mechanical gauges must use a gauge whose highest scale reading does not exceed 5 times the test pressure (e.g., a 3 psig test requires a gauge with a max scale of 15 psi). Additionally, for tests exceeding 125 psig, hoop stress cannot exceed 50% of specified minimum yield strength.",
    reference: "2021 IFGC Section 406.4 & Section 406.4.1"
  },
  {
    id: 151,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Gas Piping Purging Requirements",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 406.7 & Table 406.7.1.1.",
    difficulty: "core",
    tags: ["ifgc", "purging", "section-406.7", "safety"],
    question: "Per 2021 IFGC Section 406.7.1, when a fuel gas piping system operating above 2 psig (or exceeding Table 406.7.1.1 pipe diameter/length thresholds) is placed into service, where must the purging discharge terminate?",
    options: [
      "Inside the mechanical room near a floor drain",
      "Directly into the furnace combustion chamber",
      "Outdoors at a point clear of ignition sources and building openings",
      "Into the building sanitary vent stack"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 406.7.1, fuel gas piping operating above 2 psig or larger/longer than the thresholds in Table 406.7.1.1 must be purged outdoors to a safe point of discharge away from ignition sources and building openings (never discharged into confined rooms or plumbing vents).",
    reference: "2021 IFGC Section 406.7.1 & Table 406.7.1.1"
  },
  {
    id: 152,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Sediment Trap Location & Construction",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 408.4.",
    difficulty: "foundational",
    tags: ["ifgc", "sediment-trap", "drip-leg", "section-408.4"],
    question: "Where a sediment trap is not incorporated as part of a gas appliance, where must it be installed per IFGC Section 408.4?",
    options: [
      "Upstream of the appliance shutoff at the gas meter",
      "Downstream of the shutoff valve, near the appliance inlet",
      "Horizontally inside a concealed wall stud cavity",
      "Directly on the flue gas vent connector pipe"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 408.4 (Sediment trap), where not integral to the appliance, a sediment trap consisting of a tee with a capped nipple in the bottommost vertical opening must be installed downstream of the appliance shutoff valve as close to the inlet of the appliance as practical (at the time of appliance installation).",
    reference: "2021 IFGC Section 408.4"
  },
  {
    id: 153,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Sediment Trap Appliance Exemptions",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 408.4 explicitly exempts illuminating appliances, ranges, clothes dryers, decorative vented appliances, gas fireplaces, and outdoor grills.",
    difficulty: "core",
    tags: ["ifgc", "sediment-trap", "exemptions", "section-408.4"],
    question: "Which of the following gas appliances is NOT exempt from needing a sediment trap under 2021 IFGC Section 408.4?",
    options: [
      "Gas ranges",
      "Clothes dryers",
      "Storage water heaters and forced-air furnaces",
      "Outdoor grills and illuminating appliances"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 408.4, illuminating appliances, ranges, clothes dryers, decorative vented appliances, gas fireplaces, and outdoor grills are exempt from sediment traps. Storage water heaters, boilers, and furnaces MUST have a sediment trap unless built into the appliance.",
    reference: "2021 IFGC Section 408.4"
  },
  {
    id: 154,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Appliance Shutoff Valve Rules",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 409.5.",
    difficulty: "foundational",
    tags: ["ifgc", "shutoff-valve", "6-feet", "section-409.5"],
    question: "Per IFGC Section 409.5, an equipment shutoff valve must be readily accessible, located in the same room as the appliance, upstream of any union or connector, and within what maximum distance of the appliance?",
    options: [
      "3 feet",
      "6 feet",
      "10 feet",
      "15 feet"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 409.5 (Equipment shutoff valve), each appliance must have a shutoff valve located in the same room as the appliance, not further than 6 feet (1,829 mm) from the appliance, installed upstream from the union, connector, or quick-disconnect device it serves, and readily accessible.",
    reference: "2021 IFGC Section 409.5"
  },
  {
    id: 155,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Standard CSST Electrical Bonding",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 310.2 applies to non-arc-resistant (standard yellow) CSST.",
    difficulty: "core",
    tags: ["ifgc", "csst", "bonding", "6-awg", "section-310.2"],
    question: "Under 2021 IFGC Section 310.2, standard (non-arc-resistant) corrugated stainless steel tubing (CSST) must be directly bonded to the electrical service grounding electrode system using a copper jumper of what minimum gauge and maximum length?",
    options: [
      "Minimum 10 AWG copper, maximum 50 feet",
      "Minimum 8 AWG copper, maximum 100 feet",
      "Minimum 6 AWG copper, maximum 75 feet",
      "Minimum 4 AWG aluminum, maximum 25 feet"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 310.2 (CSST), non-arc-resistant CSST systems must be electrically continuous and bonded using a bonding jumper not smaller than 6 AWG copper wire (or equivalent) and not longer than 75 feet (22.9 m) connected to the electrical service grounding electrode system.",
    reference: "2021 IFGC Section 310.2"
  },
  {
    id: 156,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Arc-Resistant CSST Bonding",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 310.3 addresses jacketed arc-resistant CSST listed to ANSI LC 1/CSA 6.26.",
    difficulty: "advanced",
    tags: ["ifgc", "csst", "arc-resistant", "section-310.3"],
    question: "Under 2021 IFGC Section 310.3, CSST listed with an arc-resistant jacket or coating system conforming to ANSI LC 1/CSA 6.26 must be:",
    options: [
      "Left ungrounded and isolated from equipment grounding",
      "Electrically continuous and bonded to a ground-fault path",
      "Replaced with Schedule 40 steel pipe inside attics",
      "Bonded using 18 AWG thermostat control wire"
    ],
    correct: 1,
    explanation: "2021 IFGC Section 310.3 separates arc-resistant CSST (ANSI LC 1/CSA 6.26) from standard yellow CSST (§310.2): arc-resistant CSST must be electrically continuous and bonded to an effective ground-fault current path (typically satisfied via the appliance's equipment grounding conductor per manufacturer instructions) rather than requiring the supplemental 6 AWG direct jumper.",
    reference: "2021 IFGC Section 310.3"
  },
  {
    id: 157,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Prohibited Appliance Locations",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 303.3 exceptions for unvented room heaters and direct-vent appliances.",
    difficulty: "core",
    tags: ["ifgc", "prohibited-locations", "bedroom", "bathroom", "section-303.3"],
    question: "Under IFGC Section 303.3, fuel-gas appliances are generally prohibited in bedrooms and bathrooms, EXCEPT direct-vent appliances and single wall-mounted unvented room heaters limited to what maximum inputs?",
    options: [
      "6,000 BTU/hr in bathrooms and 10,000 BTU/hr in bedrooms (when meeting volume rules)",
      "10,000 BTU/hr in bathrooms and 20,000 BTU/hr in bedrooms",
      "15,000 BTU/hr in both rooms",
      "No unvented heater of any input is ever permitted in a bedroom or bathroom"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 303.3, direct-vent appliances are permitted in bedrooms and bathrooms, as is a single wall-mounted unvented room heater not exceeding 6,000 BTU/hr in a bathroom or 10,000 BTU/hr in a bedroom (provided room-volume and safety criteria are met).",
    reference: "2021 IFGC Section 303.3"
  },
  {
    id: 158,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Indoor Combustion Air Volume",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 304.5.1 Standard Method.",
    difficulty: "core",
    tags: ["ifgc", "combustion-air", "unconfined-space", "section-304.5.1"],
    question: "Under the IFGC Section 304.5.1 Standard Method for indoor combustion air, what minimum room volume is required for fuel-gas appliances totaling 100,000 BTU/hr?",
    options: [
      "1,000 cubic feet",
      "2,500 cubic feet",
      "5,000 cubic feet",
      "10,000 cubic feet"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 304.5.1 (Standard method), the required indoor air volume is at least 50 cubic feet per 1,000 BTU/hr of aggregate appliance input rating: 100 x 50 = 5,000 cubic feet.",
    reference: "2021 IFGC Section 304.5.1"
  },
  {
    id: 159,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Outdoor Two-Opening Combustion Air",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 304.6.1.",
    difficulty: "core",
    tags: ["ifgc", "combustion-air", "outdoor-air", "section-304.6.1"],
    question: "When using the two-permanent-openings outdoor combustion air method (IFGC Section 304.6.1), where must the two openings commence, and what free area is required when communicating via horizontal ducts?",
    options: [
      "Both within 6 inches of the ceiling; 1 sq in per 4,000 BTU/hr",
      "One within 12 inches of the top and one within 12 inches of the bottom of the enclosure; 1 sq in per 2,000 BTU/hr each",
      "One within 24 inches of the top and one at the floor; 1 sq in per 1,000 BTU/hr",
      "Both within 12 inches of the bottom; 1 sq in per 3,000 BTU/hr"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 304.6.1, the two permanent openings must commence within 12 inches of the top and 12 inches of the bottom of the enclosure. Each opening must have a minimum free area of 1 sq in per 4,000 BTU/hr for direct outdoor openings or vertical ducts, OR 1 sq in per 2,000 BTU/hr when communicating through horizontal ducts.",
    reference: "2021 IFGC Section 304.6.1"
  },
  {
    id: 160,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Outdoor One-Opening Combustion Air",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 304.6.2.",
    difficulty: "core",
    tags: ["ifgc", "combustion-air", "single-opening", "section-304.6.2"],
    question: "Under IFGC Section 304.6.2 (One-permanent-opening method for outdoor combustion air), the single opening within 12 inches of the top of the enclosure must have a minimum free area of:",
    options: [
      "1 sq in per 3,000 BTU/hr (>= sum of vent connectors)",
      "1 sq in per 1,000 BTU/hr of total input",
      "1 sq in per 4,000 BTU/hr of total input",
      "1 sq in per 2,000 BTU/hr of total input"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 304.6.2, the single-opening method requires one permanent opening commencing within 12 inches of the top of the enclosure with a minimum free area of 1 sq in per 3,000 BTU/hr of total input (and not less than the sum of the areas of all vent connectors in the space), with appliances having at least 1 in clearance on sides/back and 6 in in front.",
    reference: "2021 IFGC Section 304.6.2"
  },
  {
    id: 161,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Fittings Allowed in Concealed Locations",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 404.5.",
    difficulty: "core",
    tags: ["ifgc", "concealed-piping", "fittings", "unions", "section-404.5"],
    question: "Which of the following fuel gas piping fittings is PROHIBITED from being installed inside a concealed wall or partition cavity under IFGC Section 404.5?",
    options: [
      "Threaded elbows and tees",
      "Threaded couplings, plugs, and caps",
      "Ground-joint unions and bushings",
      "Brazed fittings"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Section 404.5 (Fittings in concealed locations), concealed gas fittings are strictly limited to threaded elbows, tees, couplings, plugs, and caps; brazed fittings; and listed ANSI LC 1/LC 4 fittings. Unions, bushings, tubing fittings, and valves are prohibited in concealed spaces.",
    reference: "2021 IFGC Section 404.5"
  },
  {
    id: 162,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Above-Grade Foundation Penetrations",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 404.6.",
    difficulty: "foundational",
    tags: ["ifgc", "foundation-wall", "above-grade", "section-404.6"],
    question: "Under 2021 IFGC Section 404.6, at what elevation must underground fuel gas piping enter or exit a building foundation wall?",
    options: [
      "At least 12 inches below finished grade through a sleeved opening",
      "Above grade, with the annular space between pipe and wall sealed",
      "Below the footing bearing plane",
      "Through the same sleeve as the sanitary building sewer"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 404.6 (Piping in solid partitions and walls / Underground penetrations prohibited), gas piping shall NOT penetrate building foundation walls below grade. Piping must enter and exit the building above grade, with the annular space sealed to prevent gas or water migration.",
    reference: "2021 IFGC Section 404.6"
  },
  {
    id: 163,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Underground Gas Pipe Burial Depth",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Sections 404.12 & 404.12.1.",
    difficulty: "foundational",
    tags: ["ifgc", "burial-depth", "underground-gas", "section-404.12"],
    question: "What is the general minimum burial depth below finished grade for underground fuel gas piping under IFGC Section 404.12 (and its Section 404.12.1 exception for individual outdoor grill/light lines)?",
    options: [
      "12 in. general; 8 in. for isolated outdoor light/grill lines",
      "6 inches general; 4 inches for outdoor grills",
      "18 inches general; 12 inches for outdoor grills",
      "24 inches general; 18 inches for outdoor grills"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 404.12, underground gas piping must be installed a minimum of 12 inches (305 mm) below grade. Under §404.12.1, individual lines to outside lights, grills, or other appliances may have at least 8 inches (203 mm) of cover where approved and not susceptible to physical damage.",
    reference: "2021 IFGC Sections 404.12 & 404.12.1"
  },
  {
    id: 164,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Plastic Gas Pipe Tracer Wire",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 404.17.3.",
    difficulty: "foundational",
    tags: ["ifgc", "tracer-wire", "plastic-gas-pipe", "section-404.17.3"],
    question: "When underground nonmetallic (plastic) fuel gas piping is installed under IFGC Section 404.17.3, what tracer wire is required?",
    options: [
      "Green 14 AWG aluminum wire 6 inches above pipe",
      "Bare steel wire spiraled around the plastic pipe",
      "No tracer wire is needed for polyethylene piping",
      "Yellow >=18 AWG insulated copper wire terminated above grade"
    ],
    correct: 3,
    explanation: "Per 2021 IFGC Section 404.17.3 (Tracer), a yellow insulated copper tracer wire (or other approved conductor) suitable for direct burial and not less than 18 AWG must be installed adjacent to underground nonmetallic gas piping, with access or above-ground termination at each end.",
    reference: "2021 IFGC Section 404.17.3"
  },
  {
    id: 165,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Gas Pipe Support Intervals",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Table 415.1.",
    difficulty: "core",
    tags: ["ifgc", "support-spacing", "steel-pipe", "table-415.1"],
    question: "According to IFGC Table 415.1, what is the maximum horizontal support spacing for 3/4-inch and 1-inch rigid Schedule 40 steel gas piping?",
    options: [
      "4 feet",
      "6 feet",
      "8 feet",
      "10 feet"
    ],
    correct: 2,
    explanation: "Per 2021 IFGC Table 415.1 (Support of Piping), rigid steel pipe requires horizontal support at maximum intervals of 6 feet for 1/2-inch nominal pipe, 8 feet for 3/4-inch and 1-inch pipe, and 10 feet for 1-1/4 inch and larger pipe (vertical 1-1/4 inch and larger at every floor level).",
    reference: "2021 IFGC Table 415.1"
  },
  {
    id: 166,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Appliance Venting Categories",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Chapter 2 & Section 503.4.",
    difficulty: "core",
    tags: ["ifgc", "vent-categories", "category-iv", "condensing"],
    question: "Under the 2021 IFGC, how is a Category IV gas appliance (such as a high-efficiency condensing furnace) defined?",
    options: [
      "Nonpositive vent static pressure and flue gas temperature that avoids excessive condensate",
      "Nonpositive vent static pressure and flue gas temperature capable of causing excessive condensate",
      "Positive vent static pressure and flue gas temperature that avoids excessive condensate",
      "Positive vent static pressure and flue gas temperature capable of causing excessive condensate"
    ],
    correct: 3,
    explanation: "Per 2021 IFGC Chapter 2 and Section 503.4, Category I = nonpositive/noncondensing; Category II = nonpositive/condensing; Category III = positive/noncondensing; and Category IV = positive vent static pressure with vent gas temperature capable of causing excessive condensate production.",
    reference: "2021 IFGC Chapter 2 & Section 503.4"
  },
  {
    id: 167,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Mechanical Draft Vent Clearances",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 503.8 & Table/Figure 503.8.",
    difficulty: "core",
    tags: ["ifgc", "vent-termination", "clearances", "section-503.8"],
    question: "For a nondirect-vent mechanical draft venting system (such as a power-vented gas water heater), how far must the vent terminal be kept from doors, operable windows, or gravity air inlets under IFGC Section 503.8?",
    options: [
      "At least 4 feet below, 4 feet horizontally, or 1 foot above (and >=12 inches above grade)",
      "At least 12 inches below, 12 inches horizontally, or 6 inches above",
      "At least 10 feet in all directions",
      "Only 6 inches horizontally regardless of BTU input"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 503.8 and Table/Figure 503.8, nondirect-vent mechanical draft terminals must terminate at least 4 feet below, 4 feet horizontally from, or 1 foot above any door, operable window, or gravity air inlet into a building, and at least 12 inches above finished grade.",
    reference: "2021 IFGC Section 503.8 & Table 503.8"
  },
  {
    id: 168,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Vent Terminals Near Intakes & Walkways",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Table & Figure 503.8.",
    difficulty: "core",
    tags: ["ifgc", "vent-termination", "forced-air-inlet", "walkway", "section-503.8"],
    question: "Under IFGC Section 503.8 and Table 503.8, what minimum clearances apply to a mechanical draft vent terminal located near a forced-air intake or above a paved public sidewalk?",
    options: [
      "4 feet above a forced-air inlet within 15 feet; 8 feet above a public sidewalk",
      "2 feet above a forced-air inlet within 6 feet; 6 feet above a public sidewalk",
      "1 foot above a forced-air inlet within 5 feet; 5 feet above a public sidewalk",
      "3 feet above any forced-air inlet within 10 feet horizontally; 7 feet above a paved public sidewalk or driveway"
    ],
    correct: 3,
    explanation: "Per 2021 IFGC Section 503.8 and Table/Figure 503.8, mechanical draft and direct-vent terminals must terminate at least 3 feet above any mechanical (forced-air) supply inlet located within 10 feet horizontally, and the bottom of the terminal must be at least 7 feet above a paved sidewalk or paved driveway located on public property.",
    reference: "2021 IFGC Section 503.8 & Table 503.8"
  },
  {
    id: 169,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Type B Gas Vent Roof Terminations",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Sections 503.6.5 & 503.6.6.",
    difficulty: "advanced",
    tags: ["ifgc", "type-b-vent", "roof-termination", "section-503.6"],
    question: "Under IFGC Sections 503.6.5 and 503.6.6, a Type B gas vent larger than 12 inches (or located less than 8 feet from a vertical wall) must terminate at least how high above the roof penetration and any building portion within 10 feet, and at least how high above the highest draft hood?",
    options: [
      "2 ft above roof/buildings within 10 ft; 5 ft above draft hood",
      "12 in. above roof surface; 2 ft above draft hood",
      "1 ft above roof/buildings within 10 ft; 3 ft above hood",
      "3 ft above roof penetration; 10 ft above draft hood"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 503.6.5, Type B vents over 12 inches or less than 8 feet from a vertical wall must terminate at least 2 feet above the highest point where they pass through the roof and at least 2 feet higher than any portion of a building within 10 feet horizontally. Section 503.6.6 requires termination at least 5 feet above the highest connected draft hood or flue collar.",
    reference: "2021 IFGC Sections 503.6.5 & 503.6.6"
  },
  {
    id: 170,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Vent & Connector Clearances to Combustibles",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 503.10.5 & Table 503.10.5.",
    difficulty: "foundational",
    tags: ["ifgc", "combustibles", "type-b-vent", "single-wall", "section-503.10.5"],
    question: "What minimum clearance to combustible materials is typically required for a listed Type B double-wall gas vent versus a single-wall metal vent connector serving a draft-hood appliance?",
    options: [
      "0 inches for Type B; 1 inch for single-wall",
      "1 inch (per listing) for Type B; 6 inches for single-wall metal connector",
      "6 inches for Type B; 18 inches for single-wall",
      "3 inches for both Type B and single-wall"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 503.10.5 and Table 503.10.5, listed Type B double-wall gas vents maintain clearance to combustibles as listed (typically 1 inch per UL 441), whereas single-wall metal vent connectors serving draft-hood-equipped appliances require a minimum 6-inch clearance to combustible materials.",
    reference: "2021 IFGC Section 503.10.5 & Table 503.10.5"
  },
  {
    id: 378,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Longest Length vs. Branch Length Sizing",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Sections 402.4.1 & 402.4.2 apply in Ohio commercial and residential fuel gas design.",
    difficulty: "core",
    tags: ["ifgc", "gas-sizing", "longest-length", "branch-length", "section-402.4"],
    question: "Under 2021 IFGC Section 402.4.1 (Longest Length Method) vs. Section 402.4.2 (Branch Length Method), how is the table length column selected when sizing a multi-branch gas piping system?",
    options: [
      "Longest Length measures each local branch run only; Branch Length sums every branch length",
      "Longest Length uses farthest outlet overall; Branch Length uses each branch's farthest outlet",
      "Branch Length ignores main header pressure drop; Longest Length counts appliance connectors",
      "Longest Length subtracts vertical risers from total footage; Branch Length doubles risers"
    ],
    correct: 1,
    explanation: "Per 2021 IFGC Section 402.4.1, the Longest Length Method uses the single greatest developed distance from the point of delivery (meter/regulator) to the most remote outlet to size EVERY pipe section using Table 402.4. Under Section 402.4.2 (Branch Length Method), the main to the farthest outlet uses total longest length, while separate branches use the length from the point of delivery to the farthest outlet on that branch.",
    reference: "2021 IFGC Sections 402.4.1 & 402.4.2"
  },
  {
    id: 379,
    track: "ocilb-trade",
    category: "Fuel Gas (IFGC)",
    subtopic: "Gas Vent Connector Pitch",
    codeEdition: "2021 IFGC",
    ohioAmendment: false,
    ohioNote: "2021 IFGC Section 503.10.7 connector slope rule.",
    difficulty: "foundational",
    tags: ["ifgc", "vent-connector", "pitch", "slope", "section-503.10.7"],
    question: "Per 2021 IFGC Section 503.10.7, a horizontal gas vent connector must be installed without dips or sags and pitch upward toward the vent or chimney at what minimum slope?",
    options: [
      "1/4 inch per foot",
      "Level (0 pitch) if Category I",
      "1/8 inch per foot",
      "1/2 inch per foot"
    ],
    correct: 0,
    explanation: "Per 2021 IFGC Section 503.10.7 (Slope), vent connectors must be installed without dips or sags and must slope upward toward the vent or chimney at a rate of not less than 1/4 inch per foot (21 mm/m) to ensure proper buoyancy-driven draft.",
    reference: "2021 IFGC Section 503.10.7"
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = window.QUESTION_BANKS.ohioAmendments;
