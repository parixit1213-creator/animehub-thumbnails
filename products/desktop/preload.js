const { contextBridge } = require("electron");
contextBridge.exposeInMainWorld("animeHubDesktop", Object.freeze({
  platform: process.platform,
  version: "0.1.0"
}));
