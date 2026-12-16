const { app, BrowserWindow, shell, Menu, dialog, ipcMain, screen } = require("electron");
const path = require("path");
const fs = require("fs");

let mainWindow = null;
let hasActiveTimedExam = false;
let forceCloseConfirmed = false;

const THEME_BG = {
  dark: "#0f1117",
  light: "#f0f2f5"
};

function getUserDataFile(filename) {
  return path.join(app.getPath("userData"), filename);
}

function readJsonSafe(filePath, fallback = null) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpPath, filePath);
}

function loadWindowState() {
  const defaults = {
    width: 1340,
    height: 880,
    x: undefined,
    y: undefined,
    isMaximized: false,
    theme: "dark"
  };
  const saved = readJsonSafe(getUserDataFile("window-state.json"), {});
  const state = { ...defaults, ...(saved && typeof saved === "object" ? saved : {}) };

  // Validate saved coordinates against current display layout
  if (typeof state.x === "number" && typeof state.y === "number") {
    const displays = screen.getAllDisplays();
    const visible = displays.some((d) => {
      const b = d.workArea;
      return (
        state.x + 80 >= b.x &&
        state.x < b.x + b.width - 80 &&
        state.y + 40 >= b.y &&
        state.y < b.y + b.height - 40
      );
    });
    if (!visible) {
      state.x = undefined;
      state.y = undefined;
    }
  }

  state.width = Math.max(960, Number(state.width) || defaults.width);
  state.height = Math.max(640, Number(state.height) || defaults.height);
  state.theme = state.theme === "light" ? "light" : "dark";
  return state;
}

function saveWindowState(win, themeOverride) {
  if (!win || win.isDestroyed()) return;
  const current = readJsonSafe(getUserDataFile("window-state.json"), {});
  const isMaximized = win.isMaximized();
  const bounds = isMaximized ? current : win.getBounds();
  const next = {
    width: Math.max(960, bounds.width || current.width || 1340),
    height: Math.max(640, bounds.height || current.height || 880),
    x: typeof bounds.x === "number" ? bounds.x : current.x,
    y: typeof bounds.y === "number" ? bounds.y : current.y,
    isMaximized,
    theme: themeOverride || current.theme || "dark"
  };
  try {
    writeJsonAtomic(getUserDataFile("window-state.json"), next);
  } catch {
    // Non-fatal if userData is temporarily unavailable
  }
}

function getAppIconPath() {
  const iconFile = process.platform === "win32" ? "icon.ico" : "icon.png";
  const candidate = path.join(__dirname, "build", iconFile);
  if (fs.existsSync(candidate)) return candidate;
  return path.join(__dirname, "build", "icon.png");
}

function registerIpcHandlers() {
  ipcMain.handle("app:getInfo", () => ({
    version: app.getVersion(),
    name: app.getName(),
    platform: process.platform
  }));

  ipcMain.handle("progress:load", () => {
    const primary = getUserDataFile("progress.json");
    const backup = getUserDataFile("progress.backup.json");
    let data = readJsonSafe(primary, null);
    if (!data) {
      data = readJsonSafe(backup, null);
    }
    return { ok: true, data };
  });

  ipcMain.handle("progress:save", (_event, payload) => {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return { ok: false, error: "Invalid progress payload." };
    }
    try {
      const primary = getUserDataFile("progress.json");
      const backup = getUserDataFile("progress.backup.json");
      if (fs.existsSync(primary)) {
        try {
          const stat = fs.statSync(primary);
          const existing = stat.size > 0 ? readJsonSafe(primary, null) : null;
          if (existing && typeof existing === "object" && !Array.isArray(existing)) {
            fs.copyFileSync(primary, backup);
          }
        } catch {
          // Non-fatal backup failure
        }
      }
      writeJsonAtomic(primary, payload);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : "Failed to save progress." };
    }
  });

  ipcMain.handle("progress:export", async (_event, payload) => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return { ok: false, canceled: true };
    }
    const stamp = new Date().toISOString().slice(0, 10);
    const result = await dialog.showSaveDialog(mainWindow, {
      title: "Export Study Progress & Exam History",
      defaultPath: path.join(app.getPath("documents"), `ohio-plumbing-prep-backup-${stamp}.json`),
      filters: [{ name: "JSON Backup", extensions: ["json"] }]
    });
    if (result.canceled || !result.filePath) {
      return { ok: false, canceled: true };
    }
    try {
      fs.writeFileSync(result.filePath, JSON.stringify(payload, null, 2), "utf8");
      return { ok: true, filePath: result.filePath };
    } catch (err) {
      return { ok: false, canceled: false, error: err.message };
    }
  });

  ipcMain.handle("progress:import", async () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return { ok: false, canceled: true };
    }
    const result = await dialog.showOpenDialog(mainWindow, {
      title: "Import Study Progress Backup",
      properties: ["openFile"],
      filters: [{ name: "JSON Backup", extensions: ["json"] }]
    });
    if (result.canceled || !result.filePaths || result.filePaths.length === 0) {
      return { ok: false, canceled: true };
    }
    try {
      const raw = fs.readFileSync(result.filePaths[0], "utf8");
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "Selected file is not a valid study progress backup." };
      }
      if (!parsed.questionStats && !parsed.history && !parsed.settings && !parsed.activeSession && !parsed.flashcardProgress) {
        return { ok: false, error: "Backup file is missing expected progress fields." };
      }
      return { ok: true, data: parsed, filePath: result.filePaths[0] };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : "Failed to parse backup file." };
    }
  });

  ipcMain.handle("theme:set", (_event, theme) => {
    const valid = theme === "light" ? "light" : "dark";
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.setBackgroundColor(THEME_BG[valid]);
      saveWindowState(mainWindow, valid);
    }
    return { ok: true, theme: valid };
  });

  ipcMain.handle("session:setActive", (_event, active) => {
    hasActiveTimedExam = Boolean(active);
    return { ok: true, active: hasActiveTimedExam };
  });
}

async function flushRendererBeforeNav() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  try {
    await mainWindow.webContents.executeJavaScript(
      "Promise.resolve(typeof window.__appFlushBeforeBackground === 'function' ? window.__appFlushBeforeBackground() : null)",
      true
    );
  } catch {
    // Non-fatal if renderer is already unloading
  }
}

async function confirmReloadIfNeeded() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (!hasActiveTimedExam) {
    await flushRendererBeforeNav();
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.reload();
    return;
  }
  const { response } = await dialog.showMessageBox(mainWindow, {
    type: "warning",
    buttons: ["Cancel", "Reload Window"],
    defaultId: 0,
    cancelId: 0,
    title: "Session in Progress",
    message: "Reload the simulator window?",
    detail: "Your progress is auto-saved, and you can resume from the Study Hub after reloading."
  });
  if (response === 1) {
    await flushRendererBeforeNav();
    hasActiveTimedExam = false;
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.reload();
  }
}

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  function createWindow() {
    const winState = loadWindowState();
    const iconPath = getAppIconPath();

    mainWindow = new BrowserWindow({
      width: winState.width,
      height: winState.height,
      x: winState.x,
      y: winState.y,
      minWidth: 960,
      minHeight: 640,
      center: winState.x === undefined,
      title: "Ohio Contractor Plumbing Exam Simulator",
      icon: iconPath,
      backgroundColor: THEME_BG[winState.theme],
      show: false,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        spellcheck: false
      }
    });

    if (winState.isMaximized) {
      mainWindow.maximize();
    }

    const menuTemplate = [
      {
        label: "File",
        submenu: [
          {
            label: "Reload Window",
            accelerator: "CmdOrCtrl+R",
            click: () => {
              confirmReloadIfNeeded();
            }
          },
          { type: "separator" },
          {
            label: "Exit",
            accelerator: "Alt+F4",
            click: () => {
              app.quit();
            }
          }
        ]
      },
      {
        label: "View",
        submenu: [
          { role: "resetZoom" },
          { role: "zoomIn" },
          { role: "zoomOut" },
          { type: "separator" },
          { role: "togglefullscreen" }
        ]
      },
      {
        label: "Help",
        submenu: [
          {
            label: "About Ohio Contractor Plumbing Exam Simulator",
            click: () => {
              dialog.showMessageBox(mainWindow, {
                type: "info",
                title: "About",
                message: "Ohio Contractor Plumbing Exam Simulator",
                detail:
                  `Version ${app.getVersion()}\n\n` +
                  "Comprehensive prep simulator for the PSI / OCILB Ohio Plumbing Contractor & Business & Law examinations.\n" +
                  "Aligned with the 2024 Ohio Plumbing Code (OAC 4101:3 / 2021 IPC), 2021 IFGC, OSHA 29 CFR 1926, and ORC 4740 / 1311.",
                buttons: ["OK"],
                icon: path.join(__dirname, "build", "icon.png")
              });
            }
          }
        ]
      }
    ];

    const menu = Menu.buildFromTemplate(menuTemplate);
    Menu.setApplicationMenu(menu);

    mainWindow.loadFile(path.join(__dirname, "src", "index.html"));

    mainWindow.once("ready-to-show", () => {
      mainWindow.show();
    });

    mainWindow.on("resize", () => saveWindowState(mainWindow));
    mainWindow.on("move", () => saveWindowState(mainWindow));

    mainWindow.on("close", (event) => {
      saveWindowState(mainWindow);
      if (hasActiveTimedExam && !forceCloseConfirmed) {
        event.preventDefault();
        dialog
          .showMessageBox(mainWindow, {
            type: "question",
            buttons: ["Keep Studying", "Save & Exit"],
            defaultId: 0,
            cancelId: 0,
            title: "Exam Session in Progress",
            message: "Exit Ohio Contractor Plumbing Exam Simulator?",
            detail:
              "Your active exam answers, flags, and remaining time are saved locally and can be resumed on next launch."
          })
          .then(async ({ response }) => {
            if (response === 1 && mainWindow && !mainWindow.isDestroyed()) {
              await flushRendererBeforeNav();
              forceCloseConfirmed = true;
              if (mainWindow && !mainWindow.isDestroyed()) {
                mainWindow.close();
              }
            }
          });
      }
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith("http://") || url.startsWith("https://")) {
        shell.openExternal(url);
        return { action: "deny" };
      }
      return { action: "deny" };
    });

    mainWindow.webContents.on("will-navigate", (event, url) => {
      if (url.startsWith("http://") || url.startsWith("https://")) {
        event.preventDefault();
        shell.openExternal(url);
      }
    });

    mainWindow.on("closed", () => {
      mainWindow = null;
      forceCloseConfirmed = false;
    });
  }

  app.whenReady().then(() => {
    registerIpcHandlers();
    createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });
}
