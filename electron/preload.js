const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  rendererReady: () => ipcRenderer.send('renderer-ready'),
  onUpdateStatus: (cb) =>
    ipcRenderer.on('update-status', (_, status) => cb(status)),

  onUpdateProgress: (cb) =>
    ipcRenderer.on('update-progress', (_, percent) => cb(percent)),

  downloadUpdate: () =>
    ipcRenderer.send('download-update'),

  restartApp: () =>
    ipcRenderer.send('restart-app'),
});


