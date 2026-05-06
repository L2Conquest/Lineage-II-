const { app, BrowserWindow, Menu, ipcMain, dialog, shell } = require("electron");
const path = require("path");
const fs = require("fs-extra");
const http = require("http");
const https = require("https");
const { URL } = require("url");
const { spawn } = require("child_process");
const AdmZip = require("adm-zip");

Menu.setApplicationMenu(null);
const isDev = process.env.ELECTRON_DEV === "1" || !app.isPackaged;
const VITE_DEV_SERVER_URL = "http://localhost:5174";
let mainWindow = null;

function createWindow() {
  const preloadPath = path.join(__dirname, "preload.cjs");
  const iconPath = app.isPackaged
    ? path.join(process.resourcesPath, "app-icon.ico")
    : path.join(__dirname, "..", "public", "favicon.png");

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 500,
    resizable: false,
    fullscreenable: false,
    backgroundColor: "#000000",
    title: "L2 Eregion Launcher",
    icon: iconPath,
    frame: false,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: preloadPath,
      devTools: true,
    },
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
    if (isDev) mainWindow.webContents.openDevTools({ mode: "detach" });
  });

  if (isDev) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, "dist", "index.html"));
  }
}

ipcMain.handle("window:minimize", () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.handle("window:close", () => {
  if (mainWindow) mainWindow.close();
});

ipcMain.handle("shell:openExternal", async (_, url) => {
  try {
    await shell.openExternal(url);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("game:selectPath", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ["openDirectory"],
    title: "Select the game folder",
  });
  if (!result.canceled && result.filePaths.length > 0) return result.filePaths[0];
  return null;
});

ipcMain.handle("game:validatePath", async (_, gamePath) => {
  if (!gamePath) return { valid: false, error: "Path not provided" };
  const system = path.join(gamePath, "system");
  if (await fs.pathExists(system)) return { valid: true };
  return { valid: false, error: "system folder not found in game root" };
});

ipcMain.handle("game:detectPath", async () => {
  const packagedDir = path.dirname(process.execPath);
  const cwdDir = process.cwd();
  const candidates = [packagedDir, cwdDir];

  for (const candidate of candidates) {
    const test = path.join(candidate, "system");
    if (await fs.pathExists(test)) {
      return { valid: true, path: candidate };
    }
  }

  return { valid: false, path: packagedDir };
});

// Same idea as C# ProcessStartInfo.UseShellExecute = true: cmd start uses ShellExecute.
function launchViaShellExecute(executablePath) {
  return new Promise((resolve, reject) => {
    const { exec } = require("child_process");
    const workingDir = path.dirname(executablePath);
    const quoted = `"${executablePath.replace(/"/g, '\\"')}"`;
    const cmd = `start "" ${quoted}`;

    exec(cmd, { cwd: workingDir, shell: true }, (err) => {
      if (err) {
        reject(err);
        return;
      }
      setTimeout(() => resolve({ success: true }), 1000);
    });
  });
}

ipcMain.handle("game:launch", async (_, gamePath) => {
  try {
    const exeCandidates = [
      path.join(gamePath, "system", "l2.exe"),
      path.join(gamePath, "system_en", "l2.exe"),
    ];

    let exePath = null;
    for (const candidate of exeCandidates) {
      if (await fs.pathExists(candidate)) {
        exePath = candidate;
        break;
      }
    }

    if (!exePath) {
      return { success: false, error: "Executable not found in system/l2.exe or system_en/l2.exe" };
    }

    const normalizedPath = path.normalize(exePath);

    try {
      return await launchViaShellExecute(normalizedPath);
    } catch (err) {
      return {
        success: false,
        error:
          "Could not start the game.\n\n" +
          "Try:\n" +
          "1. Run the launcher as Administrator\n" +
          "2. Add l2.exe to antivirus exclusions\n" +
          "3. Right-click l2.exe -> Properties -> Unblock",
      };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:readFile", async (_, filePath) => {
  try {
    const data = await fs.readFile(filePath, "utf8");
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:writeFile", async (_, filePath, data) => {
  try {
    await fs.ensureDir(path.dirname(filePath));
    await fs.writeFile(filePath, data, "utf8");
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:exists", async (_, filePath) => fs.pathExists(path.normalize(filePath)));
ipcMain.handle("fs:ensureDir", async (_, dirPath) => {
  try {
    await fs.ensureDir(dirPath);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:stat", async (_, filePath) => {
  try {
    const stats = await fs.stat(path.normalize(filePath));
    return { success: true, stats: { size: stats.size, isDirectory: stats.isDirectory(), isFile: stats.isFile() } };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:remove", async (_, filePath) => {
  try {
    await fs.remove(filePath);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

function calculateCrc32(buffer) {
  const crc32Table = [];
  for (let i = 0; i < 256; i += 1) {
    let crc = i;
    for (let j = 0; j < 8; j += 1) crc = (crc & 1) ? ((crc >>> 1) ^ 0xedb88320) : (crc >>> 1);
    crc32Table[i] = crc;
  }
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) crc = (crc >>> 8) ^ crc32Table[(crc ^ buffer[i]) & 0xff];
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, "0").toLowerCase();
}

ipcMain.handle("fs:calculateCrc32", async (_, filePath) => {
  try {
    const file = await fs.readFile(path.normalize(filePath));
    return { success: true, hash: calculateCrc32(file) };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("fs:extractZip", async (_, base64Zip, targetPath, expectedHash, checkHash) => {
  try {
    const zipBuffer = Buffer.from(base64Zip, "base64");
    const zip = new AdmZip(zipBuffer);
    const entries = zip.getEntries();
    if (!entries.length) return { success: false, error: "Empty ZIP" };
    const content = entries[0].getData();
    if (checkHash && expectedHash) {
      const actualHash = calculateCrc32(content);
      if (actualHash !== String(expectedHash).toLowerCase()) {
        return { success: false, hashMismatch: true, expectedHash, actualHash, error: "Invalid hash" };
      }
    }
    await fs.ensureDir(path.dirname(targetPath));
    await fs.writeFile(targetPath, content);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle("http:get", async (_, url, options = {}) => new Promise((resolve, reject) => {
  const urlObj = new URL(url);
  const moduleRef = urlObj.protocol === "https:" ? https : http;
  const req = moduleRef.request({
    hostname: urlObj.hostname,
    port: urlObj.port || (urlObj.protocol === "https:" ? 443 : 80),
    path: urlObj.pathname + urlObj.search,
    method: "GET",
    headers: { "User-Agent": "L2AegisLauncher/1.0.0", Accept: "*/*", ...options.headers },
    timeout: options.timeout || 300000,
  }, (res) => {
    const chunks = [];
    const isZip = urlObj.pathname.endsWith(".zip") || String(res.headers["content-type"] || "").includes("application/zip");
    res.on("data", (chunk) => chunks.push(chunk));
    res.on("end", () => {
      if (res.statusCode < 200 || res.statusCode > 299) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const buffer = Buffer.concat(chunks);
      resolve({ success: true, data: isZip ? buffer.toString("base64") : buffer.toString("utf8"), status: res.statusCode });
    });
  });
  req.on("error", reject);
  req.on("timeout", () => {
    req.destroy(new Error("Request timeout"));
  });
  req.end();
}));

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

