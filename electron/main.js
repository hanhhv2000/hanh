const { app, BrowserWindow, ipcMain,dialog  } = require("electron");
const path = require("path");
const log = require("electron-log");
const { autoUpdater } = require("electron-updater");
// const { DeclareVarStmt } = require("@angular/compiler");

let win;
// let updateState = null;


autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = "info";
autoUpdater.autoDownload = false;
let dev_ = !app.isPackaged;
// log.info("R", dev_);

app.commandLine.appendSwitch("enable-webgl");
app.commandLine.appendSwitch("ignore-gpu-blacklist");
app.commandLine.appendSwitch("max-active-webgl-contexts", "64");
app.commandLine.appendSwitch("disable-renderer-backgrounding");
app.commandLine.appendSwitch("disable-backgrounding-occluded-windows");
app.commandLine.appendSwitch("disable-features", "SpellingService");
app.commandLine.appendSwitch("disable-http-cache");
app.commandLine.appendSwitch("disable-background-timer-throttling");
app.commandLine.appendSwitch("js-flags", "--max-old-space-size=512");



function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, "vnptlogo.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      allowRunningInsecureContent: dev_,
      webSecurity: !dev_,
      sandbox: true,
      hardwareAcceleration: true,
      backgroundThrottling: false
    },
  });
  win.maximize();
  if (!app.isPackaged) {
    win.webContents.openDevTools();
  }
  const indexPath = app.isPackaged
    ? path.join(process.resourcesPath, "app.asar", "dist-ng", "browser", "index.html")
    : path.join(__dirname, "../dist-ng/browser/index.html");
  win.loadFile(indexPath);
}

app.whenReady().then(() => {
  createWindow();

   if (app.isPackaged) {
     autoUpdater.checkForUpdates();
  }
});

autoUpdater.on("checking-for-update", () => {
  log.info("Checking for update...");
});
// ipcMain.on('renderer-ready', () => {
//   log.info("Renderer ready : check update");
//   if (updateState) {
//     win.webContents.send('update-status', updateState);
//   }
//   if (app.isPackaged) {
//     autoUpdater.checkForUpdates();
//   }
// });
autoUpdater.on("update-available", async (info) => {
  const currentVersion = app.getVersion();
  const newVersion = info.version;
  log.info("version : ",newVersion,currentVersion);
  const result = await dialog.showMessageBox(win, {
    type: "info",
    title: "Cập nhật",
    message: "Có phiên bản mới. Bạn muốn tải về không?",
    buttons: ["Tải ngay", "Để sau"],
    defaultId: 0,
    cancelId: 1
  });
  if (result.response === 0) {
    autoUpdater.downloadUpdate();
  }
});
autoUpdater.on("update-not-available", () => {
  log.info("No update available");
});

autoUpdater.on("error", (err) => {
  log.error("Update error:", err);
});
autoUpdater.on("download-progress", (progress) => {
  win.setProgressBar(progress.percent / 100);
});

autoUpdater.on("update-downloaded", async () => {
  const result = await dialog.showMessageBox(win, {
    type: "question",
    title: "Cập nhật sẵn sàng",
    message: "Update đã tải xong. Khởi động lại để cài đặt?",
    buttons: ["Khởi động", "Để sau"],
    defaultId: 0
  });
  if (result.response === 0) {
    autoUpdater.quitAndInstall();
  }
});




// autoUpdater.on("update-available", () => {
//   updateState = 'available';
//   if (!win) {
//     log.error("win is null");
//   } else {
//     win.webContents.send('update-status', 'available');
//   }

// });

// autoUpdater.on("download-progress", (progress) => {
//   win.webContents.send('update-status', 'downloading');
//   win.webContents.send('update-progress', Math.round(progress.percent));
// });

// autoUpdater.on("update-downloaded", () => {
//   log.info("Update downloaded");
//   updateState = "ready";
//   win.webContents.send("update-status", "ready");

// });
// ipcMain.on('download-update', () => {
//   autoUpdater.downloadUpdate();
// });

// ipcMain.on('restart-app', () => {
//   autoUpdater.quitAndInstall();
// });


