// ============================================================
// Ohio Contractor Plumbing Exam Simulator — Main App Controller
// ============================================================

(function () {
  "use strict";

  // --- Official PSI / OCILB Blueprints ---
  const TRADE_OFFICIAL_BLUEPRINT = {
    "General Knowledge": 8,
    "General Regulations": 20,
    "Plumbing Fixtures": 6,
    "Water Supply Systems": 10,
    "Drainage, Waste & Vents": 24,
    "Indirect Waste": 3,
    "Roof Drain Piping": 4,
    "Specialty Plumbing": 5,
    "Isometric Analysis": 20
  };

  const TRADE_EXTENDED_BLUEPRINT = {
    "General Knowledge": 7,
    "General Regulations": 16,
    "Plumbing Fixtures": 5,
    "Water Supply Systems": 8,
    "Drainage, Waste & Vents": 19,
    "Indirect Waste": 3,
    "Roof Drain Piping": 3,
    "Specialty Plumbing": 4,
    "Isometric Analysis": 15,
    "Fuel Gas (IFGC)": 10,
    "Plumbing Math & Safety": 10
  };

  const BUSINESS_LAW_BLUEPRINT = {
    "Estimating & Bidding": 8,
    "Financial Management": 6,
    "Contract Management": 5,
    "Insurance & Bonding": 5,
    "OSHA & Jobsite Safety": 5,
    "Personnel Regulations": 5,
    "Tax Laws": 5,
    "Project Management": 4,
    "Licensing (OCILB)": 3,
    "Business Organization": 2,
    "Mechanics' Lien Law": 2
  };

  const CANONICAL_TRADE_ORDER = [
    "Drainage, Waste & Vents",
    "General Regulations",
    "Isometric Analysis",
    "Water Supply Systems",
    "General Knowledge",
    "Plumbing Fixtures",
    "Specialty Plumbing",
    "Roof Drain Piping",
    "Indirect Waste",
    "Fuel Gas (IFGC)",
    "Plumbing Math & Safety"
  ];

  const CANONICAL_LAW_ORDER = Object.keys(BUSINESS_LAW_BLUEPRINT);
  const IOS_INSTALL_DISMISSED_KEY = "ohio_plumbing_ios_install_dismissed";

  // --- App State ---
  let allQuestions = [];
  let questionById = new Map();
  let activeTrack = "ocilb-trade";
  let selectedDrillDomains = new Set();

  let currentSession = null;
  let lastResultsSnapshot = null;
  let timerInterval = null;
  let questionActivatedAt = Date.now();
  let warned30 = false;
  let warned5 = false;

  let gridOpen = false;
  let gridFilter = "all";
  let refDrawerOpen = false;
  let isoRevealOverride = null;
  let hintVisible = false;

  let reviewFilter = "all";
  let reviewDomainFilter = "all";
  let reviewSearchQuery = "";
  let trendScope = "exam-sim";
  let hiddenAtMs = null;
  let waitingServiceWorker = null;

  // Flashcards state
  let flashcardDeck = [];
  let flashcardIndex = 0;
  let flashcardFlipped = false;

  // Modal state
  let modalConfirmCallback = null;
  let lastFocusedElement = null;
  let toastTimeout = null;

  // --- Helpers ---
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function getTrackQuestions(track) {
    return allQuestions.filter((q) => (q.track || "ocilb-trade") === track);
  }

  function getTrackDomains(track) {
    const set = new Set(getTrackQuestions(track).map((q) => q.category));
    const canonical = track === "business-law" ? CANONICAL_LAW_ORDER : CANONICAL_TRADE_ORDER;
    const ordered = canonical.filter((c) => set.has(c));
    const extras = [...set].filter((c) => !ordered.includes(c)).sort();
    return [...ordered, ...extras];
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    const valid = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", valid);
    const metaTheme = $("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", valid === "light" ? "#f0f2f5" : "#0f1117");
    }
    const toggleBtn = $("btn-theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", `Switch to ${valid === "dark" ? "light" : "dark"} mode`);
      toggleBtn.innerHTML =
        valid === "dark"
          ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    if (window.electronAPI && typeof window.electronAPI.setThemePreference === "function") {
      window.electronAPI.setThemePreference(valid);
    }
    if (window.androidBridge && typeof window.androidBridge.setThemePreference === "function") {
      try {
        window.androidBridge.setThemePreference(valid);
      } catch {
        // Non-fatal if Android bridge call fails
      }
    }
    if (window.iosBridge && typeof window.iosBridge.setThemePreference === "function") {
      try {
        window.iosBridge.setThemePreference(valid);
      } catch {
        // Non-fatal if iOS bridge call fails
      }
    }
    // Re-render any visible isometric SVGs to adapt cleanly if needed
    if (currentSession && $("screen-exam").classList.contains("active")) {
      renderQuestionIsometric();
    }
    if ($("screen-flashcards").classList.contains("active")) {
      renderFlashcard();
    }
  }

  function applyFontSize(size) {
    document.documentElement.setAttribute("data-font", size === "large" ? "large" : "normal");
  }

  function showToast(text, durationMs = 4500) {
    const el = $("timer-warning");
    $("timer-warning-text").textContent = text;
    el.classList.add("visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.remove("visible");
    }, durationMs);
  }

  function dismissToast() {
    $("timer-warning").classList.remove("visible");
    if (toastTimeout) {
      clearTimeout(toastTimeout);
      toastTimeout = null;
    }
  }

  function syncTopbarHeightVar() {
    const topbar = $("app-topbar");
    if (topbar && topbar.offsetHeight > 0) {
      document.documentElement.style.setProperty("--topbar-height", `${topbar.offsetHeight}px`);
    }
  }

  function showScreen(screenId, opts) {
    if (!opts || !opts.keepToast) {
      dismissToast();
    }
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const targetScreen = $(screenId);
    targetScreen.classList.add("active");

    const isHub = screenId === "screen-hub";
    const isExam = screenId === "screen-exam";
    $("track-switcher").classList.toggle("hidden", !isHub);
    $("session-hud").classList.toggle("hidden", !isExam);
    $("btn-toggle-grid").classList.toggle("hidden", !isExam);

    if (!isExam) {
      setGridOpen(false);
    }
    syncTopbarHeightVar();
    window.scrollTo(0, 0);

    if (!opts || !opts.preserveFocus) {
      const focusTarget =
        screenId === "screen-results"
          ? $("btn-results-hub")
          : screenId === "screen-flashcards"
            ? $("flashcard-card")
            : screenId === "screen-exam"
              ? $("question-text")
              : $("btn-home");
      if (focusTarget) {
        if (!focusTarget.hasAttribute("tabindex") && focusTarget.tagName !== "BUTTON") {
          focusTarget.setAttribute("tabindex", "-1");
        }
        focusTarget.focus({ preventScroll: true });
      }
    }
  }

  function setActiveSessionState(active) {
    const flag = Boolean(active);
    if (window.electronAPI && typeof window.electronAPI.setActiveSession === "function") {
      window.electronAPI.setActiveSession(flag);
    }
    if (window.androidBridge && typeof window.androidBridge.setActiveSession === "function") {
      try {
        window.androidBridge.setActiveSession(flag);
      } catch {
        // Non-fatal if Android bridge call fails
      }
    }
    if (window.iosBridge && typeof window.iosBridge.setActiveSession === "function") {
      try {
        window.iosBridge.setActiveSession(flag);
      } catch {
        // Non-fatal if iOS bridge call fails
      }
    }
  }

  function isIosSafariBrowser() {
    if (
      window.electronAPI ||
      window.androidBridge ||
      window.iosBridge ||
      (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBridge) ||
      window.location.protocol === "file:" ||
      window.location.protocol === "ohio-app:" ||
      window.location.hostname === "appassets.androidplatform.net"
    ) {
      return false;
    }
    const isStandalone =
      window.navigator.standalone === true ||
      (typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches);
    if (isStandalone) return false;

    const ua = navigator.userAgent || "";
    const isIOSDevice =
      /iPad|iPhone|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" && Number(navigator.maxTouchPoints) > 1);
    if (!isIOSDevice) return false;

    return /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|Android/i.test(ua);
  }

  function isIosInstallBannerDismissed() {
    try {
      return Boolean(window.localStorage && window.localStorage.getItem(IOS_INSTALL_DISMISSED_KEY) === "1");
    } catch {
      return false;
    }
  }

  function updateIosInstallBanner() {
    const banner = $("ios-install-banner");
    if (!banner) return;
    banner.classList.toggle("hidden", !(isIosSafariBrowser() && !isIosInstallBannerDismissed()));
  }

  // --- Modals & Focus Management ---
  function getTopOpenModal() {
    const modals = [...document.querySelectorAll(".modal-overlay.open")];
    return modals.length ? modals[modals.length - 1] : null;
  }

  function getVisibleModalFocusables(modalEl) {
    if (!modalEl) return [];
    return [...modalEl.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    )].filter((el) => el.offsetParent !== null && !el.closest(".hidden"));
  }

  function openModalElement(modalEl, returnFocusOverride) {
    if (!modalEl) return;
    lastFocusedElement = returnFocusOverride || document.activeElement;
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    const focusables = getVisibleModalFocusables(modalEl);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeModalElement(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    if (
      lastFocusedElement &&
      typeof lastFocusedElement.focus === "function" &&
      lastFocusedElement.isConnected &&
      lastFocusedElement.offsetParent !== null
    ) {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-overlay.open").forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
    modalConfirmCallback = null;
  }

  function openConfirmDialog({ title, message, confirmLabel = "Confirm", danger = true, returnFocusEl = null, onConfirm }) {
    $("modal-title").textContent = title;
    $("modal-message").textContent = message;
    const confirmBtn = $("modal-confirm");
    confirmBtn.textContent = confirmLabel;
    confirmBtn.classList.toggle("btn-danger", Boolean(danger));
    modalConfirmCallback = onConfirm;
    openModalElement($("modal-overlay"), returnFocusEl);
  }

  // --- Grid & Reference Drawer Controllers ---
  function setGridOpen(open) {
    gridOpen = Boolean(open);
    const panel = $("grid-panel");
    const shell = $("workspace-shell");
    const btn = $("btn-toggle-grid");
    if (!gridOpen && panel.contains(document.activeElement)) {
      const returnBtn = btn && btn.offsetParent !== null ? btn : $("btn-home");
      if (returnBtn) returnBtn.focus();
    }
    panel.classList.toggle("open", gridOpen);
    shell.classList.toggle("grid-open", gridOpen);
    panel.setAttribute("aria-hidden", String(!gridOpen));
    panel.inert = !gridOpen;
    if (btn) {
      btn.setAttribute("aria-expanded", String(gridOpen));
      btn.classList.toggle("active", gridOpen);
    }
    if (gridOpen) {
      const closeBtn = $("btn-close-grid");
      if (closeBtn) closeBtn.focus();
    }
  }

  function isReferenceLockedNow() {
    const settings = window.AppStorage.getSettings();
    return Boolean(
      settings.lockReferenceInExam &&
      currentSession &&
      currentSession.mode === "exam-sim" &&
      !currentSession.submitted &&
      $("screen-exam").classList.contains("active")
    );
  }

  function setRefDrawerOpen(open) {
    refDrawerOpen = Boolean(open);
    const drawer = $("ref-drawer");
    const btn = $("btn-open-reference");
    if (!refDrawerOpen && drawer.contains(document.activeElement)) {
      const returnBtn = btn && btn.offsetParent !== null ? btn : $("btn-home");
      if (returnBtn) returnBtn.focus();
    }
    drawer.classList.toggle("open", refDrawerOpen);
    drawer.setAttribute("aria-hidden", String(!refDrawerOpen));
    drawer.inert = !refDrawerOpen;
    if (btn) {
      btn.setAttribute("aria-expanded", String(refDrawerOpen));
      btn.classList.toggle("active", refDrawerOpen);
    }
    if (refDrawerOpen) {
      dismissToast();
      const locked = isReferenceLockedNow();
      $("ref-locked-notice").classList.toggle("hidden", !locked);
      $("ref-drawer-body").classList.toggle("hidden", locked);
      const focusTarget = locked
        ? $("btn-close-reference")
        : drawer.querySelector(".ref-tab.active") || $("btn-close-reference");
      if (focusTarget) focusTarget.focus();
    }
  }

  // --- Isometric SVG Helper ---
  function renderSvgMarkup(diagramSpec, revealSolution) {
    if (!diagramSpec || !window.PlumbingIsometrics || typeof window.PlumbingIsometrics.render !== "function") {
      return "";
    }
    try {
      return window.PlumbingIsometrics.render(diagramSpec, {
        revealSolution: Boolean(revealSolution),
        theme: getCurrentTheme()
      });
    } catch {
      return "";
    }
  }

  function renderQuestionIsometric() {
    const container = $("iso-container");
    const box = $("iso-diagram-box");
    const revealBtn = $("btn-iso-reveal");
    if (!currentSession) {
      container.classList.add("hidden");
      return;
    }

    const q = currentSession.questions[currentSession.currentIndex];
    if (!q || !q.diagram) {
      container.classList.add("hidden");
      box.innerHTML = "";
      return;
    }

    const isStrictExam = currentSession.mode === "exam-sim" && !currentSession.submitted;
    const isChecked = Boolean(currentSession.checked[currentSession.currentIndex]);
    const shouldReveal = !isStrictExam && (isoRevealOverride !== null ? isoRevealOverride : isChecked);

    const svg = renderSvgMarkup(q.diagram, shouldReveal);
    if (!svg) {
      container.classList.remove("hidden");
      $("iso-title").textContent = q.diagram.title || "Isometric Diagram";
      box.innerHTML = '<div style="padding:16px;font-size:0.85rem;color:var(--color-text-muted)">Diagram preview unavailable.</div>';
      revealBtn.classList.add("hidden");
      return;
    }

    container.classList.remove("hidden");
    $("iso-title").textContent = q.diagram.title || "30° Isometric Plumbing Schematic";
    box.innerHTML = svg;

    if (isStrictExam) {
      revealBtn.classList.add("hidden");
    } else {
      revealBtn.classList.remove("hidden");
      revealBtn.setAttribute("aria-pressed", String(shouldReveal));
      revealBtn.textContent = shouldReveal ? "Hide Solution Overlay" : "Reveal Solution Overlay";
    }
  }

  // --- Blueprint Selection Engine ---
  function selectBlueprintQuestions(track, blueprintMap, targetCount) {
    const pool = getTrackQuestions(track);
    const chosen = [];
    const chosenIds = new Set();

    Object.entries(blueprintMap).forEach(([domain, count]) => {
      const domainPool = shuffle(pool.filter((q) => q.category === domain));
      for (let i = 0; i < Math.min(count, domainPool.length); i++) {
        chosen.push(domainPool[i]);
        chosenIds.add(domainPool[i].id);
      }
    });

    // Top up gracefully if any category has fewer items than target
    if (chosen.length < targetCount) {
      const remaining = shuffle(pool.filter((q) => !chosenIds.has(q.id)));
      for (const q of remaining) {
        if (chosen.length >= targetCount) break;
        chosen.push(q);
        chosenIds.add(q.id);
      }
    }

    return shuffle(chosen);
  }

  function hydrateSessionQuestion(rawQ, optionOrderOverride) {
    const n = Array.isArray(rawQ.options) ? rawQ.options.length : 0;
    const baseIndices = Array.from({ length: n }, (_, i) => i);
    const order =
      Array.isArray(optionOrderOverride) && optionOrderOverride.length === n
        ? optionOrderOverride
        : shuffle(baseIndices);

    return {
      ...rawQ,
      originalOptions: rawQ.options,
      options: order.map((idx) => rawQ.options[idx]),
      correct: order.indexOf(rawQ.correct),
      optionOrder: order
    };
  }

  // --- Session Creation & Resume ---
  function startSession(opts, allowOverwriteSaved = false) {
    const { mode, track, title, questions, timed, durationSec, immediateFeedback, simBlueprint } = opts || {};
    if (!questions || questions.length === 0) {
      showToast("No matching questions found for this mode yet.");
      return;
    }

    const existingSaved = window.AppStorage.getActiveSession();
    if (
      !allowOverwriteSaved &&
      existingSaved &&
      Array.isArray(existingSaved.questionIds) &&
      existingSaved.questionIds.length > 0 &&
      (!$("screen-results").classList.contains("active"))
    ) {
      openConfirmDialog({
        title: "Replace Active Saved Session?",
        message: `You have an active saved session ("${existingSaved.title || "Saved Session"}") with ${Object.keys(existingSaved.answers || {}).length}/${existingSaved.questionIds.length} answered. Starting "${title}" will replace it.`,
        confirmLabel: "Start New Session",
        danger: true,
        onConfirm: () => startSession(opts, true)
      });
      return;
    }

    stopSessionTimer();
    const hydrated = questions.map((q) => hydrateSessionQuestion(q));
    const now = Date.now();

    currentSession = {
      id: `sess-${now}`,
      mode,
      track,
      title,
      timed: Boolean(timed),
      durationSec: Number(durationSec) || 0,
      deadlineMs: timed ? now + durationSec * 1000 : null,
      startedAtMs: now,
      immediateFeedback: Boolean(immediateFeedback),
      simBlueprint: simBlueprint || null,
      questions: hydrated,
      currentIndex: 0,
      answers: {},
      flags: {},
      strikes: {},
      checked: {},
      questionTimeMs: {},
      hintsUsed: {},
      submitted: false
    };

    warned30 = false;
    warned5 = false;
    isoRevealOverride = null;
    hintVisible = false;
    renderedQuestionKey = "";
    gridFilter = "all";
    questionActivatedAt = Date.now();

    persistActiveSession();
    launchActiveWorkspace();
  }

  function resumeSavedSession() {
    const saved = window.AppStorage.getActiveSession();
    if (!saved || !Array.isArray(saved.questionIds)) return;

    const hydrated = [];
    for (let i = 0; i < saved.questionIds.length; i++) {
      const q = questionById.get(String(saved.questionIds[i]));
      if (q) {
        hydrated.push(hydrateSessionQuestion(q, saved.optionOrders ? saved.optionOrders[i] : null));
      }
    }

    if (hydrated.length === 0) {
      window.AppStorage.clearActiveSession();
      renderHub();
      return;
    }

    const remaining = typeof saved.pausedRemainingSec === "number"
      ? Math.max(0, saved.pausedRemainingSec)
      : (saved.durationSec || 0);
    const rawIndex = Number(saved.currentIndex);
    const clampedIndex = Number.isFinite(rawIndex)
      ? Math.max(0, Math.min(Math.floor(rawIndex), hydrated.length - 1))
      : 0;
    const deadlineMs = saved.timed ? Date.now() + remaining * 1000 : null;

    currentSession = {
      id: saved.id,
      mode: saved.mode,
      track: saved.track,
      title: saved.title,
      timed: Boolean(saved.timed),
      durationSec: saved.durationSec || 0,
      deadlineMs,
      startedAtMs: saved.startedAtMs || Date.now(),
      immediateFeedback: Boolean(saved.immediateFeedback),
      simBlueprint: saved.simBlueprint || null,
      questions: hydrated,
      currentIndex: clampedIndex,
      answers: saved.answers || {},
      flags: saved.flags || {},
      strikes: saved.strikes || {},
      checked: saved.checked || {},
      questionTimeMs: saved.questionTimeMs || {},
      hintsUsed: saved.hintsUsed || {},
      submitted: false
    };

    warned30 = false;
    warned5 = false;
    isoRevealOverride = null;
    hintVisible = false;
    renderedQuestionKey = "";
    gridFilter = "all";
    questionActivatedAt = Date.now();

    if (currentSession.timed && remaining <= 0) {
      showToast("Saved timed exam expired — grading completed answers.");
      doSubmit(true);
      return;
    }

    launchActiveWorkspace();
  }

  function persistActiveSession(immediate = false) {
    if (!currentSession || currentSession.submitted) return;
    const remainingSec = currentSession.timed && currentSession.deadlineMs
      ? Math.max(0, Math.ceil((currentSession.deadlineMs - Date.now()) / 1000))
      : 0;

    window.AppStorage.saveActiveSession({
      id: currentSession.id,
      mode: currentSession.mode,
      track: currentSession.track,
      title: currentSession.title,
      timed: currentSession.timed,
      durationSec: currentSession.durationSec,
      pausedRemainingSec: remainingSec,
      startedAtMs: currentSession.startedAtMs,
      immediateFeedback: currentSession.immediateFeedback,
      simBlueprint: currentSession.simBlueprint || null,
      questionIds: currentSession.questions.map((q) => q.id),
      optionOrders: currentSession.questions.map((q) => q.optionOrder),
      currentIndex: currentSession.currentIndex,
      answers: currentSession.answers,
      flags: currentSession.flags,
      strikes: currentSession.strikes,
      checked: currentSession.checked,
      questionTimeMs: currentSession.questionTimeMs,
      hintsUsed: currentSession.hintsUsed
    }, immediate);
  }

  function launchActiveWorkspace() {
    if (refDrawerOpen && isReferenceLockedNow()) {
      setRefDrawerOpen(false);
    }
    setActiveSessionState(currentSession.timed);
    showScreen("screen-exam");
    setGridOpen(false);
    buildGrid();
    renderQuestion();
    startSessionTimer();
  }

  // --- Wall-Clock Timer ---
  function stopSessionTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startSessionTimer() {
    stopSessionTimer();
    const timerEl = $("timer");
    const paceEl = $("pace-indicator");

    if (!currentSession || !currentSession.timed) {
      timerEl.classList.add("hidden");
      paceEl.classList.add("hidden");
      return;
    }

    timerEl.classList.remove("hidden");
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      if (!currentSession || currentSession.submitted || !currentSession.timed) {
        stopSessionTimer();
        return;
      }
      const remaining = Math.max(0, Math.ceil((currentSession.deadlineMs - Date.now()) / 1000));
      updateTimerDisplay();

      if (remaining <= 30 * 60 && remaining > 5 * 60 && !warned30) {
        warned30 = true;
        showToast("30 minutes remaining on your exam timer.");
      } else if (remaining <= 5 * 60 && remaining > 0 && !warned5) {
        warned5 = true;
        showToast("5 minutes remaining!");
      } else if (remaining <= 0) {
        stopSessionTimer();
        showToast("Time expired — exam submitted automatically.");
        doSubmit(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    if (!currentSession || !currentSession.timed) return;
    const remaining = Math.max(0, Math.ceil((currentSession.deadlineMs - Date.now()) / 1000));
    $("timer-display").textContent = formatDuration(remaining);

    const timerEl = $("timer");
    timerEl.classList.remove("warning", "danger");
    if (remaining <= 5 * 60) {
      timerEl.classList.add("danger");
    } else if (remaining <= 30 * 60) {
      timerEl.classList.add("warning");
    }

    const paceEl = $("pace-indicator");
    const showPace = window.AppStorage.getSettings().showPaceIndicator;
    const rawRemainingQ = currentSession.questions.length - Object.keys(currentSession.answers).length;
    if (showPace) {
      if (rawRemainingQ <= 0) {
        paceEl.textContent = "All answered · Review";
      } else {
        const secPerQ = Math.round(remaining / rawRemainingQ);
        paceEl.textContent = secPerQ >= 60 ? `${(secPerQ / 60).toFixed(1)}m/Q left` : `${secPerQ}s/Q left`;
      }
      paceEl.classList.remove("hidden");
    } else {
      paceEl.classList.add("hidden");
    }
  }

  function flushQuestionElapsedTime() {
    if (!currentSession || currentSession.submitted) return;
    const now = Date.now();
    const delta = Math.max(0, now - questionActivatedAt);
    const idx = currentSession.currentIndex;
    currentSession.questionTimeMs[idx] = (currentSession.questionTimeMs[idx] || 0) + delta;
    questionActivatedAt = now;
  }

  // --- Grid Navigator ---
  function buildGrid() {
    const grid = $("question-grid");
    grid.innerHTML = "";
    if (!currentSession) return;

    currentSession.questions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-btn";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Go to question ${idx + 1}`);
      btn.addEventListener("click", () => {
        goToQuestion(idx);
        if (window.innerWidth < 1180) {
          setGridOpen(false);
        }
      });
      grid.appendChild(btn);
    });
    updateGrid();
  }

  function updateGrid() {
    if (!currentSession) return;
    const buttons = $("question-grid").querySelectorAll(".grid-btn");
    let answeredCount = 0;
    let flaggedCount = 0;

    buttons.forEach((btn, idx) => {
      const isAnswered = currentSession.answers[idx] !== undefined;
      const isFlagged = Boolean(currentSession.flags[idx]);
      const isCurrent = idx === currentSession.currentIndex;

      if (isAnswered) answeredCount++;
      if (isFlagged) flaggedCount++;

      btn.className = "grid-btn";
      if (isAnswered) btn.classList.add("answered");
      if (isFlagged) btn.classList.add("has-flag");
      if (isCurrent) btn.classList.add("current");

      let visible = true;
      if (gridFilter === "unanswered") visible = !isAnswered;
      else if (gridFilter === "flagged") visible = isFlagged;
      else if (gridFilter === "answered") visible = isAnswered;

      btn.classList.toggle("hidden", !visible);
      btn.setAttribute(
        "aria-label",
        `Question ${idx + 1}${isAnswered ? ", answered" : ", unanswered"}${isFlagged ? ", flagged" : ""}${isCurrent ? ", current" : ""}`
      );
    });

    $("grid-stats-bar").textContent = `${answeredCount} of ${currentSession.questions.length} answered · ${flaggedCount} flagged`;
  }

  // --- Render Question & Focus-Preserving Option Updates ---
  let renderedQuestionKey = "";

  function syncFlagButtons(isFlagged) {
    const flagPairs = [
      [$("btn-flag"), $("btn-flag-label")],
      [$("btn-flag-mobile"), $("btn-flag-mobile-label")]
    ];
    flagPairs.forEach(([btn, lbl]) => {
      if (!btn) return;
      btn.classList.toggle("flagged", Boolean(isFlagged));
      btn.setAttribute("aria-pressed", String(Boolean(isFlagged)));
      if (lbl) lbl.textContent = isFlagged ? "Flagged" : "Flag";
    });
  }

  function renderQuestion() {
    if (!currentSession) return;
    const idx = currentSession.currentIndex;
    const q = currentSession.questions[idx];
    const total = currentSession.questions.length;

    $("question-counter").textContent = `Question ${idx + 1} of ${total}`;
    $("session-mode-badge").textContent = currentSession.title;
    $("category-tag").textContent = q.category;
    $("ohio-badge").classList.toggle("hidden", !q.ohioAmendment);
    $("code-edition-tag").textContent = q.codeEdition || "2024 OPC / 2021 IPC";
    $("question-text").textContent = `${idx + 1}. ${q.question}`;

    // Bookmark, Hint & Flag state
    const bookmarked = window.AppStorage.isBookmarked(q.id);
    const bookmarkBtn = $("btn-bookmark");
    bookmarkBtn.setAttribute("aria-pressed", String(bookmarked));
    $("btn-bookmark-label").textContent = bookmarked ? "Bookmarked" : "Bookmark";

    const isStrictExam = currentSession.mode === "exam-sim" && !currentSession.submitted;
    const hintBtn = $("btn-hint");
    if (hintBtn) {
      hintBtn.classList.toggle("hidden", isStrictExam);
      const isHintShown = !isStrictExam && Boolean(hintVisible);
      hintBtn.setAttribute("aria-pressed", String(isHintShown));
      $("btn-hint-label").textContent = isHintShown ? "Hide Hint" : "Code Hint";
    }
    renderCodeHint(q, isStrictExam);

    syncFlagButtons(Boolean(currentSession.flags[idx]));

    // Options DOM (only rebuild when switching questions or sessions so keyboard focus stays intact!)
    const optionsList = $("options-list");
    const letters = ["A", "B", "C", "D", "E"];
    const qKey = `${currentSession.id}:${idx}:${q.id}`;
    if (renderedQuestionKey !== qKey || optionsList.children.length !== q.options.length) {
      renderedQuestionKey = qKey;
      optionsList.innerHTML = "";

      q.options.forEach((optText, optIdx) => {
        const row = document.createElement("div");
        row.className = "option-row";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.setAttribute("aria-pressed", "false");
        btn.dataset.optIndex = String(optIdx);

        const letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[optIdx] || String(optIdx + 1);

        const textSpan = document.createElement("span");
        textSpan.className = "option-text";
        textSpan.textContent = optText;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);

        btn.addEventListener("click", () => selectOption(optIdx));
        btn.addEventListener("contextmenu", (ev) => {
          ev.preventDefault();
          toggleOptionStrike(optIdx);
        });

        const strikeBtn = document.createElement("button");
        strikeBtn.type = "button";
        strikeBtn.className = "option-strike-btn";
        strikeBtn.title = `Cross out option ${letters[optIdx]} (Shift+${optIdx + 1})`;
        strikeBtn.setAttribute("aria-label", `Strike out option ${letters[optIdx]}`);
        strikeBtn.setAttribute("aria-pressed", "false");
        strikeBtn.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M16 4H9a3 3 0 0 0-2.83 4"/><path d="M14 12a4 4 0 0 1 0 8H6"/><line x1="4" y1="12" x2="20" y2="12"/>' +
          "</svg>";
        strikeBtn.addEventListener("click", () => toggleOptionStrike(optIdx));

        row.appendChild(btn);
        row.appendChild(strikeBtn);
        optionsList.appendChild(row);
      });
    }

    syncOptionStates();
    renderQuestionIsometric();
    renderImmediateFeedback();

    // Navigation buttons (Fixes Q100 dead Finish button!)
    $("btn-prev").disabled = idx === 0;
    const nextBtn = $("btn-next");
    if (idx === total - 1) {
      nextBtn.innerHTML = 'Finish &amp; Submit <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11l3 3L22 4"/></svg>';
      nextBtn.classList.add("btn-primary");
      nextBtn.classList.remove("btn-secondary");
    } else {
      nextBtn.innerHTML = 'Next <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      nextBtn.classList.add("btn-secondary");
      nextBtn.classList.remove("btn-primary");
    }

    $("btn-submit").textContent = currentSession.mode === "exam-sim" ? "Submit Exam" : "Finish & Grade";
    updateGrid();
    updateTimerDisplay();
  }

  function syncOptionStates() {
    if (!currentSession) return;
    const idx = currentSession.currentIndex;
    const q = currentSession.questions[idx];
    const selected = currentSession.answers[idx];
    const struckArr = currentSession.strikes[idx] || [];
    const isChecked = Boolean(currentSession.checked[idx]);

    const rows = $("options-list").querySelectorAll(".option-row");
    const letters = ["A", "B", "C", "D", "E"];
    rows.forEach((row, optIdx) => {
      const btn = row.querySelector(".option-btn");
      const strikeBtn = row.querySelector(".option-strike-btn");
      const isSelected = selected === optIdx;
      const isStruck = struckArr.includes(optIdx);

      btn.classList.toggle("selected", isSelected);
      btn.classList.toggle("struck", isStruck);
      btn.setAttribute("aria-pressed", String(isSelected));
      const optLabel = q.options[optIdx] || "";
      btn.setAttribute(
        "aria-label",
        `Option ${letters[optIdx] || optIdx + 1}: ${optLabel}${isStruck ? " (crossed out)" : ""}`
      );
      strikeBtn.setAttribute("aria-pressed", String(isStruck));

      btn.classList.remove("correct-reveal", "wrong-reveal");
      if (isChecked) {
        if (optIdx === q.correct) btn.classList.add("correct-reveal");
        else if (isSelected) btn.classList.add("wrong-reveal");
      }
    });
  }

  function buildCodeHintText(q) {
    if (!q) return "";
    const cues = [];
    if (q.reference) {
      cues.push(`Check ${q.reference}`);
    }
    if (q.ohioAmendment) {
      cues.push("Ohio OAC 4101:3 amendment applies (watch for Ohio-specific limits vs. model IPC)");
    }
    if (q.diagram && q.diagram.template) {
      const tplCues = {
        "horizontal-branch": "Read fixture DFUs on the horizontal branch against Table 710.1(2) (watch 3-in. WC minimum).",
        "building-drain": "Compare total DFU and pipe slope against Table 710.1(1) (3-in. min for WCs).",
        "stack-intervals": "Check single branch interval vs. <=3 vs. >3 branch intervals in Table 710.1(2).",
        "wet-vent": "Size wet vents by total liquid DFUs in Table 912.3 (drainage section must handle total DFU).",
        "circuit-vent": "Circuit venting covers up to 8 fixtures on a horizontal branch with relief vent rules (§914).",
        "island-vent": "Island venting (§916) rises above flood level rim and uses drainage fittings below rim.",
        "vent-elevation": "Dry vents must rise >= 6 in. above flood level rim before going horizontal (§905.5).",
        "trap-arm": "Match trap diameter and slope to Table 909.1 max developed trap-arm length.",
        "fitting-transition": "Check Table 706.3 allowed directional fittings (santees vs. wyes/long sweeps).",
        "cleanout-layout": "Check §708 cleanout spacing (max 100 ft), base-of-stack, and direction-change (>45°) rules.",
        "roof-storm": "Use GPM = 0.0104 × Area × Rainfall (§1106.2.1) and Table 1106.2 leader/drain capacity.",
        "water-supply": "Check Ch. 6 velocity, pressure, thermal expansion (§607.3), and Table 608.1 backflow protection.",
        "indirect-special": "Verify air gap (min 2× effective opening, >= 1 in.) vs. air break (§802) and standpipe height (18\"–42\").",
        "trench-separation": "Compare OPC §603.2 5-ft undisturbed earth separation vs. 12-in. vertical / sleeved crossings."
      };
      if (tplCues[q.diagram.template]) cues.push(tplCues[q.diagram.template]);
    } else if (q.category === "Plumbing Math & Safety") {
      cues.push("Recall constants: 45° travel = offset × 1.414 · static head 0.433 psi/ft (2.31 ft/psi) · OSHA trench >= 5 ft protection / 25 ft ladder travel.");
    } else if (q.category === "Fuel Gas (IFGC)") {
      cues.push("Convert BTU/hr to CFH (÷ 1,000 for natural gas), check longest run in IFGC Table 402.4(2), or §310 6 AWG CSST bonding.");
    } else if (q.track === "business-law") {
      cues.push("Check OCILB ORC 4740 ($500k GL / CE), ORC 1311 lien timelines (21/60/75 days), or NASCLA estimating/tax formulas.");
    }
    return cues.join(" · ");
  }

  function renderCodeHint(q, isStrictExam) {
    const callout = $("hint-callout");
    if (!callout) return;
    if (isStrictExam || !hintVisible || !q) {
      callout.classList.add("hidden");
      return;
    }
    $("hint-subtopic").textContent = [q.category, q.subtopic].filter(Boolean).join(" · ");
    $("hint-text").textContent = buildCodeHintText(q);
    callout.classList.remove("hidden");
  }

  function toggleCodeHint() {
    if (!currentSession || currentSession.submitted) return;
    if (currentSession.mode === "exam-sim") {
      showToast("Code hints are disabled during Official Timed Exam Simulations.");
      return;
    }
    hintVisible = !hintVisible;
    const q = currentSession.questions[currentSession.currentIndex];
    if (hintVisible && q) {
      currentSession.hintsUsed[currentSession.currentIndex] = true;
    }
    const hintBtn = $("btn-hint");
    if (hintBtn) {
      hintBtn.setAttribute("aria-pressed", String(hintVisible));
      $("btn-hint-label").textContent = hintVisible ? "Hide Hint" : "Code Hint";
    }
    renderCodeHint(q, false);
  }

  function renderImmediateFeedback() {
    const panel = $("immediate-feedback");
    if (!currentSession) {
      panel.classList.add("hidden");
      return;
    }

    const idx = currentSession.currentIndex;
    const q = currentSession.questions[idx];
    const isChecked = Boolean(currentSession.checked[idx]);
    if (!currentSession.immediateFeedback || !isChecked) {
      panel.classList.add("hidden");
      return;
    }

    const userAns = currentSession.answers[idx];
    const isCorrect = userAns === q.correct;
    panel.classList.remove("hidden", "correct", "incorrect");
    panel.classList.add(isCorrect ? "correct" : "incorrect");

    $("feedback-header").textContent = isCorrect
      ? "✓ Correct!"
      : `✗ Incorrect — Correct Answer: ${["A", "B", "C", "D", "E"][q.correct]}`;
    $("feedback-explanation").textContent = q.explanation;

    const ohioBox = $("feedback-ohio-note");
    if (q.ohioNote) {
      ohioBox.classList.remove("hidden");
      $("feedback-ohio-text").textContent = q.ohioNote;
    } else {
      ohioBox.classList.add("hidden");
    }

    const refsBox = $("feedback-refs");
    refsBox.innerHTML = "";
    const refTag = document.createElement("span");
    refTag.className = "ref-tag";
    refTag.textContent = q.reference;
    refsBox.appendChild(refTag);
  }

  function selectOption(optIdx) {
    if (!currentSession || currentSession.submitted) return;
    const idx = currentSession.currentIndex;
    const q = currentSession.questions[idx];
    if (optIdx < 0 || optIdx >= q.options.length) return;
    if (currentSession.immediateFeedback && currentSession.checked[idx]) {
      return;
    }

    currentSession.answers[idx] = optIdx;
    if (currentSession.immediateFeedback) {
      currentSession.checked[idx] = true;
      isoRevealOverride = null;
    }

    syncOptionStates();
    if (currentSession.immediateFeedback) {
      renderQuestionIsometric();
      renderImmediateFeedback();
    }
    updateGrid();
    updateTimerDisplay();
    persistActiveSession();
  }

  function toggleOptionStrike(optIdx) {
    if (!currentSession || currentSession.submitted) return;
    const idx = currentSession.currentIndex;
    const arr = currentSession.strikes[idx] ? [...currentSession.strikes[idx]] : [];
    const pos = arr.indexOf(optIdx);
    if (pos >= 0) arr.splice(pos, 1);
    else arr.push(optIdx);
    currentSession.strikes[idx] = arr;
    syncOptionStates();
    persistActiveSession();
  }

  function toggleFlag() {
    if (!currentSession || currentSession.submitted) return;
    const idx = currentSession.currentIndex;
    if (currentSession.flags[idx]) delete currentSession.flags[idx];
    else currentSession.flags[idx] = true;

    syncFlagButtons(Boolean(currentSession.flags[idx]));
    updateGrid();
    persistActiveSession();
  }

  function toggleCurrentBookmark() {
    if (!currentSession) return;
    const q = currentSession.questions[currentSession.currentIndex];
    const bookmarked = window.AppStorage.toggleBookmark(q.id);
    const btn = $("btn-bookmark");
    btn.setAttribute("aria-pressed", String(bookmarked));
    $("btn-bookmark-label").textContent = bookmarked ? "Bookmarked" : "Bookmark";
  }

  function goToQuestion(nextIdx) {
    if (!currentSession) return;
    if (nextIdx < 0 || nextIdx >= currentSession.questions.length) return;
    flushQuestionElapsedTime();
    currentSession.currentIndex = nextIdx;
    isoRevealOverride = null;
    hintVisible = false;
    renderQuestion();
    persistActiveSession();
    window.scrollTo(0, 0);
  }

  function nextQuestionOrSubmit() {
    if (!currentSession) return;
    if (currentSession.currentIndex < currentSession.questions.length - 1) {
      goToQuestion(currentSession.currentIndex + 1);
    } else {
      openSubmitModal();
    }
  }

  function openSubmitModal() {
    if (!currentSession || currentSession.submitted) return;
    const total = currentSession.questions.length;
    const answered = Object.keys(currentSession.answers).length;
    const unanswered = total - answered;
    const flagged = Object.keys(currentSession.flags).length;

    const parts = [`You have answered ${answered} of ${total} questions.`];
    if (unanswered > 0) parts.push(`${unanswered} unanswered question${unanswered === 1 ? "" : "s"} will be scored incorrect.`);
    if (flagged > 0) parts.push(`${flagged} question${flagged === 1 ? " is" : "s are"} flagged for review.`);

    openConfirmDialog({
      title: currentSession.mode === "exam-sim" ? "Submit Exam?" : "Finish Practice Session?",
      message: parts.join(" "),
      confirmLabel: "Submit & Grade",
      danger: true,
      onConfirm: () => doSubmit()
    });
  }

  function doSubmit(autoExpired) {
    if (!currentSession || currentSession.submitted) return;
    flushQuestionElapsedTime();
    currentSession.submitted = true;
    stopSessionTimer();
    closeAllModals();
    setActiveSessionState(false);

    const totalActiveMs = Object.values(currentSession.questionTimeMs).reduce((sum, v) => sum + (Number(v) || 0), 0);
    let timeUsedSec = Math.max(1, Math.round(totalActiveMs / 1000));
    if (currentSession.timed && currentSession.durationSec > 0) {
      const remSec = currentSession.deadlineMs
        ? Math.max(0, Math.ceil((currentSession.deadlineMs - Date.now()) / 1000))
        : 0;
      timeUsedSec = Math.min(currentSession.durationSec, Math.max(1, currentSession.durationSec - remSec));
    }

    let correctCount = 0;
    const domainScores = {};

    currentSession.questions.forEach((q, idx) => {
      const dom = q.category || "General";
      if (!domainScores[dom]) domainScores[dom] = { correct: 0, total: 0 };
      domainScores[dom].total += 1;

      const userChoice = currentSession.answers[idx];
      const isCorrect = userChoice === q.correct;
      if (isCorrect) {
        correctCount += 1;
        domainScores[dom].correct += 1;
      }

      if (currentSession.timed || userChoice !== undefined) {
        window.AppStorage.recordQuestionAttempt(q.id, isCorrect);
      }
    });

    const total = currentSession.questions.length;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= 70;

    window.AppStorage.recordSessionHistory({
      id: currentSession.id,
      dateIso: new Date().toISOString(),
      mode: currentSession.mode,
      track: currentSession.track,
      title: currentSession.title,
      totalQuestions: total,
      correctCount,
      percentage,
      passed,
      timeUsedSec,
      domainBreakdown: domainScores
    });

    window.AppStorage.clearActiveSession();

    lastResultsSnapshot = {
      mode: currentSession.mode,
      track: currentSession.track,
      title: currentSession.title,
      simBlueprint: currentSession.simBlueprint || null,
      immediateFeedback: Boolean(currentSession.immediateFeedback),
      questions: currentSession.questions,
      answers: { ...currentSession.answers },
      flags: { ...currentSession.flags },
      questionTimeMs: { ...currentSession.questionTimeMs },
      correctCount,
      total,
      percentage,
      passed,
      timeUsedSec,
      domainScores
    };

    renderResultsScreen();
    showScreen("screen-results", { keepToast: Boolean(autoExpired) });
  }

  // --- Results Screen & Analytics ---
  function renderResultsScreen() {
    if (!lastResultsSnapshot) return;
    const r = lastResultsSnapshot;

    const header = $("results-header");
    header.className = `results-header ${r.passed ? "pass" : "fail"}`;

    const badge = $("result-badge");
    badge.textContent = r.passed ? "PASS" : "FAIL";
    badge.className = `result-badge ${r.passed ? "pass" : "fail"}`;

    $("result-score").textContent = `${r.percentage}%`;
    $("result-detail").textContent = `${r.correctCount} out of ${r.total} correct`;
    $("result-time").textContent = `Time used: ${formatDuration(r.timeUsedSec)}`;
    const avgSec = Math.max(1, Math.round(r.timeUsedSec / r.total));
    $("result-pace").textContent = `Avg pace: ${avgSec}s / question`;

    // Weakest domains button
    const weakDomains = Object.entries(r.domainScores)
      .filter(([, d]) => Math.round((d.correct / d.total) * 100) < 70)
      .map(([name]) => name);
    const weakBtn = $("btn-drill-weakest-results");
    weakBtn.classList.toggle("hidden", weakDomains.length === 0);
    weakBtn.dataset.domains = JSON.stringify(weakDomains);

    // Personalized Study Prescription
    renderResultsPrescription(r, weakDomains);

    // Trend Sparkline
    const examSimHist = window.AppStorage.getState().history.filter(
      (h) => h.track === r.track && h.mode === "exam-sim"
    );
    trendScope = examSimHist.length >= 2 ? "exam-sim" : "all";
    document.querySelectorAll("#results-trend-scope [data-trend-scope]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.trendScope === trendScope);
    });
    renderTrendChart(r.track);

    // Dynamic Domain Breakdown (ordered canonically + any custom domains)
    const breakdownGrid = $("breakdown-grid");
    breakdownGrid.innerHTML = "";
    const canonical = getTrackDomains(r.track);
    const presentDomains = Object.keys(r.domainScores);
    const orderedDomains = [
      ...canonical.filter((d) => presentDomains.includes(d)),
      ...presentDomains.filter((d) => !canonical.includes(d)).sort()
    ];

    orderedDomains.forEach((dom) => {
      const d = r.domainScores[dom];
      const pct = Math.round((d.correct / d.total) * 100);
      const cls = pct >= 70 ? "good" : pct >= 50 ? "ok" : "bad";

      const card = document.createElement("button");
      card.type = "button";
      card.className = "breakdown-card";
      card.title = `Click to drill ${dom}`;

      const nameEl = document.createElement("div");
      nameEl.className = "breakdown-card-name";
      nameEl.textContent = dom;

      const scoreEl = document.createElement("div");
      scoreEl.className = "breakdown-card-score";
      scoreEl.textContent = `${d.correct}/${d.total} (${pct}%)`;

      const bar = document.createElement("div");
      bar.className = "breakdown-bar";
      const fill = document.createElement("div");
      fill.className = `breakdown-fill ${cls}`;
      fill.style.width = `${pct}%`;
      const mark = document.createElement("div");
      mark.className = "domain-pass-mark";
      bar.appendChild(fill);
      bar.appendChild(mark);

      card.appendChild(nameEl);
      card.appendChild(scoreEl);
      card.appendChild(bar);
      card.addEventListener("click", () => {
        const trackPool = getTrackQuestions(r.track).filter((q) => q.category === dom);
        const pool = shuffle(trackPool.length > 0 ? trackPool : allQuestions.filter((q) => q.category === dom));
        startSession({
          mode: "topic-drill",
          track: r.track,
          title: `Drill: ${dom}`,
          questions: pool.slice(0, Math.min(25, pool.length)),
          timed: false,
          durationSec: 0,
          immediateFeedback: true
        });
      });

      breakdownGrid.appendChild(card);
    });

    // Reset review filters cleanly (fixes active pill mismatch bug!)
    reviewFilter = "all";
    reviewDomainFilter = "all";
    reviewSearchQuery = "";
    $("review-search").value = "";
    document.querySelectorAll("#review-filters .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.reviewFilter === "all");
    });

    const domainSelect = $("review-domain-filter");
    domainSelect.innerHTML = '<option value="all">All Domains</option>';
    orderedDomains.forEach((dom) => {
      const opt = document.createElement("option");
      opt.value = dom;
      opt.textContent = dom;
      domainSelect.appendChild(opt);
    });

    renderReviewList();
  }

  function renderResultsPrescription(r, weakDomains) {
    const panel = $("results-prescription");
    const body = $("results-prescription-body");
    const drillBtn = $("btn-start-prescription");
    if (!panel || !body || !drillBtn) return;

    const missedQuestions = [];
    let missedOhio = 0;
    let missedIso = 0;
    r.questions.forEach((q, idx) => {
      if (r.answers[idx] !== q.correct) {
        missedQuestions.push(q);
        if (q.ohioAmendment) missedOhio += 1;
        if (q.diagram || q.category === "Isometric Analysis") missedIso += 1;
      }
    });

    if (missedQuestions.length === 0) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    const rankedDomains = Object.entries(r.domainScores)
      .map(([name, d]) => ({ name, pct: Math.round((d.correct / d.total) * 100), missed: d.total - d.correct, total: d.total }))
      .filter((d) => d.missed > 0)
      .sort((a, b) => a.pct - b.pct || b.missed - a.missed)
      .slice(0, 4);

    const priorityDomains = weakDomains.length > 0 ? weakDomains : rankedDomains.map((d) => d.name);
    drillBtn.dataset.domains = JSON.stringify(priorityDomains);

    const summaryParts = [];
    if (r.passed && weakDomains.length === 0) {
      summaryParts.push(`Passing score (${r.percentage}%). Polish these ${missedQuestions.length} remaining misses before PSI exam day:`);
    } else {
      summaryParts.push(`Target domains below 70% first (${priorityDomains.length} priority area${priorityDomains.length === 1 ? "" : "s"}).`);
    }
    if (missedOhio > 0) summaryParts.push(`${missedOhio} Ohio OAC 4101:3 amendment miss${missedOhio === 1 ? "" : "es"} — review "Ohio vs IPC" tab.`);
    if (missedIso > 0) summaryParts.push(`${missedIso} Isometric/sizing miss${missedIso === 1 ? "" : "es"} — practice with Reference calculators.`);

    const domainCards = rankedDomains
      .map((d) => {
        const refs = [...new Set(
          missedQuestions
            .filter((q) => q.category === d.name && q.reference)
            .map((q) => q.reference)
        )].slice(0, 2);
        return (
          `<div class="prescription-item">` +
          `<strong>${escapeHtml(d.name)} · ${d.pct}% (${d.missed} missed)</strong>` +
          `<span>${refs.length ? "Review: " + escapeHtml(refs.join(" · ")) : "Drill missed concepts in this domain"}</span>` +
          `</div>`
        );
      })
      .join("");

    body.innerHTML =
      `<p class="prescription-summary">${escapeHtml(summaryParts.join(" "))}</p>` +
      `<div class="prescription-list">${domainCards}</div>`;
  }

  function renderTrendChart(track) {
    const allTrackHist = window.AppStorage.getState().history.filter((h) => h.track === track);
    const scopedHist = trendScope === "exam-sim"
      ? allTrackHist.filter((h) => h.mode === "exam-sim")
      : allTrackHist;
    const history = scopedHist.slice(0, 12).reverse();
    const panel = $("results-trend-panel");
    const box = $("results-trend-chart");
    $("results-trend-title").textContent = trendScope === "exam-sim"
      ? "Official Timed Exam Readiness Trend"
      : "All-Session Score Trend";
    $("results-trend-subtitle").textContent = trendScope === "exam-sim"
      ? "Timed PSI simulations only · 70% passing threshold dashed"
      : "Includes practice drills & timed sims · 70% threshold dashed";

    if (allTrackHist.length < 2) {
      panel.classList.add("hidden");
      return;
    }

    panel.classList.remove("hidden");
    if (history.length < 2) {
      box.innerHTML = '<div class="muted" style="padding:12px 0;">Complete at least 2 Official Timed Exam Simulations to chart timed readiness separately from practice drills.</div>';
      return;
    }

    const w = 680;
    const h = 136;
    const padX = 32;
    const padTop = 26;
    const padBottom = 22;
    const innerW = w - padX * 2;
    const innerH = h - padTop - padBottom;

    const pts = history.map((item, idx) => {
      const x = padX + (idx / Math.max(1, history.length - 1)) * innerW;
      const y = padTop + (1 - Math.min(100, Math.max(0, item.percentage)) / 100) * innerH;
      return { x, y, pct: item.percentage, passed: item.passed, label: `#${idx + 1}` };
    });

    const y70 = padTop + (1 - 0.7) * innerH;
    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = pts
      .map(
        (p) =>
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${
            p.passed ? "var(--color-success)" : "var(--color-error)"
          }" stroke="var(--color-surface)" stroke-width="1.5" />` +
          `<text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="var(--color-text-muted)" font-family="var(--font-mono)">${p.pct}%</text>` +
          `<text x="${p.x.toFixed(1)}" y="${h - 5}" text-anchor="middle" font-size="9.5" fill="var(--color-text-faint)" font-family="var(--font-mono)">${p.label}</text>`
      )
      .join("");

    box.innerHTML =
      `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Score trend chart">` +
      `<line x1="${padX}" y1="${y70.toFixed(1)}" x2="${w - padX}" y2="${y70.toFixed(1)}" stroke="var(--color-warning)" stroke-dasharray="5 4" stroke-width="1.5" />` +
      `<path d="${linePath}" fill="none" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />` +
      dots +
      `</svg>`;
  }

  function renderReviewList() {
    if (!lastResultsSnapshot) return;
    const list = $("review-list");
    list.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E"];
    const qQuery = reviewSearchQuery.trim().toLowerCase();
    let countShown = 0;

    lastResultsSnapshot.questions.forEach((q, idx) => {
      const userAns = lastResultsSnapshot.answers[idx];
      const isCorrect = userAns === q.correct;
      const isFlagged = Boolean(lastResultsSnapshot.flags[idx]);
      const isUnanswered = userAns === undefined;

      if (reviewFilter === "incorrect" && isCorrect) return;
      if (reviewFilter === "flagged" && !isFlagged) return;
      if (reviewFilter === "unanswered" && !isUnanswered) return;
      if (reviewFilter === "ohio" && !q.ohioAmendment) return;
      if (reviewDomainFilter !== "all" && q.category !== reviewDomainFilter) return;

      if (qQuery) {
        const hay = `${q.question} ${q.explanation} ${q.reference} ${q.ohioNote || ""} ${q.category}`.toLowerCase();
        if (!hay.includes(qQuery)) return;
      }

      countShown++;
      const item = document.createElement("article");
      item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;

      const header = document.createElement("div");
      header.className = "review-item-header";

      const qNum = document.createElement("span");
      qNum.className = "review-q-num";
      qNum.textContent = `Q${idx + 1}`;
      header.appendChild(qNum);

      const catTag = document.createElement("span");
      catTag.className = "category-tag";
      catTag.textContent = q.category;
      header.appendChild(catTag);

      const statusTag = document.createElement("span");
      statusTag.className = `review-status ${isCorrect ? "correct-status" : "incorrect-status"}`;
      statusTag.textContent = isCorrect ? "✓ Correct" : isUnanswered ? "— Unanswered" : "✗ Incorrect";
      header.appendChild(statusTag);

      if (q.ohioAmendment) {
        const ohTag = document.createElement("span");
        ohTag.className = "ohio-badge";
        ohTag.textContent = "OHIO";
        header.appendChild(ohTag);
      }

      if (isFlagged) {
        const flTag = document.createElement("span");
        flTag.className = "review-flag-badge";
        flTag.textContent = "⚑ Flagged";
        header.appendChild(flTag);
      }

      const bkmBtn = document.createElement("button");
      bkmBtn.type = "button";
      bkmBtn.className = "btn-chip";
      const isBm = window.AppStorage.isBookmarked(q.id);
      bkmBtn.setAttribute("aria-pressed", String(isBm));
      bkmBtn.textContent = isBm ? "Bookmarked" : "Bookmark";
      bkmBtn.addEventListener("click", () => {
        const next = window.AppStorage.toggleBookmark(q.id);
        bkmBtn.setAttribute("aria-pressed", String(next));
        bkmBtn.textContent = next ? "Bookmarked" : "Bookmark";
      });
      header.appendChild(bkmBtn);

      const spentSec = Math.round((lastResultsSnapshot.questionTimeMs[idx] || 0) / 1000);
      const timeBadge = document.createElement("span");
      timeBadge.className = "review-time-badge";
      timeBadge.textContent = `${spentSec}s`;
      header.appendChild(timeBadge);

      item.appendChild(header);

      const qText = document.createElement("div");
      qText.className = "review-question-text";
      qText.textContent = q.question;
      item.appendChild(qText);

      if (q.diagram) {
        const svg = renderSvgMarkup(q.diagram, true);
        if (svg) {
          const isoBox = document.createElement("div");
          isoBox.className = "iso-diagram-box";
          isoBox.style.marginBottom = "12px";
          isoBox.innerHTML = svg;
          item.appendChild(isoBox);
        }
      }

      const ansWrap = document.createElement("div");
      ansWrap.className = "review-answers";
      if (isUnanswered) {
        const noAns = document.createElement("div");
        noAns.className = "review-answer user-wrong";
        noAns.textContent = "No answer selected";
        ansWrap.appendChild(noAns);
      }
      q.options.forEach((opt, j) => {
        const ansLine = document.createElement("div");
        ansLine.className = "review-answer";
        if (j === q.correct) ansLine.classList.add("correct-answer");
        else if (j === userAns) ansLine.classList.add("user-wrong");
        ansLine.textContent = `${letters[j] || j + 1}. ${opt}`;
        ansWrap.appendChild(ansLine);
      });
      item.appendChild(ansWrap);

      const expBox = document.createElement("div");
      expBox.className = "review-explanation";
      const expP = document.createElement("p");
      expP.textContent = q.explanation;
      expBox.appendChild(expP);

      if (q.ohioNote) {
        const ohBox = document.createElement("div");
        ohBox.className = "ohio-callout";
        ohBox.innerHTML = `<strong>Ohio OPC Note:</strong> ${escapeHtml(q.ohioNote)}`;
        expBox.appendChild(ohBox);
      }

      const refWrap = document.createElement("div");
      refWrap.className = "feedback-refs";
      const refTag = document.createElement("span");
      refTag.className = "ref-tag";
      refTag.textContent = `${q.reference}${q.codeEdition ? " · " + q.codeEdition : ""}`;
      refWrap.appendChild(refTag);
      expBox.appendChild(refWrap);

      item.appendChild(expBox);
      list.appendChild(item);
    });

    if (countShown === 0) {
      const empty = document.createElement("div");
      empty.style.cssText = "text-align:center;padding:2rem;color:var(--color-text-muted);";
      empty.textContent = "No reviewed questions match the current filter.";
      list.appendChild(empty);
    }
  }

  // --- Flashcards Mode ---
  function getTrackFilteredIds(idList, track) {
    const trackSet = new Set(getTrackQuestions(track).map((q) => String(q.id)));
    return idList.filter((id) => trackSet.has(String(id)));
  }

  function prioritizeByLeitner(pool) {
    const progress = window.AppStorage.getState().flashcardProgress || {};
    const buckets = { 0: [], 1: [], 2: [], 3: [] };
    shuffle(pool).forEach((q) => {
      const entry = progress[String(q.id)];
      const box = entry && entry.box ? Math.min(3, Math.max(1, Number(entry.box))) : 0;
      buckets[box].push(q);
    });
    return [...buckets[1], ...buckets[0], ...buckets[2], ...buckets[3]];
  }

  function startFlashcards(deckType) {
    const trackPool = getTrackQuestions(activeTrack);
    let filtered = trackPool;

    if (deckType === "due") {
      const progress = window.AppStorage.getState().flashcardProgress || {};
      const dueCards = trackPool.filter((q) => {
        const entry = progress[String(q.id)];
        return !entry || (entry.box || 1) < 3;
      });
      filtered = dueCards.length > 0 ? dueCards : trackPool;
    } else if (deckType === "ohio") {
      filtered = trackPool.filter((q) => q.ohioAmendment);
    } else if (deckType === "isometric") {
      filtered = trackPool.filter((q) => Boolean(q.diagram) || q.category === "Isometric Analysis" || q.category === "Plumbing Math & Safety");
    } else if (deckType === "bookmarked") {
      const bmSet = new Set(getTrackFilteredIds(window.AppStorage.getBookmarkedQuestionIds(), activeTrack).map(String));
      filtered = trackPool.filter((q) => bmSet.has(String(q.id)));
    } else if (deckType === "missed") {
      const missedSet = new Set(getTrackFilteredIds(window.AppStorage.getMissedQuestionIds(), activeTrack).map(String));
      filtered = trackPool.filter((q) => missedSet.has(String(q.id)));
    }

    if (filtered.length === 0) {
      showToast("No cards in that deck for the active track yet. Try All Track Cards or Bookmark questions first.");
      return;
    }

    const ordered = prioritizeByLeitner(filtered);
    flashcardDeck = ordered.slice(0, deckType === "all" || deckType === "due" ? Math.min(30, ordered.length) : ordered.length);
    flashcardIndex = 0;
    flashcardFlipped = false;
    showScreen("screen-flashcards");
    renderFlashcard();
  }

  function renderFlashcard() {
    if (!flashcardDeck.length) return;
    const card = flashcardDeck[flashcardIndex];
    $("fc-counter").textContent = `Card ${flashcardIndex + 1} of ${flashcardDeck.length}`;
    $("fc-category").textContent = card.category;
    $("fc-ohio-badge").classList.toggle("hidden", !card.ohioAmendment);
    $("fc-edition").textContent = card.codeEdition || "2024 OPC";
    $("fc-question").textContent = card.question;
    $("fc-answer").textContent = card.options[card.correct];
    $("fc-explanation").textContent = card.explanation;
    $("fc-reference").textContent = card.reference;

    const fcProg = window.AppStorage.getState().flashcardProgress[String(card.id)];
    const boxBadge = $("fc-box-badge");
    if (boxBadge) {
      boxBadge.textContent = fcProg && fcProg.box ? `Box ${fcProg.box}/3` : "New";
    }
    $("flashcard-card").setAttribute("aria-expanded", String(flashcardFlipped));

    if (card.ohioNote) {
      $("fc-ohio-note").classList.remove("hidden");
      $("fc-ohio-text").textContent = card.ohioNote;
    } else {
      $("fc-ohio-note").classList.add("hidden");
    }

    const frontIso = $("fc-iso-front");
    const backIso = $("fc-iso-back");
    if (card.diagram) {
      const fSvg = renderSvgMarkup(card.diagram, false);
      const bSvg = renderSvgMarkup(card.diagram, true);
      frontIso.innerHTML = fSvg;
      backIso.innerHTML = bSvg;
      frontIso.classList.toggle("hidden", !fSvg);
      backIso.classList.toggle("hidden", !bSvg);
    } else {
      frontIso.classList.add("hidden");
      backIso.classList.add("hidden");
      frontIso.innerHTML = "";
      backIso.innerHTML = "";
    }

    $("fc-back").classList.toggle("hidden", !flashcardFlipped);
    $("btn-fc-prev").disabled = flashcardIndex === 0;
    $("btn-fc-next").disabled = flashcardIndex >= flashcardDeck.length - 1;

    const bm = window.AppStorage.isBookmarked(card.id);
    const bmBtn = $("btn-fc-bookmark");
    bmBtn.setAttribute("aria-pressed", String(bm));
    bmBtn.textContent = bm ? "Bookmarked" : "Bookmark";

    document.querySelectorAll("[data-fc-rate]").forEach((btn) => {
      btn.disabled = !flashcardFlipped;
      btn.classList.toggle("active", Boolean(fcProg && fcProg.confidence === btn.dataset.fcRate));
    });
  }

  // --- Study Hub Rendering ---
  function renderHub() {
    const state = window.AppStorage.getState();
    const trackQs = getTrackQuestions(activeTrack);
    const tradeCount = getTrackQuestions("ocilb-trade").length;
    const lawCount = getTrackQuestions("business-law").length;

    $("bank-empty-alert").classList.toggle("hidden", allQuestions.length > 0);
    $("hub-bank-counts").textContent = `${tradeCount} Plumbing Trade Qs · ${lawCount} Ohio Business & Law Qs (${allQuestions.length} Total)`;

    // Track tabs
    document.querySelectorAll(".track-tab").forEach((tab) => {
      const isSelected = tab.dataset.track === activeTrack;
      tab.classList.toggle("active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    const isLaw = activeTrack === "business-law";
    $("hub-track-badge").textContent = isLaw ? "OHIO BUSINESS & LAW" : "PSI / OCILB PLUMBING TRADE";
    $("hub-edition-badge").textContent = isLaw ? "NASCLA Ohio 4th Ed · ORC 4740 / 1311" : "2024 Ohio Plumbing Code (OAC 4101:3)";
    $("sim-card-title").textContent = isLaw ? "Official Ohio Business & Law Exam" : "Official PSI / OCILB Trade Exam";
    $("sim-card-meta").textContent = isLaw ? "50 Qs · 2:00:00 · 70% Pass" : "100 Qs · 4:00:00 · 70% Pass";
    $("sim-card-desc").textContent = isLaw
      ? "Exact 50-question, 11-domain PSI distribution covering estimating, contracts, OCILB licensing, Ohio taxes, OSHA, and Mechanics' Liens."
      : "Blueprint-weighted random draw across official OCILB domains with wall-clock timer, flag review, and PSI-style option strikethrough.";
    $("trade-sim-options").classList.toggle("hidden", isLaw);
    $("card-ohio-spotlight").classList.toggle("hidden", isLaw);
    $("card-iso-trainer").classList.toggle("hidden", isLaw);
    updateIosInstallBanner();

    // Resume Banner
    const activeSession = window.AppStorage.getActiveSession();
    const resumeBanner = $("resume-banner");
    if (activeSession && Array.isArray(activeSession.questionIds) && activeSession.questionIds.length > 0) {
      resumeBanner.classList.remove("hidden");
      $("resume-title").textContent = activeSession.title || "Saved Session";
      const ansLen = Object.keys(activeSession.answers || {}).length;
      const remText = activeSession.timed
        ? ` · ${formatDuration(activeSession.pausedRemainingSec || 0)} left`
        : " · Untimed";
      $("resume-meta").textContent = `${ansLen}/${activeSession.questionIds.length} answered${remText}`;
    } else {
      resumeBanner.classList.add("hidden");
    }

    // KPIs
    let attemptedInTrack = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;
    trackQs.forEach((q) => {
      const st = state.questionStats[String(q.id)];
      if (st && st.attempts > 0) {
        attemptedInTrack += 1;
        totalAttempts += st.attempts;
        totalCorrect += st.correct;
      }
    });

    const masteryPct = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const trackHistory = state.history.filter((h) => h.track === activeTrack);
    const simsPassed = trackHistory.filter((h) => h.mode === "exam-sim" && h.passed).length;
    const simsTotal = trackHistory.filter((h) => h.mode === "exam-sim").length;
    const missedIds = getTrackFilteredIds(window.AppStorage.getMissedQuestionIds(), activeTrack);
    const bookmarkedIds = getTrackFilteredIds(window.AppStorage.getBookmarkedQuestionIds(), activeTrack);

    $("kpi-mastery").textContent = `${masteryPct}%`;
    $("kpi-exams-passed").textContent = String(simsPassed);
    $("kpi-exams-total").textContent = `${simsTotal} exam sims done`;
    $("kpi-coverage").textContent = `${attemptedInTrack} / ${trackQs.length}`;
    $("kpi-accuracy-sub").textContent = totalAttempts > 0 ? `${totalCorrect}/${totalAttempts} correct` : "No attempts yet";
    $("kpi-decks").textContent = `${missedIds.length} / ${bookmarkedIds.length}`;
    $("missed-count-meta").textContent = `${missedIds.length} in missed queue`;

    const ohioCount = getTrackQuestions("ocilb-trade").filter((q) => q.ohioAmendment).length;
    $("ohio-count-meta").textContent = `${ohioCount} Ohio-specific Qs`;
    const isoMathCount = getTrackQuestions("ocilb-trade").filter(
      (q) => Boolean(q.diagram) || q.category === "Isometric Analysis" || q.category === "Plumbing Math & Safety"
    ).length;
    $("iso-count-meta").textContent = `${isoMathCount} visual & math Qs`;

    // Domain Chips & Domain Mastery Breakdown
    const domains = getTrackDomains(activeTrack);
    const chipsBox = $("drill-domain-chips");
    chipsBox.innerHTML = "";
    const masteryBox = $("hub-domain-mastery");
    masteryBox.innerHTML = "";

    // Keep valid domain selections for current track
    selectedDrillDomains = new Set([...selectedDrillDomains].filter((d) => domains.includes(d)));

    domains.forEach((dom) => {
      const domQs = trackQs.filter((q) => q.category === dom);
      let dAttempts = 0;
      let dCorrect = 0;
      domQs.forEach((q) => {
        const st = state.questionStats[String(q.id)];
        if (st && st.attempts > 0) {
          dAttempts += st.attempts;
          dCorrect += st.correct;
        }
      });
      const dPct = dAttempts > 0 ? Math.round((dCorrect / dAttempts) * 100) : null;

      // Chip
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `domain-chip${selectedDrillDomains.has(dom) ? " selected" : ""}`;
      chip.textContent = `${dom} (${domQs.length})`;
      chip.addEventListener("click", () => {
        if (selectedDrillDomains.has(dom)) selectedDrillDomains.delete(dom);
        else selectedDrillDomains.add(dom);
        chip.classList.toggle("selected", selectedDrillDomains.has(dom));
      });
      chipsBox.appendChild(chip);

      // Mastery Row
      const row = document.createElement("div");
      row.className = "domain-mastery-row";

      const left = document.createElement("div");
      const top = document.createElement("div");
      top.className = "domain-row-top";
      const nameSpan = document.createElement("span");
      nameSpan.textContent = dom;
      const pctSpan = document.createElement("span");
      pctSpan.className = "muted";
      pctSpan.textContent = dPct === null ? `0/${domQs.length} seen` : `${dPct}% (${dCorrect}/${dAttempts})`;
      top.appendChild(nameSpan);
      top.appendChild(pctSpan);

      const trackBar = document.createElement("div");
      trackBar.className = "domain-bar-track";
      const fill = document.createElement("div");
      const cls = dPct === null ? "" : dPct >= 70 ? "good" : dPct >= 50 ? "ok" : "bad";
      fill.className = `domain-bar-fill ${cls}`;
      fill.style.width = `${dPct || 0}%`;
      const mark = document.createElement("div");
      mark.className = "domain-pass-mark";
      trackBar.appendChild(fill);
      trackBar.appendChild(mark);

      left.appendChild(top);
      left.appendChild(trackBar);

      const drillBtn = document.createElement("button");
      drillBtn.type = "button";
      drillBtn.className = "btn-chip";
      drillBtn.textContent = "Drill";
      drillBtn.addEventListener("click", () => {
        startSession({
          mode: "topic-drill",
          track: activeTrack,
          title: `Drill: ${dom}`,
          questions: shuffle(domQs).slice(0, Math.min(25, domQs.length)),
          timed: false,
          durationSec: 0,
          immediateFeedback: true
        });
      });

      row.appendChild(left);
      row.appendChild(drillBtn);
      masteryBox.appendChild(row);
    });

    // Recent History
    const histList = $("hub-history-list");
    histList.innerHTML = "";
    $("history-count-label").textContent = `${state.history.length} total sessions`;
    if (state.history.length === 0) {
      const empty = document.createElement("div");
      empty.className = "muted";
      empty.style.padding = "1rem 0";
      empty.textContent = "Complete an exam simulation or practice drill to record score history here.";
      histList.appendChild(empty);
    } else {
      state.history.slice(0, 15).forEach((entry) => {
        const row = document.createElement("div");
        row.className = "history-row";

        const meta = document.createElement("div");
        meta.className = "history-row-meta";
        const t = document.createElement("strong");
        t.textContent = entry.title;
        const sub = document.createElement("span");
        sub.className = "muted";
        const dateStr = entry.dateIso ? new Date(entry.dateIso).toLocaleDateString() : "";
        sub.textContent = `${entry.correctCount}/${entry.totalQuestions} · ${formatDuration(entry.timeUsedSec || 0)} · ${dateStr}`;
        meta.appendChild(t);
        meta.appendChild(sub);

        const sc = document.createElement("span");
        sc.className = `history-row-score ${entry.passed ? "pass" : "fail"}`;
        sc.textContent = `${entry.percentage}%`;

        row.appendChild(meta);
        row.appendChild(sc);
        histList.appendChild(row);
      });
    }
  }

  // --- Reference & Calculators Drawer Controllers ---
  function initCalculatorsAndReference() {
    const calc = window.PlumbingCalculators;
    if (!calc) return;

    // 1. Fixture inputs for DFU calculator
    const fixBox = $("calc-dfu-fixtures");
    fixBox.innerHTML = "";
    calc.DFU_FIXTURES.forEach((f) => {
      const row = document.createElement("div");
      row.className = "calc-fixture-row";
      const lbl = document.createElement("span");
      lbl.textContent = `${f.label} (${f.dfu})`;
      const inp = document.createElement("input");
      inp.type = "number";
      inp.min = "0";
      inp.value = "0";
      inp.dataset.fixtureId = f.id;
      inp.setAttribute("aria-label", `Quantity of ${f.label}`);
      inp.addEventListener("input", updateDfuCalc);
      row.appendChild(lbl);
      row.appendChild(inp);
      fixBox.appendChild(row);
    });

    function updateDfuCalc() {
      const appVal = $("calc-dfu-app").value;
      $("calc-dfu-slope").disabled = appVal !== "building-drain";
      const counts = [...fixBox.querySelectorAll("input")].map((i) => ({
        id: i.dataset.fixtureId,
        count: Number(i.value) || 0
      }));
      const overrideRaw = $("calc-dfu-override").value.trim();
      const customDfu = overrideRaw !== "" ? Number(overrideRaw) : undefined;
      const res = calc.calculateDfuAndPipeSize({
        fixtureCounts: counts,
        customDfu,
        application: appVal,
        slope: $("calc-dfu-slope").value,
        hasWaterCloset: $("calc-dfu-has-wc").checked
      });
      const box = $("calc-dfu-result");
      box.innerHTML =
        `<div class="calc-result-main">${escapeHtml(res.recommendedSize)} minimum (${res.totalDfu} DFU)</div>` +
        `<div class="calc-result-sub">${escapeHtml(res.reference)} · Max capacity at this size: ${res.maxCapacity !== null ? res.maxCapacity + " DFU" : "Engineered"}</div>` +
        res.notes.map((n) => `<div class="calc-result-sub">${escapeHtml(n)}</div>`).join("");
    }

    ["calc-dfu-app", "calc-dfu-slope", "calc-dfu-override", "calc-dfu-has-wc"].forEach((id) => {
      $(id).addEventListener("input", updateDfuCalc);
      $(id).addEventListener("change", updateDfuCalc);
    });
    updateDfuCalc();

    // 2. Slope & Grade Calc
    function updateSlopeCalc() {
      const res = calc.calculateSlopeAndFall({
        runFeet: Number($("calc-slope-run").value) || 0,
        pitch: $("calc-slope-pitch").value
      });
      $("calc-slope-result").innerHTML =
        `<div class="calc-result-main">${res.totalDropInches} in (${res.totalDropFeet} ft) total fall</div>` +
        `<div class="calc-result-sub">Grade: ${res.percentGrade}% · ${escapeHtml(res.minPipeRule)}</div>`;
    }
    $("calc-slope-run").addEventListener("input", updateSlopeCalc);
    $("calc-slope-pitch").addEventListener("change", updateSlopeCalc);
    updateSlopeCalc();

    // 3. Vent Sizing Calc
    function updateVentCalc() {
      const wetRaw = $("calc-vent-wet-dfu").value.trim();
      const stackRaw = $("calc-vent-stack-dfu").value.trim();
      const lenRaw = $("calc-vent-length").value.trim();
      const res = calc.calculateVentSizing({
        wetDfu: wetRaw === "" ? 0 : Number(wetRaw),
        drainSize: $("calc-vent-stack-size").value,
        stackDfu: stackRaw === "" ? 0 : Number(stackRaw),
        ventLengthFt: lenRaw === "" ? 30 : Number(lenRaw)
      });
      $("calc-vent-result").innerHTML =
        `<div class="calc-result-main">Wet Vent: ${escapeHtml(res.wetVentSize)} · Stack Vent: ${escapeHtml(res.stackVentSize)}</div>` +
        `<div class="calc-result-sub">Min Dry Branch Vent: ${escapeHtml(res.minDryBranchVent)} · Table 906.1 max length: ${res.maxAllowedLength ? res.maxAllowedLength + " ft" : "Check table"}</div>` +
        `<div class="calc-result-sub">${escapeHtml(res.dryVentNote)}</div>` +
        `<div class="calc-result-sub">${escapeHtml(res.ohioFrostNote)}</div>`;
    }
    ["calc-vent-wet-dfu", "calc-vent-stack-size", "calc-vent-stack-dfu", "calc-vent-length"].forEach((id) => {
      $(id).addEventListener("input", updateVentCalc);
      $(id).addEventListener("change", updateVentCalc);
    });
    updateVentCalc();

    // 4. Pipe Math & Storm Calc
    function renderMathInputs() {
      const mode = $("calc-math-mode").value;
      const box = $("calc-math-inputs");
      if (mode === "offset45") {
        box.innerHTML = `<label><span>Offset / Rise (inches)</span><input type="number" id="m-offset" value="12" min="0" step="0.25"></label>`;
      } else if (mode === "rolling") {
        box.innerHTML =
          `<label><span>Roll (inches)</span><input type="number" id="m-roll" value="12" min="0" step="0.25"></label>` +
          `<label><span>Rise (inches)</span><input type="number" id="m-rise" value="16" min="0" step="0.25"></label>`;
      } else if (mode === "head") {
        box.innerHTML =
          `<label><span>Direction</span><select id="m-dir"><option value="ft-to-psi">Feet Head → PSI (× 0.433)</option><option value="psi-to-ft">PSI → Feet Head (× 2.31)</option></select></label>` +
          `<label><span>Input Value</span><input type="number" id="m-val" value="100" min="0" step="0.1"></label>`;
      } else {
        box.innerHTML =
          `<label><span>Projected Roof Area (sq ft)</span><input type="number" id="m-area" value="5000" min="0" step="50"></label>` +
          `<label><span>Rainfall Rate (in/hr · OH ~2.8–3)</span><input type="number" id="m-rain" value="3" min="0" step="0.1"></label>` +
          `<label><span>Horizontal Storm Slope</span><select id="m-storm-slope"><option value="1/16">1/16 in/ft</option><option value="1/8">1/8 in/ft</option><option value="1/4" selected>1/4 in/ft (Std)</option><option value="1/2">1/2 in/ft</option></select></label>`;
      }
      box.querySelectorAll("input, select").forEach((el) => {
        el.addEventListener("input", updateMathCalc);
        el.addEventListener("change", updateMathCalc);
      });
      updateMathCalc();
    }

    function updateMathCalc() {
      const mode = $("calc-math-mode").value;
      const params = { mode };
      if (mode === "offset45") params.offset = Number($("m-offset")?.value) || 0;
      else if (mode === "rolling") {
        params.roll = Number($("m-roll")?.value) || 0;
        params.rise = Number($("m-rise")?.value) || 0;
      } else if (mode === "head") {
        params.direction = $("m-dir")?.value || "ft-to-psi";
        params.value = Number($("m-val")?.value) || 0;
      } else {
        params.areaSqFt = Number($("m-area")?.value) || 0;
        const rRaw = $("m-rain")?.value;
        params.rainfallInHr = rRaw === undefined || rRaw === "" ? 3 : Number(rRaw);
        params.slope = $("m-storm-slope")?.value || "1/4";
      }
      const res = calc.calculatePipeMath(params);
      $("calc-math-result").innerHTML =
        `<div class="calc-result-main">${escapeHtml(res.primaryLabel)}: ${escapeHtml(res.primaryValue)}</div>` +
        res.details.map((d) => `<div class="calc-result-sub">${escapeHtml(d)}</div>`).join("");
    }
    $("calc-math-mode").addEventListener("change", renderMathInputs);
    renderMathInputs();

    // 5. Trap Arm Calculator (Table 909.1)
    function updateTrapArmCalc() {
      if (typeof calc.calculateTrapArm !== "function") return;
      const res = calc.calculateTrapArm({
        pipeSize: $("calc-trap-size").value,
        slope: $("calc-trap-slope").value
      });
      const mainText = res.compliant
        ? `Max Trap-to-Vent: ${res.maxFeet} ft (${res.pipeSize}" @ ${res.slope}"/ft)`
        : `Non-Compliant Slope (${res.pipeSize}" @ ${res.slope}"/ft)`;
      $("calc-trap-result").innerHTML =
        `<div class="calc-result-main">${escapeHtml(mainText)}</div>` +
        `<div class="calc-result-sub">${escapeHtml(res.reference)} · Standard Table 909.1 slope: ${escapeHtml(res.codeSlope)}</div>` +
        res.notes.map((n) => `<div class="calc-result-sub">${escapeHtml(n)}</div>`).join("");
    }
    if ($("calc-trap-size") && $("calc-trap-slope")) {
      $("calc-trap-size").addEventListener("change", updateTrapArmCalc);
      $("calc-trap-slope").addEventListener("change", updateTrapArmCalc);
      updateTrapArmCalc();
    }

    // 6. Gas Pipe Sizing Calculator (2021 IFGC Table 402.4(2))
    function updateGasCalc() {
      if (typeof calc.calculateGasPipe !== "function") return;
      const len = Number($("calc-gas-length").value) || 0;
      const btu = Math.max(0, Number($("calc-gas-btu").value) || 0);
      const hv = Math.max(1, Number($("calc-gas-hv").value) || 1000);
      const mat = $("calc-gas-material").value;
      const res = calc.calculateGasPipe({ lengthFt: len, demandCfh: btu / hv });
      const matNote = mat === "csst"
        ? "Note: Sch 40 black-steel lookup shown above; verify exact EHD rating in IFGC Table 402.4(15)/(16) when using CSST."
        : "";
      $("calc-gas-result").innerHTML =
        `<div class="calc-result-main">${escapeHtml(res.recommendedSize)} (${res.demandCfh} CFH @ ${res.lengthFt} ft)</div>` +
        `<div class="calc-result-sub">${escapeHtml(res.reference)}</div>` +
        (matNote ? `<div class="calc-result-sub">${escapeHtml(matNote)}</div>` : "") +
        res.notes.map((n) => `<div class="calc-result-sub">${escapeHtml(n)}</div>`).join("");
    }
    ["calc-gas-length", "calc-gas-btu", "calc-gas-hv", "calc-gas-material"].forEach((id) => {
      if ($(id)) {
        $(id).addEventListener("input", updateGasCalc);
        $(id).addEventListener("change", updateGasCalc);
      }
    });
    updateGasCalc();

    // 7. OSHA Trenching & OPC Table 403.1 Calculator
    function updateTrenchCalc() {
      if (typeof calc.calculateTrenchAndFixtures !== "function") return;
      const occ = $("calc-fix-occupancy").value;
      const occVal = Math.max(1, Number($("calc-fix-occupants").value) || 1);
      const res = calc.calculateTrenchAndFixtures({
        depthFt: Number($("calc-trench-depth").value) || 0,
        bottomWidthFt: Number($("calc-trench-width")?.value) || 3,
        soilType: $("calc-trench-soil").value,
        buildingSqFt: Number($("calc-fix-sqft")?.value) || 0,
        occupancy: occ,
        occupants: occVal,
        units: occ === "R-2" ? occVal : undefined
      });
      const t = res.trench;
      const f = res.fixtures;
      const wcLine = occ === "R-2"
        ? `R-2 Units: ${f.totalWc} WC · ${f.totalLav} Lav · ${f.tubsShowers} Tub/Shower · ${f.kitchenSinks} Kitchen Sink`
        : `Fixtures (${f.occupancy}, ${f.occupants} occ): ${f.maleWc}M/${f.femaleWc}F WC · ${f.maleLav}M/${f.femaleLav}F Lav · ${f.drinkingFountains} DF · ${f.serviceSinks} Service`;
      $("calc-trench-result").innerHTML =
        `<div class="calc-result-main">Trench Top Width: ${t.topWidthFt} ft (${escapeHtml(t.slopeSpec)})</div>` +
        `<div class="calc-result-sub">${escapeHtml(wcLine)}</div>` +
        t.notes.map((n) => `<div class="calc-result-sub">${escapeHtml(n)}</div>`).join("") +
        f.notes.map((n) => `<div class="calc-result-sub">${escapeHtml(n)}</div>`).join("");
    }
    ["calc-trench-depth", "calc-trench-width", "calc-trench-soil", "calc-fix-sqft", "calc-fix-occupancy", "calc-fix-occupants"].forEach((id) => {
      if ($(id)) {
        $(id).addEventListener("input", updateTrenchCalc);
        $(id).addEventListener("change", updateTrenchCalc);
      }
    });
    updateTrenchCalc();

    // Quick-Ref Tables (powered by calc.QUICK_TABLES)
    function renderQuickTable(tableKey) {
      const box = $("ref-table-content");
      const tbl = calc.QUICK_TABLES && calc.QUICK_TABLES[tableKey];
      if (!tbl) {
        box.innerHTML = "";
        return;
      }
      let html = `<div class="calc-result-sub" style="padding:6px 8px;"><strong>${escapeHtml(tbl.title)}</strong> · ${escapeHtml(tbl.reference)}</div>`;
      html += '<table class="ref-table"><thead><tr>';
      tbl.columns.forEach((col) => {
        html += `<th>${escapeHtml(col)}</th>`;
      });
      html += "</tr></thead><tbody>";
      tbl.rows.forEach((row) => {
        html += "<tr>";
        row.forEach((cell) => {
          html += `<td>${escapeHtml(cell)}</td>`;
        });
        html += "</tr>";
      });
      html += "</tbody></table>";
      if (Array.isArray(tbl.notes) && tbl.notes.length) {
        html += tbl.notes.map((n) => `<div class="calc-result-sub" style="padding:6px 8px;">${escapeHtml(n)}</div>`).join("");
      }
      box.innerHTML = html;
    }
    renderQuickTable("dfu");

    $("ref-table-selector").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-table]");
      if (!btn) return;
      $("ref-table-selector").querySelectorAll(".calc-pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderQuickTable(btn.dataset.table);
    });

    // Ohio Cheat Sheet (with clickable targeted drill launcher)
    function renderOhioList(query) {
      const q = (query || "").trim().toLowerCase();
      const box = $("ref-ohio-list");
      box.innerHTML = "";
      const matches = calc.OHIO_AMENDMENT_CHEATSHEET.filter((item) => {
        if (!q) return true;
        return `${item.section} ${item.topic} ${item.baseIpc} ${item.ohioOpc} ${item.trap}`.toLowerCase().includes(q);
      });
      if (matches.length === 0) {
        box.innerHTML = '<div class="muted" style="padding:12px 0;">No matching Ohio OAC 4101:3 amendments found.</div>';
        return;
      }
      matches.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        const head = document.createElement("div");
        head.className = "ref-card-head";
        const strong = document.createElement("strong");
        strong.textContent = item.section;
        const drillBtn = document.createElement("button");
        drillBtn.type = "button";
        drillBtn.className = "btn-chip";
        drillBtn.textContent = `Drill ${item.drillCategory || "Ohio"}`;
        drillBtn.addEventListener("click", () => {
          const ohioPool = getTrackQuestions("ocilb-trade").filter((qu) => qu.ohioAmendment);
          const kws = Array.isArray(item.drillKeywords) ? item.drillKeywords.map((k) => k.toLowerCase()) : [];
          let pool = ohioPool.filter((qu) => {
            const hay = `${qu.question} ${qu.reference} ${qu.ohioNote || ""} ${qu.subtopic || ""}`.toLowerCase();
            return kws.some((k) => hay.includes(k));
          });
          if (pool.length === 0 && item.drillCategory) {
            pool = getTrackQuestions("ocilb-trade").filter((qu) => qu.category === item.drillCategory);
          }
          if (pool.length === 0) pool = ohioPool;
          setRefDrawerOpen(false);
          startSession({
            mode: "ohio-spotlight",
            track: "ocilb-trade",
            title: `Ohio Drill: ${item.topic}`,
            questions: shuffle(pool).slice(0, Math.min(15, pool.length)),
            timed: false,
            durationSec: 0,
            immediateFeedback: true
          });
        });
        head.append(strong, drillBtn);

        const topicP = document.createElement("p");
        topicP.innerHTML = `<strong>${escapeHtml(item.topic)}</strong>`;
        const baseP = document.createElement("p");
        baseP.innerHTML = `<b>Base IPC:</b> ${escapeHtml(item.baseIpc)}`;
        const ohioP = document.createElement("p");
        ohioP.innerHTML = `<b>Ohio 2024 OPC:</b> ${escapeHtml(item.ohioOpc)}`;
        const trapDiv = document.createElement("div");
        trapDiv.className = "trap-line";
        trapDiv.textContent = `Trap: ${item.trap}`;
        card.append(head, topicP, baseP, ohioP, trapDiv);
        box.appendChild(card);
      });
    }
    renderOhioList("");
    $("ref-ohio-search").addEventListener("input", (e) => renderOhioList(e.target.value));

    // Code Section Index (covering all 22 Trade + Business & Law categories)
    function renderIndexList(query) {
      const q = (query || "").trim().toLowerCase();
      const box = $("ref-index-list");
      box.innerHTML = "";
      const matches = calc.CODE_SECTION_INDEX.filter((item) => {
        if (!q) return true;
        return `${item.code} ${item.title} ${item.keywords} ${item.category}`.toLowerCase().includes(q);
      });
      if (matches.length === 0) {
        box.innerHTML = '<div class="muted" style="padding:12px 0;">No matching code sections found.</div>';
        return;
      }
      matches.forEach((item) => {
        const card = document.createElement("div");
        card.className = "ref-card";
        const head = document.createElement("div");
        head.className = "ref-card-head";
        const strong = document.createElement("strong");
        strong.textContent = item.code;
        const drillBtn = document.createElement("button");
        drillBtn.type = "button";
        drillBtn.className = "btn-chip";
        drillBtn.textContent = `Drill ${item.category}`;
        drillBtn.addEventListener("click", () => {
          const matchingTrack = item.track || (item.category === "Licensing (OCILB)" ? "business-law" : "ocilb-trade");
          const pool = shuffle(getTrackQuestions(matchingTrack).filter((qu) => qu.category === item.category));
          setRefDrawerOpen(false);
          startSession({
            mode: "topic-drill",
            track: matchingTrack,
            title: `Drill: ${item.category}`,
            questions: pool.slice(0, Math.min(20, pool.length)),
            timed: false,
            durationSec: 0,
            immediateFeedback: true
          });
        });
        head.appendChild(strong);
        head.appendChild(drillBtn);

        const p = document.createElement("p");
        p.textContent = item.title;
        card.appendChild(head);
        card.appendChild(p);
        box.appendChild(card);
      });
    }
    renderIndexList("");
    $("ref-index-search").addEventListener("input", (e) => renderIndexList(e.target.value));

    // Tab 5: Exam-Day Playbook, Tabbing Map & Formula Glossary
    function renderExamPlaybook() {
      const box = $("ref-playbook-content");
      if (!box) return;
      const pb = calc.EXAM_PLAYBOOK;
      const fg = calc.FORMULA_GLOSSARY;
      if (!pb || !fg) return;

      const sections = [];
      sections.push(
        `<div class="ref-card"><div class="ref-card-head"><strong>OCILB Licensing &amp; Exam Structure</strong><span class="muted">ORC 4740 · PSI CBT</span></div>` +
        pb.examStructure.map((e) => `<p><b>${escapeHtml(e.exam)}:</b> ${escapeHtml(e.questions)} · ${escapeHtml(e.time)} · Pass: ${escapeHtml(e.passing)} (${escapeHtml(e.format)})</p>`).join("") +
        pb.ocilbQualifications.map((q) => `<p><b>${escapeHtml(q.label)}:</b> ${escapeHtml(q.detail)}</p>`).join("") +
        `</div>`
      );
      sections.push(
        `<div class="ref-card"><div class="ref-card-head"><strong>PSI Open-Book Rules &amp; Exam-Day Checklist</strong></div>` +
        pb.psiOpenBookRules.map((r) => `<p>• ${escapeHtml(r)}</p>`).join("") +
        pb.examDayChecklist.map((c) => `<div class="trap-line">${escapeHtml(c)}</div>`).join("") +
        `</div>`
      );
      sections.push(
        `<div class="ref-card"><div class="ref-card-head"><strong>Recommended Codebook Tabbing Map</strong></div>` +
        pb.tabbingMap.map((t) => `<p><b>${escapeHtml(t.color)} — ${escapeHtml(t.book)}:</b> ${escapeHtml(t.sections)}</p>`).join("") +
        `</div>`
      );
      sections.push(
        `<div class="ref-card"><div class="ref-card-head"><strong>Essential Plumbing Math &amp; Estimating Formulas</strong></div>` +
        fg.mathConstants.map((m) => `<p><b>${escapeHtml(m.name)}:</b> <code>${escapeHtml(m.formula)}</code> — ${escapeHtml(m.note)}</p>`).join("") +
        `</div>`
      );
      sections.push(
        `<div class="ref-card"><div class="ref-card-head"><strong>Core Plumbing Code Glossary</strong></div>` +
        fg.codeGlossary.map((g) => `<p><b>${escapeHtml(g.term)} (${escapeHtml(g.code)}):</b> ${escapeHtml(g.definition)}</p>`).join("") +
        `</div>`
      );
      box.innerHTML = sections.join("");
    }
    renderExamPlaybook();
  }

  function applyImportedStateSuccess() {
    const nextSettings = window.AppStorage.getSettings();
    activeTrack = nextSettings.activeTrack || "ocilb-trade";
    applyTheme(nextSettings.theme);
    applyFontSize(nextSettings.fontSize);
    renderHub();
    const settingsModal = $("modal-settings");
    if (settingsModal && settingsModal.classList.contains("open")) {
      closeModalElement(settingsModal);
    }
    showToast("Backup restored successfully.");
  }

  function returnToHubFromWorkspace() {
    const wasActiveExam = Boolean(
      currentSession && !currentSession.submitted && $("screen-exam").classList.contains("active")
    );
    if (wasActiveExam) {
      flushQuestionElapsedTime();
      persistActiveSession(true);
      stopSessionTimer();
      setActiveSessionState(false);
    }
    showScreen("screen-hub");
    renderHub();
    if (wasActiveExam) {
      showToast("Session auto-saved. Resume anytime from the Study Hub.");
    }
  }

  // --- Wire UI Events ---
  function bindEvents() {
    // Topbar Navigation
    $("btn-home").addEventListener("click", returnToHubFromWorkspace);

    document.querySelectorAll(".track-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeTrack = tab.dataset.track;
        window.AppStorage.updateSettings({ activeTrack });
        renderHub();
      });
    });

    $("btn-theme-toggle").addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      window.AppStorage.updateSettings({ theme: next });
      applyTheme(next);
    });

    $("btn-toggle-grid").addEventListener("click", () => setGridOpen(!gridOpen));
    $("btn-close-grid").addEventListener("click", () => setGridOpen(false));
    $("btn-open-reference").addEventListener("click", () => setRefDrawerOpen(!refDrawerOpen));
    $("btn-close-reference").addEventListener("click", () => setRefDrawerOpen(false));

    $("btn-open-shortcuts").addEventListener("click", () => openModalElement($("modal-shortcuts")));
    $("btn-close-shortcuts").addEventListener("click", () => closeModalElement($("modal-shortcuts")));

    $("btn-open-settings").addEventListener("click", () => {
      const s = window.AppStorage.getSettings();
      $("setting-lock-ref").checked = s.lockReferenceInExam;
      $("setting-pace").checked = s.showPaceIndicator;
      $("setting-large-font").checked = s.fontSize === "large";
      openModalElement($("modal-settings"));
    });
    $("btn-close-settings").addEventListener("click", () => closeModalElement($("modal-settings")));

    // Settings checkboxes
    $("setting-lock-ref").addEventListener("change", (e) => {
      window.AppStorage.updateSettings({ lockReferenceInExam: e.target.checked });
      if (refDrawerOpen && isReferenceLockedNow()) setRefDrawerOpen(true);
    });
    $("setting-pace").addEventListener("change", (e) => {
      window.AppStorage.updateSettings({ showPaceIndicator: e.target.checked });
      updateTimerDisplay();
    });
    $("setting-large-font").addEventListener("change", (e) => {
      const fontSize = e.target.checked ? "large" : "normal";
      window.AppStorage.updateSettings({ fontSize });
      applyFontSize(fontSize);
    });

    // Export / Import / Reset
    $("btn-export-progress").addEventListener("click", async () => {
      const res = await window.AppStorage.exportBackup();
      if (res && res.ok) {
        if (!res.pending) showToast("Progress backup exported cleanly.");
      } else if (res && !res.canceled) {
        showToast(res.error || "Backup export failed.");
      }
    });

    $("btn-import-progress").addEventListener("click", async () => {
      if (window.electronAPI && typeof window.electronAPI.importProgress === "function") {
        const res = await window.AppStorage.importBackup();
        if (res && res.ok) {
          applyImportedStateSuccess();
        } else if (res && !res.canceled) {
          showToast(res.error || "Failed to import backup.");
        }
      } else if (window.androidBridge && typeof window.androidBridge.requestImportProgress === "function") {
        try {
          window.androidBridge.requestImportProgress();
        } catch {
          showToast("Failed to open Android file picker.");
        }
      } else if (window.iosBridge && typeof window.iosBridge.requestImportProgress === "function") {
        try {
          window.iosBridge.requestImportProgress();
        } catch {
          showToast("Failed to open iOS file picker.");
        }
      } else {
        $("import-file-input").click();
      }
    });

    $("import-file-input").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const res = await window.AppStorage.importBackup(parsed);
        if (res && res.ok) {
          applyImportedStateSuccess();
        } else {
          showToast((res && res.error) || "Invalid JSON backup file.");
        }
      } catch {
        showToast("Invalid JSON backup file.");
      } finally {
        e.target.value = "";
      }
    });

    // Android SAF & iOS Document Picker Export / Import Callbacks
    function handleNativeExportResult(ok, msg, canceled) {
      if (canceled) return;
      if (ok) {
        showToast(msg || "Progress backup exported cleanly.");
      } else {
        showToast(msg || "Backup export failed.");
      }
    }

    async function handleNativeImportPayload(jsonPayload) {
      if (!jsonPayload) return;
      try {
        const parsed = typeof jsonPayload === "string" ? JSON.parse(jsonPayload) : jsonPayload;
        const res = await window.AppStorage.importBackup(parsed);
        if (res && res.ok) {
          applyImportedStateSuccess();
        } else {
          showToast((res && res.error) || "Invalid JSON backup file.");
        }
      } catch {
        showToast("Invalid JSON backup file.");
      }
    }

    function handleNativeImportError(msg) {
      showToast(msg || "Failed to import backup.");
    }

    window.__onAndroidExportProgress = handleNativeExportResult;
    window.__onAndroidImportProgress = handleNativeImportPayload;
    window.__onAndroidImportError = handleNativeImportError;

    window.__onIOSExportProgress = handleNativeExportResult;
    window.__onIOSImportProgress = handleNativeImportPayload;
    window.__onIOSImportError = handleNativeImportError;

    const dismissIosInstallBtn = $("btn-dismiss-ios-install");
    if (dismissIosInstallBtn) {
      dismissIosInstallBtn.addEventListener("click", () => {
        try {
          if (window.localStorage) {
            window.localStorage.setItem(IOS_INSTALL_DISMISSED_KEY, "1");
          }
        } catch {
          // Ignore storage quota errors
        }
        updateIosInstallBanner();
      });
    }

    // Android Hardware Back Button Handler
    window.__appHandleBack = function () {
      const openModal = getTopOpenModal();
      if (openModal) {
        closeModalElement(openModal);
        return "handled";
      }
      if (refDrawerOpen) {
        setRefDrawerOpen(false);
        return "handled";
      }
      if (gridOpen) {
        setGridOpen(false);
        return "handled";
      }
      if ($("screen-exam").classList.contains("active")) {
        returnToHubFromWorkspace();
        return "handled";
      }
      if ($("screen-flashcards").classList.contains("active") || $("screen-results").classList.contains("active")) {
        showScreen("screen-hub");
        renderHub();
        return "handled";
      }
      return "exit";
    };

    // Flush active progress immediately when app backgrounds/pauses on mobile or desktop
    function flushOnPause() {
      if (currentSession && !currentSession.submitted && $("screen-exam").classList.contains("active")) {
        flushQuestionElapsedTime();
        persistActiveSession(true);
        return window.AppStorage.flushSave();
      }
      return window.AppStorage.flushSave();
    }
    window.__appFlushBeforeBackground = flushOnPause;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        hiddenAtMs = Date.now();
        flushOnPause();
      } else if (document.visibilityState === "visible" && hiddenAtMs !== null) {
        const awayMs = Date.now() - hiddenAtMs;
        hiddenAtMs = null;
        if (currentSession && !currentSession.submitted && $("screen-exam").classList.contains("active")) {
          questionActivatedAt = Date.now();
          if (currentSession.timed && awayMs >= 10000) {
            const saved = window.AppStorage.getActiveSession();
            if (saved && typeof saved.pausedRemainingSec === "number") {
              currentSession.deadlineMs = Date.now() + Math.max(0, saved.pausedRemainingSec) * 1000;
              updateTimerDisplay();
            }
          }
        }
      }
    });
    window.addEventListener("pagehide", flushOnPause);

    $("btn-reset-progress").addEventListener("click", () => {
      closeModalElement($("modal-settings"));
      openConfirmDialog({
        title: "Reset All Study Progress?",
        message: "This clears all exam history, question mastery stats, missed deck items, and bookmarks.",
        confirmLabel: "Reset All Data",
        danger: true,
        returnFocusEl: $("btn-open-settings"),
        onConfirm: () => {
          stopSessionTimer();
          window.AppStorage.resetAllData(true);
          currentSession = null;
          lastResultsSnapshot = null;
          selectedDrillDomains.clear();
          const resetSettings = window.AppStorage.getSettings();
          activeTrack = resetSettings.activeTrack || "ocilb-trade";
          applyFontSize(resetSettings.fontSize);
          setActiveSessionState(false);
          showScreen("screen-hub");
          renderHub();
          showToast("Study history and mastery reset.");
        }
      });
    });

    // Resume Banner
    $("btn-resume-session").addEventListener("click", resumeSavedSession);
    $("btn-discard-session").addEventListener("click", () => {
      window.AppStorage.clearActiveSession();
      setActiveSessionState(false);
      renderHub();
    });

    // Hub Launchers
    $("btn-start-sim").addEventListener("click", () => {
      if (activeTrack === "business-law") {
        const qs = selectBlueprintQuestions("business-law", BUSINESS_LAW_BLUEPRINT, 50);
        startSession({
          mode: "exam-sim",
          track: "business-law",
          title: "Ohio Business & Law Exam Sim",
          questions: qs,
          timed: true,
          durationSec: 2 * 60 * 60,
          immediateFeedback: false
        });
      } else {
        const bpChoice = document.querySelector('input[name="trade-blueprint"]:checked')?.value || "official";
        const bp = bpChoice === "extended" ? TRADE_EXTENDED_BLUEPRINT : TRADE_OFFICIAL_BLUEPRINT;
        const title = bpChoice === "extended" ? "Full PSI Ref Exam Sim (w/ IFGC & Math)" : "Official PSI / OCILB Trade Exam";
        const qs = selectBlueprintQuestions("ocilb-trade", bp, 100);
        startSession({
          mode: "exam-sim",
          track: "ocilb-trade",
          title,
          simBlueprint: bpChoice,
          questions: qs,
          timed: true,
          durationSec: 4 * 60 * 60,
          immediateFeedback: false
        });
      }
    });

    $("btn-start-drill").addEventListener("click", () => {
      const trackQs = getTrackQuestions(activeTrack);
      const pool = selectedDrillDomains.size > 0
        ? trackQs.filter((q) => selectedDrillDomains.has(q.category))
        : trackQs;
      const countVal = $("drill-count-select").value;
      const limit = countVal === "all" ? pool.length : Math.min(Number(countVal) || 25, pool.length);
      const immediate = $("drill-immediate-check").checked;
      startSession({
        mode: "topic-drill",
        track: activeTrack,
        title: selectedDrillDomains.size === 1 ? `Drill: ${[...selectedDrillDomains][0]}` : "Custom Domain Drill",
        questions: shuffle(pool).slice(0, limit),
        timed: false,
        durationSec: 0,
        immediateFeedback: immediate
      });
    });

    $("btn-start-weakest").addEventListener("click", () => {
      const state = window.AppStorage.getState();
      const trackQs = getTrackQuestions(activeTrack);
      const scored = shuffle(trackQs).sort((a, b) => {
        const sa = state.questionStats[String(a.id)];
        const sb = state.questionStats[String(b.id)];
        const pa = sa && sa.attempts > 0 ? sa.correct / sa.attempts : 0.45;
        const pb = sb && sb.attempts > 0 ? sb.correct / sb.attempts : 0.45;
        return pa - pb;
      });
      startSession({
        mode: "weakest-drill",
        track: activeTrack,
        title: "Weakest-Area Smart Drill",
        questions: scored.slice(0, Math.min(25, scored.length)),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-missed").addEventListener("click", () => {
      const missedIds = new Set(getTrackFilteredIds(window.AppStorage.getMissedQuestionIds(), activeTrack).map(String));
      const pool = getTrackQuestions(activeTrack).filter((q) => missedIds.has(String(q.id)));
      if (pool.length === 0) {
        showToast("Your missed remediation deck for this track is empty! Great work.");
        return;
      }
      startSession({
        mode: "missed-remediation",
        track: activeTrack,
        title: "Missed Questions Remediation",
        questions: shuffle(pool),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-bookmarked").addEventListener("click", () => {
      const bmIds = new Set(getTrackFilteredIds(window.AppStorage.getBookmarkedQuestionIds(), activeTrack).map(String));
      const pool = getTrackQuestions(activeTrack).filter((q) => bmIds.has(String(q.id)));
      if (pool.length === 0) {
        showToast("No bookmarked questions in this track yet. Press S or click Bookmark while studying.");
        return;
      }
      startSession({
        mode: "bookmark-drill",
        track: activeTrack,
        title: "Bookmarked Study Deck",
        questions: shuffle(pool),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-ohio").addEventListener("click", () => {
      const pool = getTrackQuestions("ocilb-trade").filter((q) => q.ohioAmendment);
      const val = $("ohio-count-select").value;
      const limit = val === "all" ? pool.length : Math.min(Number(val) || 30, pool.length);
      startSession({
        mode: "ohio-spotlight",
        track: "ocilb-trade",
        title: "Ohio OAC 4101:3 Amendment Spotlight",
        questions: shuffle(pool).slice(0, limit),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-iso").addEventListener("click", () => {
      const pool = getTrackQuestions("ocilb-trade").filter(
        (q) => Boolean(q.diagram) || q.category === "Isometric Analysis" || q.category === "Plumbing Math & Safety"
      );
      startSession({
        mode: "iso-trainer",
        track: "ocilb-trade",
        title: "Isometric & Sizing Math Trainer",
        questions: shuffle(pool).slice(0, Math.min(35, pool.length)),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-ifgc-osha").addEventListener("click", () => {
      const pool = getTrackQuestions("ocilb-trade").filter(
        (q) => q.category === "Fuel Gas (IFGC)" || q.category === "Plumbing Math & Safety"
      );
      startSession({
        mode: "ifgc-osha-drill",
        track: "ocilb-trade",
        title: "IFGC Fuel Gas & OSHA Safety Track",
        questions: shuffle(pool),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    });

    $("btn-start-flashcards").addEventListener("click", () => {
      startFlashcards($("flashcard-deck-select").value);
    });

    // Exam Workspace Buttons
    $("btn-prev").addEventListener("click", () => {
      if (currentSession && currentSession.currentIndex > 0) {
        goToQuestion(currentSession.currentIndex - 1);
      }
    });
    $("btn-next").addEventListener("click", nextQuestionOrSubmit);
    $("btn-submit").addEventListener("click", openSubmitModal);
    $("btn-flag").addEventListener("click", toggleFlag);
    if ($("btn-flag-mobile")) {
      $("btn-flag-mobile").addEventListener("click", toggleFlag);
    }
    $("btn-bookmark").addEventListener("click", toggleCurrentBookmark);
    if ($("btn-hint")) {
      $("btn-hint").addEventListener("click", toggleCodeHint);
    }

    $("grid-filter-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-grid-filter]");
      if (!btn) return;
      gridFilter = btn.dataset.gridFilter;
      $("grid-filter-pills").querySelectorAll(".grid-filter-pill").forEach((p) => {
        p.classList.toggle("active", p === btn);
      });
      updateGrid();
    });

    // Isometric Controls
    function getEffectiveIsoReveal() {
      if (!currentSession) return false;
      const isStrictExam = currentSession.mode === "exam-sim" && !currentSession.submitted;
      if (isStrictExam) return false;
      const isChecked = Boolean(currentSession.checked[currentSession.currentIndex]);
      return isoRevealOverride !== null ? isoRevealOverride : isChecked;
    }

    $("btn-iso-reveal").addEventListener("click", () => {
      isoRevealOverride = !getEffectiveIsoReveal();
      renderQuestionIsometric();
    });

    let isoZoomScale = 1;
    function applyIsoZoomScale(scale) {
      isoZoomScale = Math.min(2.5, Math.max(1, Math.round(scale * 2) / 2));
      const svg = $("iso-zoom-box").querySelector("svg");
      if (svg) {
        svg.style.width = isoZoomScale === 1 ? "" : `${isoZoomScale * 100}%`;
        svg.style.maxWidth = isoZoomScale === 1 ? "" : "none";
      }
      const resetBtn = $("btn-iso-zoom-reset");
      if (resetBtn) resetBtn.textContent = `${isoZoomScale}×`;
      if ($("btn-iso-zoom-out")) $("btn-iso-zoom-out").disabled = isoZoomScale <= 1;
      if ($("btn-iso-zoom-in")) $("btn-iso-zoom-in").disabled = isoZoomScale >= 2.5;
    }

    $("btn-iso-zoom").addEventListener("click", () => {
      if (!currentSession) return;
      const q = currentSession.questions[currentSession.currentIndex];
      if (!q || !q.diagram) return;
      const isStrictExam = currentSession.mode === "exam-sim" && !currentSession.submitted;
      const shouldReveal = getEffectiveIsoReveal();

      $("iso-zoom-title").textContent = q.diagram.title || q.category;
      $("iso-zoom-box").innerHTML = renderSvgMarkup(q.diagram, shouldReveal);
      applyIsoZoomScale(1);
      const zoomRevealBtn = $("btn-iso-zoom-reveal");
      zoomRevealBtn.classList.toggle("hidden", isStrictExam);
      zoomRevealBtn.setAttribute("aria-pressed", String(shouldReveal));
      zoomRevealBtn.textContent = shouldReveal ? "Hide Solution" : "Reveal Solution";
      openModalElement($("modal-iso-zoom"));
    });

    $("btn-iso-zoom-reveal").addEventListener("click", () => {
      if (!currentSession) return;
      const nextReveal = !getEffectiveIsoReveal();
      isoRevealOverride = nextReveal;
      const q = currentSession.questions[currentSession.currentIndex];
      $("iso-zoom-box").innerHTML = renderSvgMarkup(q.diagram, nextReveal);
      applyIsoZoomScale(isoZoomScale);
      $("btn-iso-zoom-reveal").setAttribute("aria-pressed", String(nextReveal));
      $("btn-iso-zoom-reveal").textContent = nextReveal ? "Hide Solution" : "Reveal Solution";
      renderQuestionIsometric();
    });

    if ($("btn-iso-zoom-in")) {
      $("btn-iso-zoom-in").addEventListener("click", () => applyIsoZoomScale(isoZoomScale + 0.5));
    }
    if ($("btn-iso-zoom-out")) {
      $("btn-iso-zoom-out").addEventListener("click", () => applyIsoZoomScale(isoZoomScale - 0.5));
    }
    if ($("btn-iso-zoom-reset")) {
      $("btn-iso-zoom-reset").addEventListener("click", () => applyIsoZoomScale(1));
    }

    $("btn-close-iso-zoom").addEventListener("click", () => closeModalElement($("modal-iso-zoom")));

    // Flashcards Events
    $("btn-fc-exit").addEventListener("click", () => {
      showScreen("screen-hub");
      renderHub();
    });
    $("flashcard-card").addEventListener("click", () => {
      flashcardFlipped = !flashcardFlipped;
      renderFlashcard();
    });
    $("btn-fc-prev").addEventListener("click", () => {
      if (flashcardIndex > 0) {
        flashcardIndex--;
        flashcardFlipped = false;
        renderFlashcard();
      }
    });
    $("btn-fc-next").addEventListener("click", () => {
      if (flashcardIndex < flashcardDeck.length - 1) {
        flashcardIndex++;
        flashcardFlipped = false;
        renderFlashcard();
      }
    });
    $("btn-fc-bookmark").addEventListener("click", () => {
      if (!flashcardDeck[flashcardIndex]) return;
      window.AppStorage.toggleBookmark(flashcardDeck[flashcardIndex].id);
      renderFlashcard();
    });
    document.querySelectorAll("[data-fc-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = flashcardDeck[flashcardIndex];
        if (!card) return;
        if (!flashcardFlipped) {
          showToast("Flip the card first (Space) before rating confidence.");
          return;
        }
        window.AppStorage.setFlashcardConfidence(card.id, btn.dataset.fcRate);
        if (flashcardIndex < flashcardDeck.length - 1) {
          flashcardIndex++;
          flashcardFlipped = false;
        }
        renderFlashcard();
      });
    });

    // Results Screen Events
    $("btn-results-hub").addEventListener("click", () => {
      showScreen("screen-hub");
      renderHub();
    });
    $("btn-retake-exam").addEventListener("click", () => {
      if (!lastResultsSnapshot) return;
      if (lastResultsSnapshot.mode === "exam-sim") {
        if (lastResultsSnapshot.track === "business-law") {
          const qs = selectBlueprintQuestions("business-law", BUSINESS_LAW_BLUEPRINT, 50);
          startSession({
            mode: "exam-sim",
            track: "business-law",
            title: lastResultsSnapshot.title,
            questions: qs,
            timed: true,
            durationSec: 2 * 60 * 60,
            immediateFeedback: false
          });
        } else {
          const bpChoice = lastResultsSnapshot.simBlueprint || "official";
          const bp = bpChoice === "extended" ? TRADE_EXTENDED_BLUEPRINT : TRADE_OFFICIAL_BLUEPRINT;
          const qs = selectBlueprintQuestions("ocilb-trade", bp, 100);
          startSession({
            mode: "exam-sim",
            track: "ocilb-trade",
            title: lastResultsSnapshot.title,
            simBlueprint: bpChoice,
            questions: qs,
            timed: true,
            durationSec: 4 * 60 * 60,
            immediateFeedback: false
          });
        }
      } else {
        const snapTrack = lastResultsSnapshot.track;
        let fresh;
        if (lastResultsSnapshot.mode === "missed-remediation") {
          const missedIds = new Set(getTrackFilteredIds(window.AppStorage.getMissedQuestionIds(), snapTrack).map(String));
          fresh = shuffle(getTrackQuestions(snapTrack).filter((q) => missedIds.has(String(q.id))));
          if (fresh.length === 0) {
            showToast("All missed questions in this track are now cleared!");
            return;
          }
        } else if (lastResultsSnapshot.mode === "bookmark-drill") {
          const bmIds = new Set(getTrackFilteredIds(window.AppStorage.getBookmarkedQuestionIds(), snapTrack).map(String));
          fresh = shuffle(getTrackQuestions(snapTrack).filter((q) => bmIds.has(String(q.id))));
          if (fresh.length === 0) {
            showToast("No bookmarked questions remain in this track.");
            return;
          }
        } else {
          fresh = shuffle(lastResultsSnapshot.questions.map((q) => questionById.get(String(q.id)) || q));
        }
        startSession({
          mode: lastResultsSnapshot.mode,
          track: snapTrack,
          title: lastResultsSnapshot.title,
          questions: fresh,
          timed: false,
          durationSec: 0,
          immediateFeedback: lastResultsSnapshot.immediateFeedback
        });
      }
    });
    function launchPriorityDrillFromDomains(doms) {
      if (!lastResultsSnapshot || !doms || doms.length === 0) return;
      const trackPool = getTrackQuestions(lastResultsSnapshot.track).filter((q) => doms.includes(q.category));
      const pool = shuffle(trackPool.length > 0 ? trackPool : allQuestions.filter((q) => doms.includes(q.category)));
      startSession({
        mode: "weakest-drill",
        track: lastResultsSnapshot.track,
        title: "Remediation: Weakest Domains",
        questions: pool.slice(0, Math.min(25, pool.length)),
        timed: false,
        durationSec: 0,
        immediateFeedback: true
      });
    }
    $("btn-drill-weakest-results").addEventListener("click", (e) => {
      launchPriorityDrillFromDomains(JSON.parse(e.currentTarget.dataset.domains || "[]"));
    });
    if ($("btn-start-prescription")) {
      $("btn-start-prescription").addEventListener("click", (e) => {
        launchPriorityDrillFromDomains(JSON.parse(e.currentTarget.dataset.domains || "[]"));
      });
    }
    if ($("results-trend-scope")) {
      $("results-trend-scope").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-trend-scope]");
        if (!btn || !lastResultsSnapshot) return;
        trendScope = btn.dataset.trendScope;
        $("results-trend-scope").querySelectorAll("[data-trend-scope]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderTrendChart(lastResultsSnapshot.track);
      });
    }

    $("review-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-review-filter]");
      if (!btn) return;
      reviewFilter = btn.dataset.reviewFilter;
      $("review-filters").querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderReviewList();
    });
    $("review-domain-filter").addEventListener("change", (e) => {
      reviewDomainFilter = e.target.value;
      renderReviewList();
    });
    $("review-search").addEventListener("input", (e) => {
      reviewSearchQuery = e.target.value;
      renderReviewList();
    });

    // Reference Tabs
    document.querySelectorAll(".ref-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.refTab;
        document.querySelectorAll(".ref-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".ref-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `ref-tab-${key}`);
        });
      });
    });

    document.querySelectorAll("#ref-tab-calculators .calc-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const key = pill.dataset.calc;
        document.querySelectorAll("#ref-tab-calculators .calc-pill").forEach((p) => p.classList.toggle("active", p === pill));
        document.querySelectorAll(".calc-pane").forEach((pane) => pane.classList.toggle("active", pane.id === `calc-pane-${key}`));
      });
    });

    // Confirm Modal Buttons
    $("modal-cancel").addEventListener("click", () => closeModalElement($("modal-overlay")));
    $("modal-confirm").addEventListener("click", () => {
      const cb = modalConfirmCallback;
      closeModalElement($("modal-overlay"));
      modalConfirmCallback = null;
      if (typeof cb === "function") cb();
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModalElement(overlay);
      });
    });

    // Question Bank Explorer Modal
    function populateExplorerFilters() {
      const trackVal = $("explorer-track").value;
      const pool = trackVal === "all" ? allQuestions : getTrackQuestions(trackVal);
      const domains = trackVal === "all"
        ? [...getTrackDomains("ocilb-trade"), ...getTrackDomains("business-law")]
        : getTrackDomains(trackVal);

      const domSelect = $("explorer-domain");
      const prevDom = domSelect.value;
      domSelect.innerHTML = '<option value="all">All Domains</option>';
      [...new Set(domains)].forEach((dom) => {
        const opt = document.createElement("option");
        opt.value = dom;
        opt.textContent = dom;
        domSelect.appendChild(opt);
      });
      domSelect.value = [...domSelect.options].some((o) => o.value === prevDom) ? prevDom : "all";

      const diffSelect = $("explorer-difficulty");
      const prevDiff = diffSelect.value;
      const diffs = [...new Set(pool.map((q) => q.difficulty || "core"))].sort();
      diffSelect.innerHTML = '<option value="all">All Difficulties</option>';
      diffs.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d.charAt(0).toUpperCase() + d.slice(1);
        diffSelect.appendChild(opt);
      });
      diffSelect.value = [...diffSelect.options].some((o) => o.value === prevDiff) ? prevDiff : "all";
    }

    function getExplorerMatches() {
      const trackVal = $("explorer-track").value;
      const domVal = $("explorer-domain").value;
      const diffVal = $("explorer-difficulty").value;
      const ohioOnly = $("explorer-ohio-only").checked;
      const diagOnly = $("explorer-diagram-only").checked;
      const qStr = $("explorer-search").value.trim().toLowerCase();

      return allQuestions.filter((q) => {
        if (trackVal !== "all" && (q.track || "ocilb-trade") !== trackVal) return false;
        if (domVal !== "all" && q.category !== domVal) return false;
        if (diffVal !== "all" && (q.difficulty || "core") !== diffVal) return false;
        if (ohioOnly && !q.ohioAmendment) return false;
        if (diagOnly && !q.diagram) return false;
        if (qStr) {
          const hay = `${q.id} ${q.question} ${q.subtopic || ""} ${q.reference || ""} ${q.category} ${q.ohioNote || ""}`.toLowerCase();
          if (!hay.includes(qStr)) return false;
        }
        return true;
      });
    }

    function renderExplorerList() {
      const matches = getExplorerMatches();
      $("explorer-count-label").textContent = `${matches.length} matching question${matches.length === 1 ? "" : "s"}`;
      $("btn-explorer-drill").disabled = matches.length === 0;
      const list = $("explorer-list");
      list.innerHTML = "";

      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.className = "muted";
        empty.style.padding = "1.5rem 0";
        empty.style.textAlign = "center";
        empty.textContent = "No questions match the current explorer filters.";
        list.appendChild(empty);
        return;
      }

      matches.slice(0, 80).forEach((q) => {
        const card = document.createElement("div");
        card.className = "explorer-item";

        const head = document.createElement("div");
        head.className = "explorer-item-head";
        const idTag = document.createElement("span");
        idTag.className = "review-q-num";
        idTag.textContent = `Q${q.id}`;
        const catTag = document.createElement("span");
        catTag.className = "category-tag";
        catTag.textContent = q.category;
        const diffTag = document.createElement("span");
        diffTag.className = "mode-pill";
        diffTag.textContent = q.difficulty || "core";
        head.append(idTag, catTag, diffTag);

        if (q.ohioAmendment) {
          const oh = document.createElement("span");
          oh.className = "ohio-badge";
          oh.textContent = "OHIO";
          head.appendChild(oh);
        }
        if (q.diagram) {
          const dg = document.createElement("span");
          dg.className = "mode-pill";
          dg.textContent = "SVG";
          head.appendChild(dg);
        }

        const stem = document.createElement("div");
        stem.className = "explorer-item-stem";
        stem.textContent = q.question;

        const foot = document.createElement("div");
        foot.className = "explorer-item-foot";
        const ref = document.createElement("span");
        ref.className = "ref-tag";
        ref.textContent = q.reference || q.codeEdition;
        const drillOne = document.createElement("button");
        drillOne.type = "button";
        drillOne.className = "btn-chip";
        drillOne.textContent = "Practice";
        drillOne.addEventListener("click", () => {
          closeModalElement($("modal-explorer"));
          startSession({
            mode: "topic-drill",
            track: q.track || "ocilb-trade",
            title: `Practice Q${q.id}`,
            questions: [q],
            timed: false,
            durationSec: 0,
            immediateFeedback: true
          });
        });
        foot.append(ref, drillOne);
        card.append(head, stem, foot);
        list.appendChild(card);
      });

      if (matches.length > 80) {
        const more = document.createElement("div");
        more.className = "muted";
        more.style.textAlign = "center";
        more.style.padding = "6px 0";
        more.textContent = `Showing first 80 of ${matches.length} matches — narrow search or click "Drill Matching" to practice all.`;
        list.appendChild(more);
      }
    }

    if ($("btn-open-explorer")) {
      $("btn-open-explorer").addEventListener("click", () => {
        $("explorer-track").value = activeTrack;
        populateExplorerFilters();
        renderExplorerList();
        openModalElement($("modal-explorer"));
      });
      $("btn-close-explorer").addEventListener("click", () => closeModalElement($("modal-explorer")));
      $("explorer-track").addEventListener("change", () => {
        populateExplorerFilters();
        renderExplorerList();
      });
      ["explorer-domain", "explorer-difficulty", "explorer-ohio-only", "explorer-diagram-only"].forEach((id) => {
        $(id).addEventListener("change", renderExplorerList);
      });
      $("explorer-search").addEventListener("input", renderExplorerList);
      $("btn-explorer-drill").addEventListener("click", () => {
        const matches = getExplorerMatches();
        if (matches.length === 0) return;
        const trackChoice = $("explorer-track").value === "business-law" ? "business-law" : activeTrack;
        closeModalElement($("modal-explorer"));
        startSession({
          mode: "topic-drill",
          track: trackChoice,
          title: `Explorer Drill (${matches.length} Qs)`,
          questions: shuffle(matches),
          timed: false,
          durationSec: 0,
          immediateFeedback: true
        });
      });
    }

    $("btn-dismiss-warning").addEventListener("click", dismissToast);

    // --- Global Accessible Keyboard Shortcuts ---
    document.addEventListener("keydown", (e) => {
      const openModal = getTopOpenModal();
      if (openModal) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeModalElement(openModal);
          return;
        }
        if (e.key === "Tab") {
          const focusables = getVisibleModalFocusables(openModal);
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return; // Block all background shortcuts while modal is open!
      }

      if (e.key === "Escape") {
        if (refDrawerOpen) {
          setRefDrawerOpen(false);
          return;
        }
        if (gridOpen) {
          setGridOpen(false);
          return;
        }
      }

      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "?") {
        e.preventDefault();
        openModalElement($("modal-shortcuts"));
        return;
      }
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setRefDrawerOpen(!refDrawerOpen);
        return;
      }
      if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        $("btn-theme-toggle").click();
        return;
      }

      // Block background Flashcard/Exam shortcuts while Reference Drawer is open
      if (refDrawerOpen) return;

      // Flashcards shortcuts
      if ($("screen-flashcards").classList.contains("active")) {
        const onOtherControl = e.target && e.target.closest("button, a, input, select, textarea") && e.target !== $("flashcard-card");
        if ((e.key === " " || e.key === "Enter") && !onOtherControl) {
          e.preventDefault();
          flashcardFlipped = !flashcardFlipped;
          renderFlashcard();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          $("btn-fc-next").click();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          $("btn-fc-prev").click();
        } else if (e.key === "1") {
          if (flashcardFlipped) document.querySelector('[data-fc-rate="again"]').click();
          else showToast("Flip the card first (Space) before rating.");
        } else if (e.key === "2") {
          if (flashcardFlipped) document.querySelector('[data-fc-rate="hard"]').click();
          else showToast("Flip the card first (Space) before rating.");
        } else if (e.key === "3") {
          if (flashcardFlipped) document.querySelector('[data-fc-rate="got-it"]').click();
          else showToast("Flip the card first (Space) before rating.");
        } else if (e.key === "s" || e.key === "S") {
          $("btn-fc-bookmark").click();
        }
        return;
      }

      // Exam workspace shortcuts
      if ($("screen-exam").classList.contains("active") && currentSession && !currentSession.submitted) {
        const digitCodeMap = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };
        const shiftKeyMap = { "!": 0, "@": 1, "#": 2, "$": 3 };
        if (e.shiftKey && (Object.prototype.hasOwnProperty.call(digitCodeMap, e.code) || Object.prototype.hasOwnProperty.call(shiftKeyMap, e.key))) {
          e.preventDefault();
          const optIdx = Object.prototype.hasOwnProperty.call(digitCodeMap, e.code) ? digitCodeMap[e.code] : shiftKeyMap[e.key];
          toggleOptionStrike(optIdx);
          return;
        }

        const selectMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, A: 0, b: 1, B: 1, c: 2, C: 2, d: 3, D: 3 };
        if (!e.shiftKey && Object.prototype.hasOwnProperty.call(selectMap, e.key)) {
          e.preventDefault();
          selectOption(selectMap[e.key]);
          return;
        }

        if (e.key === "s" || e.key === "S") {
          toggleCurrentBookmark();
        } else if (e.key === "h" || e.key === "H") {
          toggleCodeHint();
        } else if (e.key === "f" || e.key === "F") {
          toggleFlag();
        } else if (e.key === "g" || e.key === "G") {
          setGridOpen(!gridOpen);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          if (currentSession.currentIndex < currentSession.questions.length - 1) {
            goToQuestion(currentSession.currentIndex + 1);
          }
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          if (currentSession.currentIndex > 0) {
            goToQuestion(currentSession.currentIndex - 1);
          }
        }
      }
    });
  }

  function promptServiceWorkerUpdate(worker) {
    if (!worker) return;
    waitingServiceWorker = worker;
    const isActiveTimed = Boolean(
      currentSession && !currentSession.submitted && currentSession.timed && $("screen-exam").classList.contains("active")
    );
    if (!isActiveTimed) {
      waitingServiceWorker.postMessage({ type: "SKIP_WAITING" });
      return;
    }
    showToast("New offline version ready — finish or pause your exam, then reload to update.", 8000);
  }

  function registerServiceWorkerIfSupported() {
    if (
      typeof navigator === "undefined" ||
      !("serviceWorker" in navigator) ||
      !navigator.serviceWorker ||
      typeof navigator.serviceWorker.register !== "function"
    ) {
      return;
    }
    const { protocol, hostname } = window.location;
    const isAllowedOrigin =
      hostname !== "appassets.androidplatform.net" &&
      protocol !== "file:" &&
      protocol !== "ohio-app:" &&
      (protocol === "https:" || hostname === "localhost" || hostname === "127.0.0.1");
    if (!isAllowedOrigin) return;

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing || !waitingServiceWorker) return;
      refreshing = true;
      window.location.reload();
    });

    const register = () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).then((reg) => {
        if (reg.waiting && navigator.serviceWorker.controller) {
          promptServiceWorkerUpdate(reg.waiting);
        }
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              promptServiceWorkerUpdate(newWorker);
            }
          });
        });
      }).catch(() => {
        // Non-fatal if Service Worker registration fails
      });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
    }
  }

  // --- Bootstrap ---
  async function initApp() {
    allQuestions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    questionById = new Map(allQuestions.map((q) => [String(q.id), q]));

    await window.AppStorage.init();
    const settings = window.AppStorage.getSettings();
    activeTrack = settings.activeTrack || "ocilb-trade";
    applyTheme(settings.theme);
    applyFontSize(settings.fontSize);

    let appVersion = null;
    if (window.electronAPI && typeof window.electronAPI.getAppInfo === "function") {
      try {
        const info = await window.electronAPI.getAppInfo();
        if (info && info.version) appVersion = info.version;
      } catch {
        // Keep fallback badge
      }
    } else if (window.androidBridge && typeof window.androidBridge.getAppVersion === "function") {
      try {
        const ver = window.androidBridge.getAppVersion();
        if (ver) appVersion = ver;
      } catch {
        // Keep fallback badge
      }
    } else if (window.iosBridge && typeof window.iosBridge.getAppVersion === "function") {
      try {
        const ver = await Promise.resolve(window.iosBridge.getAppVersion());
        if (ver) appVersion = ver;
      } catch {
        // Keep fallback badge
      }
    }

    if (appVersion) {
      const formattedVer = String(appVersion).startsWith("v") ? String(appVersion) : `v${appVersion}`;
      $("app-version-badge").textContent = formattedVer;
      if ($("settings-version-note")) {
        $("settings-version-note").textContent = `Ohio Contractor Plumbing Exam Simulator · ${formattedVer} (Offline)`;
      }
    }

    initCalculatorsAndReference();
    bindEvents();
    syncTopbarHeightVar();
    if (typeof ResizeObserver === "function" && $("app-topbar")) {
      new ResizeObserver(syncTopbarHeightVar).observe($("app-topbar"));
    } else {
      window.addEventListener("resize", syncTopbarHeightVar);
    }
    renderHub();
    registerServiceWorkerIfSupported();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
