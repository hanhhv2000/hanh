const { contextBridge, ipcRenderer } = require('electron');
const fs = require("fs");
const path = require("path");

contextBridge.exposeInMainWorld('electron', {
  // rendererReady: () => ipcRenderer.send('renderer-ready'),
  // onUpdateStatus: (cb) => ipcRenderer.on('update-status', (_, status) => cb(status)),

  // onUpdateProgress: (cb) =>
  //   ipcRenderer.on('update-progress', (_, percent) => cb(percent)),

  // downloadUpdate: () =>
  //   ipcRenderer.send('download-update'),

  // restartApp: () =>
  //   ipcRenderer.send('restart-app'),
  isElectron: true,
  platform: process.platform


});
contextBridge.exposeInMainWorld("electronConfig", {
  getConfig: () => {
    try {
      const configPath = path.join(process.resourcesPath, "assets", "data", "app-config.json");
      const raw = fs.readFileSync(configPath);
      return JSON.parse(raw);
    } catch (e) {
      return {};
    }
  }
});




