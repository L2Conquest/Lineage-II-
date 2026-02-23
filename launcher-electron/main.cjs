const { app, BrowserWindow, Menu, ipcMain, dialog, shell } = require('electron');
const path = require('path');

Menu.setApplicationMenu(null);

ipcMain.on('open-external', (_, url) => {
  if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'))) {
    shell.openExternal(url);
  }
});

ipcMain.on('window-close', () => {
  const w = BrowserWindow.getFocusedWindow();
  if (w) w.close();
});

ipcMain.on('window-minimize', () => {
  const w = BrowserWindow.getFocusedWindow();
  if (w) w.minimize();
});

ipcMain.handle('open-folder-dialog', async () => {
  const w = BrowserWindow.getFocusedWindow();
  if (!w) return null;
  const { canceled, filePaths } = await dialog.showOpenDialog(w, {
    properties: ['openDirectory'],
    title: 'Select game folder',
  });
  return canceled || filePaths.length === 0 ? null : filePaths[0];
});

function createWindow() {
  const iconPath = path.join(__dirname, '..', 'public', 'favicon.png');

  const win = new BrowserWindow({
    width: 1000,
    height: 500,
    resizable: false,
    fullscreenable: false,
    backgroundColor: '#000000',
    title: 'L2 Aegis Launcher',
    icon: iconPath,
    frame: false,
    show: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const isDev = process.env.ELECTRON_DEV === '1';
  const vitePort = 5174;

  if (isDev) {
    win.loadURL(`http://localhost:${vitePort}`).catch((err) => {
      console.error('Dev server is not running. Run "npm run dev" before "npm run dev:electron".', err);
    });
    win.webContents.once('did-finish-load', () => {
      win.webContents.openDevTools({ mode: 'detach' });
    });
  } else {
    const distIndex = path.join(__dirname, 'dist', 'index.html');
    win.loadFile(distIndex).catch((err) => {
      console.error('dist/ folder not found. Run "npm run build" first.', err);
    });
    win.webContents.once('did-finish-load', () => {
      win.webContents.openDevTools({ mode: 'detach' });
    });
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

