const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');

const CREATOR_OS_URL = 'https://parixit1213-creator.github.io/animehub-thumbnails/creatoros/';
const TRUSTED_HOSTS = new Set(['parixit1213-creator.github.io']);

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 360,
    minHeight: 600,
    backgroundColor: '#090b18',
    title: 'AnimeHub OS',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:' && TRUSTED_HOSTS.has(parsed.hostname)) {
        win.loadURL(url);
      } else if (parsed.protocol === 'https:') {
        shell.openExternal(url);
      }
    } catch (_) {}
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'file:' && !(parsed.protocol === 'https:' && TRUSTED_HOSTS.has(parsed.hostname))) {
        event.preventDefault();
        if (parsed.protocol === 'https:') shell.openExternal(url);
      }
    } catch (_) { event.preventDefault(); }
  });

  win.loadURL(CREATOR_OS_URL);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
