const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('animeHubDesktop', Object.freeze({
  platform: process.platform,
  shellVersion: '0.1.0'
}));
