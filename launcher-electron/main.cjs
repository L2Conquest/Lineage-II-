const { app, BrowserWindow, Menu, ipcMain, dialog } = require('electron');
const path = require('path');

// Remove menu da aplicação (File, Edit, View, etc.)
Menu.setApplicationMenu(null);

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
    title: 'Selecionar pasta do jogo',
  });
  return canceled || filePaths.length === 0 ? null : filePaths[0];
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 500,
    resizable: false,
    fullscreenable: false,
    backgroundColor: '#000000',
    title: 'L2 Aegis Launcher',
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
      console.error('Dev server não está rodando. Execute "npm run dev" antes de "npm run dev:electron".', err);
    });
    win.webContents.once('did-finish-load', () => {
      win.webContents.openDevTools({ mode: 'detach' });
    });
  } else {
    const distIndex = path.join(__dirname, 'dist', 'index.html');
    win.loadFile(distIndex).catch((err) => {
      console.error('Pasta dist/ não encontrada. Execute "npm run build" primeiro.', err);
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

