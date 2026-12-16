// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Question Bank Aggregator
// Combines modular banks from src/data/questions-*.js into QUESTIONS
// ============================================================

const QUESTIONS = (function (global) {
  "use strict";

  const BANK_KEYS = [
    "core1",
    "core2",
    "ohioAmendments",
    "isometrics",
    "mathSafety",
    "businessLaw"
  ];

  let banks = global.QUESTION_BANKS || {};

  // Support direct Node require('./src/questions.js') in verification scripts
  if (typeof require === "function" && typeof module !== "undefined" && module.exports) {
    const path = require("path");
    const fs = require("fs");
    if (typeof global.window === "undefined") {
      global.window = global;
    }
    const dataFiles = [
      ["core1", "questions-core-1.js"],
      ["core2", "questions-core-2.js"],
      ["ohioAmendments", "questions-ohio-amendments.js"],
      ["isometrics", "questions-isometrics.js"],
      ["mathSafety", "questions-math-safety.js"],
      ["businessLaw", "questions-business-law.js"]
    ];
    for (const [key, file] of dataFiles) {
      const fullPath = path.join(__dirname, "data", file);
      if (fs.existsSync(fullPath)) {
        try {
          const exported = require(fullPath);
          global.QUESTION_BANKS = global.QUESTION_BANKS || {};
          if (!global.QUESTION_BANKS[key] && Array.isArray(exported)) {
            global.QUESTION_BANKS[key] = exported;
          }
        } catch {
          // Allow partial availability during incremental builds
        }
      }
    }
    banks = global.QUESTION_BANKS || banks;
  }

  const combined = [];
  const seenIds = new Set();

  for (const key of BANK_KEYS) {
    const chunk = banks[key];
    if (!Array.isArray(chunk)) continue;
    for (const item of chunk) {
      if (!item || typeof item !== "object") continue;
      const idKey = item.id !== undefined ? String(item.id) : `idx-${combined.length}`;
      if (seenIds.has(idKey)) continue;
      seenIds.add(idKey);
      combined.push({
        track: item.track || "ocilb-trade",
        category: item.category || "General Knowledge",
        subtopic: item.subtopic || "",
        codeEdition: item.codeEdition || "2024 OPC / 2021 IPC",
        ohioAmendment: Boolean(item.ohioAmendment),
        ohioNote: item.ohioNote || "",
        difficulty: item.difficulty || "core",
        tags: Array.isArray(item.tags) ? item.tags : [],
        ...item
      });
    }
  }

  combined.sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));

  if (typeof global !== "undefined") {
    global.QUESTIONS = combined;
  }

  return combined;
})(typeof window !== "undefined" ? window : globalThis);

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUESTIONS;
}
