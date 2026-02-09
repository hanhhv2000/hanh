const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, "vnptlogo.ico"),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  const indexPath = path.join(
    app.getAppPath(),
    "dist-ng/browser/index.html"
  );

  win.loadFile(indexPath);
}
// Load Angular build
//   win.loadFile(path.join(__dirname, "../dist-ng/browser/index.html"));
// }

app.whenReady().then(createWindow);