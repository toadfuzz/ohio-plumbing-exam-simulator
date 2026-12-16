// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Persistence Layer
// Mirrors state to localStorage + Electron userData, Android filesDir, or iOS Application Support/progress.json
// ============================================================

(function (global) {
  "use strict";

  const STORAGE_VERSION = 2;
  const LS_KEY = "ohio_plumbing_exam_sim_v2";

  function createDefaultState() {
    return {
      version: STORAGE_VERSION,
      updatedAt: new Date(0).toISOString(),
      settings: {
        theme: "dark",
        activeTrack: "ocilb-trade",
        lockReferenceInExam: false,
        showPaceIndicator: true,
        fontSize: "normal"
      },
      activeSession: null,
      history: [],
      questionStats: {},
      flashcardProgress: {}
    };
  }

  function sanitizeState(raw) {
    const base = createDefaultState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;

    const settings = raw.settings && typeof raw.settings === "object" ? raw.settings : {};
    base.settings = {
      theme: settings.theme === "light" ? "light" : "dark",
      activeTrack: settings.activeTrack === "business-law" ? "business-law" : "ocilb-trade",
      lockReferenceInExam: Boolean(settings.lockReferenceInExam),
      showPaceIndicator: settings.showPaceIndicator !== false,
      fontSize: settings.fontSize === "large" ? "large" : "normal"
    };

    base.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString();
    let sanitizedSession = null;
    if (raw.activeSession && typeof raw.activeSession === "object" && !Array.isArray(raw.activeSession) && Array.isArray(raw.activeSession.questionIds)) {
      const s = raw.activeSession;
      const qIds = s.questionIds.filter((id) => id !== null && id !== undefined);
      if (qIds.length > 0) {
        const rawIdx = Number(s.currentIndex);
        const clampedIdx = Number.isFinite(rawIdx) ? Math.max(0, Math.min(Math.floor(rawIdx), qIds.length - 1)) : 0;
        const isPlainObj = (o) => Boolean(o && typeof o === "object" && !Array.isArray(o));
        sanitizedSession = {
          id: typeof s.id === "string" && s.id ? s.id : `sess-${Date.now()}`,
          mode: typeof s.mode === "string" ? s.mode : "topic-drill",
          track: s.track === "business-law" ? "business-law" : "ocilb-trade",
          title: typeof s.title === "string" ? s.title : "Saved Session",
          timed: Boolean(s.timed),
          durationSec: Math.max(0, Number(s.durationSec) || 0),
          pausedRemainingSec: Math.max(0, Number(s.pausedRemainingSec) || 0),
          startedAtMs: Number.isFinite(Number(s.startedAtMs)) ? Number(s.startedAtMs) : Date.now(),
          immediateFeedback: Boolean(s.immediateFeedback),
          simBlueprint: typeof s.simBlueprint === "string" ? s.simBlueprint : null,
          questionIds: qIds,
          optionOrders: Array.isArray(s.optionOrders) ? s.optionOrders : null,
          currentIndex: clampedIdx,
          answers: isPlainObj(s.answers) ? s.answers : {},
          flags: isPlainObj(s.flags) ? s.flags : {},
          strikes: isPlainObj(s.strikes) ? s.strikes : {},
          checked: isPlainObj(s.checked) ? s.checked : {},
          questionTimeMs: isPlainObj(s.questionTimeMs) ? s.questionTimeMs : {},
          hintsUsed: isPlainObj(s.hintsUsed) ? s.hintsUsed : {}
        };
      }
    }
    base.activeSession = sanitizedSession;
    base.history = Array.isArray(raw.history) ? raw.history.slice(0, 200) : [];
    base.questionStats =
      raw.questionStats && typeof raw.questionStats === "object" && !Array.isArray(raw.questionStats)
        ? raw.questionStats
        : {};
    base.flashcardProgress =
      raw.flashcardProgress && typeof raw.flashcardProgress === "object" && !Array.isArray(raw.flashcardProgress)
        ? raw.flashcardProgress
        : {};
    return base;
  }

  let state = createDefaultState();
  let saveTimer = null;

  function readLocal() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(LS_KEY) : null;
      return raw ? sanitizeState(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }

  function writeLocal(nextState) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(LS_KEY, JSON.stringify(nextState));
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function parseNativeProgressRaw(raw) {
    if (typeof raw === "string" && raw.trim().length > 0) {
      return sanitizeState(JSON.parse(raw));
    }
    if (raw && typeof raw === "object") {
      const payload = "data" in raw ? raw.data : raw;
      return payload ? sanitizeState(payload) : null;
    }
    return null;
  }

  async function persistToDiskNow() {
    if (global.electronAPI && typeof global.electronAPI.saveProgress === "function") {
      try {
        await global.electronAPI.saveProgress(state);
      } catch {
        // Non-fatal in case IPC fails
      }
    }
    const jsonPayload = JSON.stringify(state);
    if (global.androidBridge && typeof global.androidBridge.saveProgress === "function") {
      try {
        global.androidBridge.saveProgress(jsonPayload);
      } catch {
        // Non-fatal in case Android bridge save fails
      }
    }
    if (global.iosBridge && typeof global.iosBridge.saveProgress === "function") {
      try {
        const res = global.iosBridge.saveProgress(jsonPayload);
        if (res && typeof res.then === "function") {
          await res;
        }
      } catch {
        // Non-fatal in case iOS bridge save fails
      }
    }
  }

  function flushSave() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    writeLocal(state);
    return persistToDiskNow();
  }

  function scheduleSave(immediate) {
    state.updatedAt = new Date().toISOString();
    writeLocal(state);
    if (immediate) {
      flushSave();
      return;
    }
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      persistToDiskNow();
    }, 350);
  }

  async function init() {
    const local = readLocal();
    let disk = null;

    if (global.electronAPI && typeof global.electronAPI.loadProgress === "function") {
      try {
        const res = await global.electronAPI.loadProgress();
        if (res && res.ok && res.data) {
          disk = sanitizeState(res.data);
        }
      } catch {
        disk = null;
      }
    } else if (global.androidBridge && typeof global.androidBridge.loadProgress === "function") {
      try {
        disk = parseNativeProgressRaw(global.androidBridge.loadProgress());
      } catch {
        disk = null;
      }
    } else if (global.iosBridge && typeof global.iosBridge.loadProgress === "function") {
      try {
        disk = parseNativeProgressRaw(await Promise.resolve(global.iosBridge.loadProgress()));
      } catch {
        disk = null;
      }
    }

    let localNewerThanDisk = false;
    if (disk && local) {
      const diskTime = Date.parse(disk.updatedAt) || 0;
      const localTime = Date.parse(local.updatedAt) || 0;
      if (diskTime >= localTime) {
        state = disk;
      } else {
        state = local;
        localNewerThanDisk = true;
      }
    } else if (disk) {
      state = disk;
    } else if (local) {
      state = local;
      localNewerThanDisk = true;
    } else {
      state = createDefaultState();
    }

    writeLocal(state);
    if (localNewerThanDisk) {
      persistToDiskNow();
    }
    return state;
  }

  function getState() {
    return state;
  }

  function getSettings() {
    return state.settings;
  }

  function updateSettings(partial) {
    state.settings = {
      ...state.settings,
      ...partial
    };
    scheduleSave(true);
    return state.settings;
  }

  function getActiveSession() {
    return state.activeSession;
  }

  function saveActiveSession(sessionObj, immediate = false) {
    state.activeSession = sessionObj;
    scheduleSave(Boolean(immediate));
  }

  function clearActiveSession() {
    state.activeSession = null;
    scheduleSave(true);
  }

  function ensureQuestionStat(qId) {
    const key = String(qId);
    if (!state.questionStats[key]) {
      state.questionStats[key] = {
        attempts: 0,
        correct: 0,
        missedCount: 0,
        remediationStreak: 0,
        inMissedDeck: false,
        bookmarked: false,
        lastResult: null,
        lastSeenIso: null
      };
    }
    return state.questionStats[key];
  }

  function recordQuestionAttempt(qId, isCorrect) {
    const stat = ensureQuestionStat(qId);
    stat.attempts += 1;
    stat.lastSeenIso = new Date().toISOString();
    if (isCorrect) {
      stat.correct += 1;
      stat.lastResult = "correct";
      if (stat.inMissedDeck) {
        stat.remediationStreak += 1;
        if (stat.remediationStreak >= 2) {
          stat.inMissedDeck = false;
        }
      }
    } else {
      stat.missedCount += 1;
      stat.lastResult = "incorrect";
      stat.inMissedDeck = true;
      stat.remediationStreak = 0;
    }
    scheduleSave(false);
    return stat;
  }

  function toggleBookmark(qId) {
    const stat = ensureQuestionStat(qId);
    stat.bookmarked = !stat.bookmarked;
    scheduleSave(true);
    return stat.bookmarked;
  }

  function isBookmarked(qId) {
    const stat = state.questionStats[String(qId)];
    return Boolean(stat && stat.bookmarked);
  }

  function recordSessionHistory(entry) {
    state.history.unshift(entry);
    if (state.history.length > 200) {
      state.history = state.history.slice(0, 200);
    }
    scheduleSave(true);
  }

  function setFlashcardConfidence(qId, confidence) {
    const key = String(qId);
    const prev = state.flashcardProgress[key] || { box: 1 };
    let box = prev.box || 1;
    if (confidence === "again") box = 1;
    else if (confidence === "hard") box = Math.max(1, box);
    else if (confidence === "got-it") box = Math.min(3, box + 1);

    state.flashcardProgress[key] = {
      box,
      confidence,
      lastReviewedIso: new Date().toISOString()
    };
    scheduleSave(false);
    return state.flashcardProgress[key];
  }

  function getMissedQuestionIds() {
    return Object.keys(state.questionStats)
      .filter((id) => state.questionStats[id] && state.questionStats[id].inMissedDeck)
      .map((id) => Number(id));
  }

  function getBookmarkedQuestionIds() {
    return Object.keys(state.questionStats)
      .filter((id) => state.questionStats[id] && state.questionStats[id].bookmarked)
      .map((id) => Number(id));
  }

  function isValidBackupObject(parsed) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return false;
    return Boolean(
      parsed.questionStats ||
      parsed.history ||
      parsed.settings ||
      parsed.activeSession ||
      parsed.flashcardProgress
    );
  }

  async function exportBackup() {
    const payload = {
      ...state,
      exportedAt: new Date().toISOString()
    };
    if (global.electronAPI && typeof global.electronAPI.exportProgress === "function") {
      return await global.electronAPI.exportProgress(payload);
    }
    if (global.androidBridge && typeof global.androidBridge.exportProgress === "function") {
      try {
        global.androidBridge.exportProgress(JSON.stringify(payload, null, 2));
        return { ok: true, pending: true };
      } catch (err) {
        return { ok: false, error: err && err.message ? err.message : "Android export failed." };
      }
    }
    if (global.iosBridge && typeof global.iosBridge.exportProgress === "function") {
      try {
        const res = global.iosBridge.exportProgress(JSON.stringify(payload, null, 2));
        if (res && typeof res.then === "function") {
          const awaited = await res;
          if (awaited && typeof awaited === "object" && "ok" in awaited) {
            return awaited;
          }
        }
        return { ok: true, pending: true };
      } catch (err) {
        return { ok: false, error: err && err.message ? err.message : "iOS export failed." };
      }
    }
    // Browser fallback
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ohio-plumbing-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  async function importBackup(parsedObj) {
    if (parsedObj !== undefined && parsedObj !== null) {
      if (!isValidBackupObject(parsedObj)) {
        return { ok: false, error: "Backup file is missing expected progress fields." };
      }
      state = sanitizeState(parsedObj);
      scheduleSave(true);
      return { ok: true, state };
    }
    if (global.electronAPI && typeof global.electronAPI.importProgress === "function") {
      const res = await global.electronAPI.importProgress();
      if (res && res.ok && res.data) {
        if (!isValidBackupObject(res.data)) {
          return { ok: false, error: "Backup file is missing expected progress fields." };
        }
        state = sanitizeState(res.data);
        scheduleSave(true);
        return { ok: true, state };
      }
      return res || { ok: false, canceled: true };
    }
    return { ok: false, error: "File picker requires Electron, Android, iOS, or file upload input." };
  }

  function resetAllData(preserveTheme = true) {
    const theme = state.settings.theme;
    state = createDefaultState();
    if (preserveTheme) {
      state.settings.theme = theme;
    }
    scheduleSave(true);
    return state;
  }

  const api = {
    init,
    getState,
    getSettings,
    updateSettings,
    getActiveSession,
    saveActiveSession,
    clearActiveSession,
    recordQuestionAttempt,
    toggleBookmark,
    isBookmarked,
    recordSessionHistory,
    setFlashcardConfidence,
    getMissedQuestionIds,
    getBookmarkedQuestionIds,
    exportBackup,
    importBackup,
    flushSave,
    resetAllData,
    createDefaultState
  };

  global.AppStorage = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
