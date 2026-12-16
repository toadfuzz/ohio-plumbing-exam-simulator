const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  platform: process.platform,
  getAppInfo: () => ipcRenderer.invoke("app:getInfo"),
  loadProgress: () => ipcRenderer.invoke("progress:load"),
  saveProgress: (payload) => ipcRenderer.invoke("progress:save", payload),
  exportProgress: (payload) => ipcRenderer.invoke("progress:export", payload),
  importProgress: () => ipcRenderer.invoke("progress:import"),
  setThemePreference: (theme) => ipcRenderer.invoke("theme:set", theme),
  setActiveSession: (active) => ipcRenderer.invoke("session:setActive", Boolean(active))
});
