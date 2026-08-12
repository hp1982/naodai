import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import systeminformation from 'systeminformation';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const createWindow = () => {
  const si = systeminformation;
  //获取CPU信息
  si.cpu()
  .then((data) => console.log("CPU信息： " + data.manufacturer + " " + data.brand + (data.processors == 1 ? "" : " X "+ data.processors)))
  .catch((error) => console.error(error));

  //获取内存信息
  si.mem()
  .then((data) => console.log("内存信息：" + Math.round(data.total/1024/1024/1024) + "GB"))
  .catch((error) => console.error(error));

  //获取显卡信息
  si.graphics()
  .then((data) => console.log("GPU信息： [" + data.controllers.map(item => item.model).join(" ") + "],显存共" + data.controllers.reduce((sum, item) => {
      return sum + Math.round(item.vram/1024);
    }, 0)  + "GB"))
  .catch((error) => console.error(error));

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Open the DevTools.
  mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
