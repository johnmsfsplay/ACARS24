const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    icon: "icon.ico",
    autoHideMenuBar: true,
    title: "ACARS24"
  });

  win.loadURL("https://acars24.base44.app/");
}

app.whenReady().then(createWindow);