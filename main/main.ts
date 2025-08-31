import { app, BrowserWindow } from "electron";
import serve from "electron-serve";
import path from "path";

const appServe: ((win: BrowserWindow) => Promise<void>) | null = app.isPackaged
  ? serve({
    directory: path.join(path.dirname("/main"), "../out"),
  })
  : null;

const createWindow = (): void => {
  const win: BrowserWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(path.dirname("/main"), "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  if (app.isPackaged && appServe) {
    void appServe(win).then(() => {
      void win.loadURL("app://-");
    });
  } else {
    void win.loadURL("http://localhost:3000");
    win.webContents.openDevTools();
    win.webContents.on("did-fail-load", (_e: Electron.Event, _code: number, _desc: string) => {
      void win.webContents.reloadIgnoringCache();
    });
  }
};

app.on("ready", () => {
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
