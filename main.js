const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
    },
  });

  // ✅ Correct path to out/index.html
  win.loadURL(`file://${path.join(__dirname, "out", "index.html")}`);
}

app.whenReady().then(createWindow);
