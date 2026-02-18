const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const log = require("electron-log");
const { autoUpdater } = require("electron-updater");

let win;
let updateState = null;

autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = "info";
autoUpdater.autoDownload = false;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, "vnptlogo.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    },
  });
  win.maximize();
  // win.webContents.openDevTools();
  const indexPath = app.isPackaged
    ? path.join(process.resourcesPath, "app.asar", "dist-ng", "browser", "index.html")
    : path.join(__dirname, "../dist-ng/browser/index.html");
  win.loadFile(indexPath);
}

app.whenReady().then(() => {
  createWindow();
});

ipcMain.on('renderer-ready', () => {
  log.info("Renderer ready : check update");
  if (updateState) {
    win.webContents.send('update-status', updateState);
  }
  setTimeout(() => {
    autoUpdater.checkForUpdates();
  }, 1000);
 });

autoUpdater.on("update-available", () => {
  log.info("Update available");
  updateState = 'available';
  if (!win) {
    log.error("win is null");
  } else {
    // log.info(" win exists, sending IPC");
    win.webContents.send('update-status', 'available');
  }
  // win.webContents.send('update-status', 'available');

});

autoUpdater.on("download-progress", (progress) => {
  win.webContents.send('update-status', 'downloading');
  win.webContents.send('update-progress', Math.round(progress.percent));
});

autoUpdater.on("update-downloaded", () => {
  log.info("Update downloaded");
  updateState = "ready";
  win.webContents.send("update-status", "ready");

});
ipcMain.on('download-update', () => {
  autoUpdater.downloadUpdate();
});

ipcMain.on('restart-app', () => {
  autoUpdater.quitAndInstall();
});


